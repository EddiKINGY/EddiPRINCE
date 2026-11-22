import React, { useEffect, useState } from 'react';
import { CommitmentType, PageRoute, PlanSlug } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { TurnstileWidget } from '../components/TurnstileWidget';
import { EARLY_ACCESS_RESERVATION_NGN, TATASHI_PLANS, formatNgn, getPlanBySlug } from '../data/plans';
import {
  analytics,
  createReservation,
  initializePaystackPayment,
  registerEarlyAccessLead,
} from '../services';
import { AlertCircle, ArrowRight, Check, CreditCard, Loader2, ShieldCheck } from 'lucide-react';

interface EarlyAccessViewProps {
  initialPlan?: string;
  initialMode?: string;
  initialReferralCode?: string;
  isDarkMode?: boolean;
  onNavigate: (page: PageRoute, itemId?: string, queryParams?: Record<string, string>) => void;
}

export const EarlyAccessView: React.FC<EarlyAccessViewProps> = ({
  initialPlan,
  initialMode,
  initialReferralCode,
  isDarkMode,
  onNavigate,
}) => {
  const [planSlug, setPlanSlug] = useState<PlanSlug>(() => getPlanBySlug(initialPlan).slug);
  const [commitmentType, setCommitmentType] = useState<CommitmentType>(() =>
    initialMode === 'free_waitlist' ? 'free_waitlist' : 'paid_reservation'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [referralCode, setReferralCode] = useState(initialReferralCode || '');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [statusLabel, setStatusLabel] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [existingPaidRef, setExistingPaidRef] = useState<string | null>(null);

  useEffect(() => {
    analytics.trackCommercialEvent('early_access_started', {
      path: '/early-access',
      planSlug,
      referralCode: referralCode || undefined,
    });
  }, []);

  useEffect(() => {
    if (initialPlan) {
      setPlanSlug(getPlanBySlug(initialPlan).slug);
    }
  }, [initialPlan]);

  useEffect(() => {
    if (initialReferralCode && !referralCode) {
      setReferralCode(initialReferralCode);
    }
  }, [initialReferralCode]);

  const selectedPlan = getPlanBySlug(planSlug);

  const isValidEmail = (val: string) =>
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(val.trim());

  const handlePlanChange = (slug: PlanSlug) => {
    setPlanSlug(slug);
    analytics.trackCommercialEvent('plan_selected', {
      path: '/early-access',
      planSlug: slug,
      commitmentType,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setExistingPaidRef(null);

    if (name.trim().length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (commitmentType === 'paid_reservation' && !termsAccepted) {
      setErrorMessage('Please confirm that you accept the reservation credit and refund terms.');
      return;
    }

    setSubmitting(true);
    setStatusLabel('Registering your early-access profile...');

    try {
      const leadRes = await registerEarlyAccessLead({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        businessName: businessName.trim() || undefined,
        phone: phone.trim() || undefined,
        planSlug,
        commitmentType,
        referralCode: referralCode.trim().toUpperCase() || undefined,
        source: 'early_access_form',
        sessionId: analytics.getSessionId(),
        turnstileToken: turnstileToken || undefined,
        _gotcha: honeypot || undefined,
      });

      if (!leadRes.success || !leadRes.leadId) {
        setErrorMessage(leadRes.error || 'Could not save your registration. Please review your details.');
        setSubmitting(false);
        return;
      }

      if (leadRes.hasPaidReservation && leadRes.paidReference) {
        setExistingPaidRef(leadRes.paidReference);
        setErrorMessage('This email already has a verified paid early-access reservation.');
        setSubmitting(false);
        return;
      }

      setStatusLabel(
        commitmentType === 'paid_reservation'
          ? 'Creating reservation record...'
          : 'Confirming free waitlist spot...'
      );

      const resResult = await createReservation({
        leadId: leadRes.leadId,
        planSelectionId: leadRes.planSelectionId,
        planSlug,
        commitmentType,
        termsAccepted: commitmentType === 'paid_reservation' ? termsAccepted : true,
      });

      if (!resResult.success) {
        setErrorMessage(resResult.error || 'Unable to create reservation.');
        setSubmitting(false);
        return;
      }

      if (commitmentType === 'free_waitlist') {
        onNavigate('success', undefined, {
          mode: 'free',
          plan: planSlug,
          code: leadRes.referralCode || resResult.referralCode || '',
          name: name.trim(),
        });
        return;
      }

      if (!resResult.reservationId) {
        setErrorMessage('Reservation ID missing from server response.');
        setSubmitting(false);
        return;
      }

      setStatusLabel('Initializing Paystack checkout...');
      const payRes = await initializePaystackPayment({
        reservationId: resResult.reservationId,
        sessionId: analytics.getSessionId(),
      });

      if (!payRes.success || !payRes.authorizationUrl) {
        setErrorMessage(
          payRes.error ||
            'Paystack checkout could not be initialized right now. You can switch to Free Waitlist above to keep your spot without payment.'
        );
        setSubmitting(false);
        return;
      }

      analytics.trackCommercialEvent(
        'checkout_started',
        { path: '/early-access', planSlug, commitmentType: 'paid_reservation' },
        false
      );

      window.location.assign(payRes.authorizationUrl);
    } catch {
      setErrorMessage('Network error communicating with registration server. Please retry.');
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10 sm:space-y-12 py-8 sm:py-12">
      <div className="space-y-4 max-w-2xl">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'Pricing', page: 'pricing' },
            { label: 'Early Access' },
          ]}
          onNavigate={onNavigate}
        />

        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Tatashi Market Onboarding Queue
        </p>

        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          Reserve early access
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Choose your intended plan and decide whether to join the free waitlist or reserve priority launch onboarding with a {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} deposit credited toward your first invoice.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-7"
        >
          {/* Step 1: Plan Selector */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#111214] dark:text-neutral-100">
              1. Selected Plan
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TATASHI_PLANS.map((p) => {
                const active = p.slug === planSlug;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => handlePlanChange(p.slug)}
                    className={`p-3.5 rounded-lg border text-left transition-colors ${
                      active
                        ? 'border-[#111214] dark:border-white bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E]'
                        : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
                    }`}
                  >
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div
                      className={`text-xs tabular-nums mt-0.5 ${
                        active ? 'text-neutral-300 dark:text-neutral-700' : 'text-neutral-500'
                      }`}
                    >
                      {formatNgn(p.monthlyPriceNgn)}/mo
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Commitment Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#111214] dark:text-neutral-100">
              2. Commitment Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCommitmentType('paid_reservation')}
                className={`p-4 rounded-lg border text-left space-y-1 transition-colors ${
                  commitmentType === 'paid_reservation'
                    ? 'border-[#111214] dark:border-white bg-[#F9F9F8] dark:bg-neutral-900'
                    : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#111214] dark:text-neutral-100">
                    Paid Reservation
                  </span>
                  <span className="text-xs font-semibold text-[#111214] dark:text-neutral-100 tabular-nums">
                    {formatNgn(EARLY_ACCESS_RESERVATION_NGN)}
                  </span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Priority onboarding + {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} credited toward your first invoice.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setCommitmentType('free_waitlist')}
                className={`p-4 rounded-lg border text-left space-y-1 transition-colors ${
                  commitmentType === 'free_waitlist'
                    ? 'border-[#111214] dark:border-white bg-[#F9F9F8] dark:bg-neutral-900'
                    : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#111214] dark:text-neutral-100">
                    Free Waitlist
                  </span>
                  <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 tabular-nums">
                    ₦0
                  </span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Register interest and receive launch updates without paying now.
                </p>
              </button>
            </div>
          </div>

          {/* Step 3: Contact Details */}
          <div className="space-y-4 pt-4 border-t border-neutral-200/80 dark:border-neutral-800">
            <div className="text-sm font-semibold text-[#111214] dark:text-neutral-100">
              3. Merchant Details
            </div>

            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="ea-name" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Full Name *
                </label>
                <input
                  id="ea-name"
                  type="text"
                  required
                  value={name}
                  disabled={submitting}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Chinedu Okafor"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-sm text-[#111214] dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#111214] dark:focus:border-white"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ea-email" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Email Address *
                </label>
                <input
                  id="ea-email"
                  type="email"
                  required
                  value={email}
                  disabled={submitting}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="merchant@business.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-sm text-[#111214] dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#111214] dark:focus:border-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="ea-business" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Business / Shop Name (Optional)
                </label>
                <input
                  id="ea-business"
                  type="text"
                  value={businessName}
                  disabled={submitting}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Kano Textiles Ltd"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-sm text-[#111214] dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#111214] dark:focus:border-white"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ea-phone" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  WhatsApp / Phone (Optional)
                </label>
                <input
                  id="ea-phone"
                  type="tel"
                  value={phone}
                  disabled={submitting}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-sm text-[#111214] dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#111214] dark:focus:border-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ea-ref" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                Referral Code (Optional)
              </label>
              <input
                id="ea-ref"
                type="text"
                value={referralCode}
                disabled={submitting}
                onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                placeholder="TAT-XXXX-XXXX"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-sm font-mono-code text-[#111214] dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#111214] dark:focus:border-white"
              />
            </div>

            <TurnstileWidget
              isDarkMode={isDarkMode}
              onToken={(token) => setTurnstileToken(token)}
            />

            {commitmentType === 'paid_reservation' && (
              <label className="flex items-start gap-3 pt-2 cursor-pointer text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-neutral-400 accent-[#111214] dark:accent-white"
                />
                <span>
                  I understand that the {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} deposit reserves priority onboarding, is credited toward my first subscription invoice, and is governed by the{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="underline font-medium text-[#111214] dark:text-neutral-100"
                  >
                    Reservation &amp; Refund Terms
                  </button>
                  .
                </span>
              </label>
            )}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="p-3.5 rounded-lg border border-amber-400 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-xs sm:text-sm text-amber-900 dark:text-amber-200 space-y-2"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
              {existingPaidRef && (
                <button
                  type="button"
                  onClick={() => onNavigate('success', undefined, { reference: existingPaidRef })}
                  className="text-xs font-mono-code underline font-semibold"
                >
                  View your verified reservation receipt ({existingPaidRef})
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] px-6 py-3 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium text-sm flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-60 transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{statusLabel || 'Processing...'}</span>
              </>
            ) : commitmentType === 'paid_reservation' ? (
              <>
                <CreditCard className="w-4 h-4" />
                <span>Proceed to Paystack ({formatNgn(EARLY_ACCESS_RESERVATION_NGN)})</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Complete Free Registration</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Summary Column */}
        <aside className="lg:col-span-5 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] p-6 sm:p-7 space-y-5">
          <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">
            Commitment Summary
          </div>

          <div className="flex items-baseline justify-between pb-4 border-b border-neutral-200/80 dark:border-neutral-800">
            <div>
              <div className="font-display text-xl font-semibold text-[#111214] dark:text-neutral-100">
                {selectedPlan.name} Plan
              </div>
              <div className="text-xs text-neutral-500 mt-0.5">
                {selectedPlan.limits.skuLimit}
              </div>
            </div>
            <div className="text-right tabular-nums">
              <div className="text-sm font-semibold text-[#111214] dark:text-neutral-100">
                {formatNgn(selectedPlan.monthlyPriceNgn)}/mo
              </div>
              <div className="text-xs text-neutral-500">at launch</div>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
              <span>Due Today</span>
              <span className="font-semibold text-[#111214] dark:text-neutral-100 tabular-nums">
                {commitmentType === 'paid_reservation'
                  ? formatNgn(EARLY_ACCESS_RESERVATION_NGN)
                  : '₦0 (Free Waitlist)'}
              </span>
            </div>
            {commitmentType === 'paid_reservation' && (
              <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
                <span>First Invoice Credit</span>
                <span className="font-medium text-[#0F766E] dark:text-[#34D399] tabular-nums">
                  -{formatNgn(EARLY_ACCESS_RESERVATION_NGN)}
                </span>
              </div>
            )}
          </div>

          <ul className="space-y-2.5 pt-4 border-t border-neutral-200/80 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5" />
              <span>Unique referral link generated immediately after registration.</span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5" />
              <span>Payments are never marked complete without server-side Paystack verification.</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
};
