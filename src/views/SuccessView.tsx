import React, { useEffect, useState } from 'react';
import { PageRoute, PaymentVerifyResponse } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { EARLY_ACCESS_RESERVATION_NGN, formatNgn, getPlanBySlug } from '../data/plans';
import { verifyPaystackPayment } from '../services';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Loader2,
  RefreshCw,
} from 'lucide-react';

interface SuccessViewProps {
  queryParams: Record<string, string>;
  onNavigate: (page: PageRoute, itemId?: string, queryParams?: Record<string, string>) => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({ queryParams, onNavigate }) => {
  const reference = queryParams.reference || queryParams.trxref || '';
  const mode = queryParams.mode || '';
  const freeCode = queryParams.code || '';
  const freePlan = getPlanBySlug(queryParams.plan);
  const freeName = queryParams.name || '';

  const [loading, setLoading] = useState(Boolean(reference));
  const [verification, setVerification] = useState<PaymentVerifyResponse | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const runVerification = async () => {
    if (!reference) return;
    setLoading(true);
    setError('');
    try {
      const res = await verifyPaystackPayment(reference);
      setVerification(res);
      if (!res.verified && res.error) {
        setError(res.error);
      }
    } catch {
      setError('Unable to reach verification server. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (reference) {
      runVerification();
    }
  }, [reference]);

  const activeReferralCode = verification?.referralCode || freeCode;
  const referralShareUrl =
    typeof window !== 'undefined' && activeReferralCode
      ? `${window.location.origin}/early-access?ref=${encodeURIComponent(activeReferralCode)}`
      : '';

  const handleCopyShareLink = () => {
    if (!referralShareUrl) return;
    navigator.clipboard.writeText(referralShareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-8 sm:py-12">
      <Breadcrumb
        items={[
          { label: 'Home', page: 'home' },
          { label: 'Confirmation' },
        ]}
        onNavigate={onNavigate}
      />

      {reference ? (
        loading ? (
          <div className="p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] text-center space-y-4">
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-neutral-600 dark:text-neutral-300" />
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
              Verifying payment with Paystack...
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Confirming authoritative transaction status for reference{' '}
              <span className="font-mono-code text-[#111214] dark:text-neutral-100">{reference}</span>.
            </p>
          </div>
        ) : verification?.verified ? (
          <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-7">
            <div className="flex items-start gap-3.5">
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#0F766E] dark:text-[#34D399] shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#0F766E] dark:text-[#34D399]">
                  Server-Verified Reservation
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
                  Early-access reservation confirmed
                </h1>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 py-5 border-t border-b border-neutral-200/80 dark:border-neutral-800 text-sm">
              <div>
                <dt className="text-xs text-neutral-500">Reference</dt>
                <dd className="font-mono-code text-xs text-[#111214] dark:text-neutral-100 font-medium break-all mt-1">
                  {verification.reference}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-neutral-500">Selected Plan</dt>
                <dd className="text-[#111214] dark:text-neutral-100 font-semibold mt-1 tabular-nums">
                  {verification.planName} ({formatNgn(verification.monthlyPriceNgn || 0)}/mo)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-neutral-500">Verified Deposit</dt>
                <dd className="text-[#111214] dark:text-neutral-100 font-semibold tabular-nums mt-1">
                  {formatNgn(verification.amountPaidNgn || EARLY_ACCESS_RESERVATION_NGN)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-neutral-500">First-Invoice Credit</dt>
                <dd className="text-[#0F766E] dark:text-[#34D399] font-semibold tabular-nums mt-1">
                  {formatNgn(verification.creditNgn || EARLY_ACCESS_RESERVATION_NGN)} applied at launch
                </dd>
              </div>
            </dl>

            {activeReferralCode && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-neutral-500">
                    Your Unique Referral Link
                  </span>
                  <span className="text-xs font-mono-code font-semibold text-[#111214] dark:text-neutral-100">
                    {activeReferralCode}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={referralShareUrl}
                    className="flex-1 min-h-[40px] px-3 py-2 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-200 dark:border-neutral-800 text-xs font-mono-code text-neutral-700 dark:text-neutral-300"
                  />
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="min-h-[40px] px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('tatashi')}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium inline-flex items-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
              >
                <span>Back to Tatashi Market</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="min-h-[44px] px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-sm font-medium text-[#111214] dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-colors"
              >
                Review Reservation Terms
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 rounded-xl border border-amber-300 dark:border-amber-800 bg-white dark:bg-[#121418] space-y-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
              <div className="space-y-1">
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                  Payment Not Verified ({verification?.status || 'unconfirmed'})
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
                  We could not verify this payment
                </h1>
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {error ||
                `Reference ${reference} has not been confirmed as paid by Paystack. No reservation is marked active without server confirmation.`}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={runVerification}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Re-check Verification</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('early-access')}
                className="min-h-[44px] px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-sm font-medium text-[#111214] dark:text-neutral-200"
              >
                Return to Early Access
              </button>
            </div>
          </div>
        )
      ) : mode === 'free' ? (
        <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-7">
          <div className="flex items-start gap-3.5">
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#0F766E] dark:text-[#34D399] shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-neutral-500">
                Free Waitlist Registration
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
                {freeName ? `You're registered, ${freeName}` : "You're on the early-access list"}
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Your interest in the <strong>{freePlan.name}</strong> plan ({formatNgn(freePlan.monthlyPriceNgn)}/mo) has been recorded in our onboarding queue. No payment was charged.
          </p>

          {activeReferralCode && (
            <div className="pt-5 border-t border-neutral-200/80 dark:border-neutral-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-500">
                  Your Referral Code
                </span>
                <span className="text-xs font-mono-code font-semibold text-[#111214] dark:text-neutral-100">
                  {activeReferralCode}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={referralShareUrl}
                  className="flex-1 min-h-[40px] px-3 py-2 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-200 dark:border-neutral-800 text-xs font-mono-code text-neutral-700 dark:text-neutral-300"
                />
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Link'}</span>
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('early-access', undefined, { plan: freePlan.slug, mode: 'paid_reservation' })}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium inline-flex items-center gap-2"
            >
              <span>Upgrade to {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} Priority Credit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[44px] px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-sm font-medium text-[#111214] dark:text-neutral-200"
            >
              Return Home
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-4">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
            No active confirmation reference
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Register for early access or complete a Paystack reservation checkout to view your verified confirmation record.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('early-access')}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium inline-flex items-center gap-2"
          >
            <span>Go to Early Access</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
