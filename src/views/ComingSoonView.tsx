import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import {
  CommitmentType,
  PageRoute,
  PaymentVerifyResponse,
  PlanSlug,
} from '../types';
import { EARLY_ACCESS_RESERVATION_NGN, formatNgn } from '../data/plans';
import {
  analytics,
  createReservation,
  initializePaystackPayment,
  registerEarlyAccessLead,
  verifyPaystackPayment,
} from '../services';
import { TurnstileWidget } from '../components/TurnstileWidget';
import { BrokenFrameArt } from '../components/BrokenFrameArt';
import { ReceiptCard } from '../components/ReceiptCard';

interface ComingSoonViewProps {
  initialPlan?: PlanSlug;
  initialMode?: CommitmentType;
  initialReferralCode?: string;
  verifyReference?: string | null;
  isDarkMode?: boolean;
  onNavigate: (
    page: PageRoute,
    options?: { plan?: PlanSlug; mode?: CommitmentType; ref?: string }
  ) => void;
  onOpenLegal: (tab: 'terms' | 'privacy') => void;
}

type SubmittedState =
  | {
      kind: 'free_confirmed';
      name: string;
      email: string;
      planSlug: PlanSlug;
      referralCode: string;
      receiptNumber?: number;
      issuedAt: string;
      previewMode: boolean;
    }
  | {
      kind: 'paid_preview';
      name: string;
      email: string;
      planSlug: PlanSlug;
      referralCode: string;
      receiptNumber?: number;
      issuedAt: string;
      reference: string;
      reason: string;
    };

const SPRING = { type: 'spring' as const, stiffness: 380, damping: 32 };

export const ComingSoonView: React.FC<ComingSoonViewProps> = ({
  initialPlan = 'growth',
  initialMode = 'paid_reservation',
  initialReferralCode = '',
  verifyReference = null,
  isDarkMode = false,
  onNavigate,
  onOpenLegal,
}) => {
  const planSlug: PlanSlug = initialPlan;
  const [commitmentType, setCommitmentType] = useState<CommitmentType>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [frameFixed, setFrameFixed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedState | null>(null);

  const [verifying, setVerifying] = useState(Boolean(verifyReference));
  const [verifyResult, setVerifyResult] = useState<PaymentVerifyResponse | null>(null);

  useEffect(() => {
    setCommitmentType(initialMode);
  }, [initialMode]);

  useEffect(() => {
    analytics.trackCommercialEvent('early_access_started', {
      path: '/coming-soon',
      planSlug,
      commitmentType,
    });
  }, []);

  const runVerification = async (ref: string) => {
    setVerifying(true);
    try {
      const res = await verifyPaystackPayment(ref);
      setVerifyResult(res);
      if (res.verified && res.status === 'paid') {
        setFrameFixed(true);
      }
    } finally {
      setVerifying(false);
    }
  };

  useEffect(() => {
    if (verifyReference) {
      runVerification(verifyReference);
    }
  }, [verifyReference]);

  // Subtly draw the broken halves together as the visitor signs the ledger
  const formProgress =
    (name.trim().length >= 2 ? 0.45 : name.trim().length > 0 ? 0.2 : 0) +
    (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? 0.45 : email.trim().length > 0 ? 0.15 : 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (name.trim().length < 2) {
      setErrorMsg('Enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Enter a valid email.');
      return;
    }

    if (commitmentType === 'paid_reservation' && !termsAccepted) {
      setErrorMsg('Accept the terms to continue.');
      return;
    }

    setSubmitting(true);
    try {
      const sessionId = analytics.getSessionId();
      const leadRes = await registerEarlyAccessLead({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        planSlug,
        commitmentType,
        referralCode: initialReferralCode.trim().toUpperCase() || undefined,
        source: 'coming_soon_page',
        sessionId,
        turnstileToken: turnstileToken || undefined,
        _gotcha: honeypot,
      });

      if (!leadRes.success || !leadRes.leadId) {
        setErrorMsg(leadRes.error || 'Could not save. Try again.');
        return;
      }

      const generatedRefCode = leadRes.referralCode || 'PENDING';
      analytics.trackCommercialEvent('lead_registered', {
        planSlug,
        commitmentType,
        referralCode: generatedRefCode,
      });

      if (commitmentType === 'free_waitlist') {
        await createReservation({
          leadId: leadRes.leadId,
          planSelectionId: leadRes.planSelectionId,
          planSlug,
          commitmentType: 'free_waitlist',
          termsAccepted: true,
        });

        setFrameFixed(true);
        setSubmitted({
          kind: 'free_confirmed',
          name: name.trim(),
          email: email.trim().toLowerCase(),
          planSlug,
          referralCode: generatedRefCode,
          receiptNumber: leadRes.receiptNumber,
          issuedAt: new Date().toISOString(),
          previewMode: Boolean(leadRes.previewMode),
        });
        return;
      }

      const reservationRes = await createReservation({
        leadId: leadRes.leadId,
        planSelectionId: leadRes.planSelectionId,
        planSlug,
        commitmentType: 'paid_reservation',
        termsAccepted: true,
      });

      if (!reservationRes.success || !reservationRes.reservationId) {
        setErrorMsg(reservationRes.error || 'Could not start reservation.');
        return;
      }

      analytics.trackCommercialEvent('checkout_started', {
        planSlug,
        commitmentType: 'paid_reservation',
      });

      const initRes = await initializePaystackPayment({
        reservationId: reservationRes.reservationId,
        sessionId,
      });

      if (initRes.success && initRes.authorizationUrl) {
        window.location.href = initRes.authorizationUrl;
        return;
      }

      setFrameFixed(true);
      setSubmitted({
        kind: 'paid_preview',
        name: name.trim(),
        email: email.trim().toLowerCase(),
        planSlug,
        referralCode: generatedRefCode,
        receiptNumber: reservationRes.receiptNumber || leadRes.receiptNumber,
        issuedAt: new Date().toISOString(),
        reference:
          reservationRes.paystackReference ||
          reservationRes.reference ||
          initRes.reference ||
          'TAT-PREV',
        reason: initRes.error || 'Preview mode — no charge was made.',
      });
    } catch {
      setErrorMsg('Something went wrong. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (verifyReference) {
    const isVerified = Boolean(verifyResult?.verified && verifyResult.status === 'paid');
    return (
      <section className="flex-1 min-h-[72vh] flex flex-col items-center justify-center py-12 gap-10 text-center">
        <div className="w-full print:hidden">
          <BrokenFrameArt
            fixed={isVerified || frameFixed}
            onToggleFix={() => setFrameFixed((prev) => !prev)}
            title={verifying ? 'CHECKING' : isVerified ? 'VERIFIED' : 'PENDING'}
            tag="VERIFY / 01"
          />
        </div>

        {verifying ? (
          <div className="w-full max-w-sm space-y-3">
            <p className="text-xs font-mono-code font-bold text-zinc-500 dark:text-zinc-400">
              {verifyReference}
            </p>
            <Loader2 className="w-5 h-5 animate-spin mx-auto text-zinc-950 dark:text-zinc-50" aria-hidden="true" />
          </div>
        ) : isVerified && verifyResult ? (
          <div className="w-full space-y-6">
            <ReceiptCard
              kind="verified_paid"
              receiptNumber={verifyResult.receiptNumber}
              name={verifyResult.leadName || 'Early Access Member'}
              email={verifyResult.leadEmail || 'Confirmed via Paystack'}
              amountNgn={verifyResult.amountPaidNgn || EARLY_ACCESS_RESERVATION_NGN}
              reference={verifyResult.reference || verifyReference}
              referralCode={verifyResult.referralCode || 'PENDING'}
              issuedAt={verifyResult.verifiedAt || new Date().toISOString()}
            />
            <button
              type="button"
              onClick={() => onNavigate('product')}
              className="print:hidden text-xs font-bold text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
            >
              Back to home
            </button>
          </div>
        ) : (
          <div className="w-full max-w-sm space-y-4">
            <p className="text-xs font-mono-code font-bold text-zinc-500 dark:text-zinc-400">
              {verifyReference}
            </p>
            <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
              {verifyResult?.error || 'Payment not yet confirmed by server.'}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => runVerification(verifyReference)}
                disabled={verifying}
                className="min-h-[42px] px-5 rounded-full border-2 border-zinc-950 dark:border-zinc-50 text-xs font-bold text-zinc-950 dark:text-zinc-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Recheck</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onNavigate('product')}
                className="min-h-[42px] px-5 rounded-full bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 text-xs font-bold cursor-pointer"
              >
                Home
              </motion.button>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section
      aria-labelledby="coming-soon-heading"
      className="flex-1 min-h-[74vh] flex flex-col items-center justify-center py-10 sm:py-14 gap-10 sm:gap-12 text-center"
    >
      <h1 id="coming-soon-heading" className="sr-only">
        Coming Soon — Tatashi Market
      </h1>

      {/* Expanded Interactive Broken Frame Art Piece */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full print:hidden"
      >
        <BrokenFrameArt
          progress={submitted ? 1 : formProgress}
          fixed={frameFixed || Boolean(submitted)}
          onToggleFix={() => setFrameFixed((prev) => !prev)}
          title={
            submitted
              ? submitted.kind === 'paid_preview'
                ? 'PREVIEW'
                : 'WAITLISTED'
              : 'COMING SOON'
          }
          tag="TATASHI / 01"
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="submitted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full space-y-6"
          >
            <ReceiptCard
              kind={submitted.kind === 'paid_preview' ? 'preview_unpaid' : 'waitlist'}
              receiptNumber={submitted.receiptNumber}
              name={submitted.name}
              email={submitted.email}
              amountNgn={
                submitted.kind === 'paid_preview' ? EARLY_ACCESS_RESERVATION_NGN : 0
              }
              reference={submitted.kind === 'paid_preview' ? submitted.reference : undefined}
              referralCode={submitted.referralCode}
              issuedAt={submitted.issuedAt}
              previewNote={submitted.kind === 'paid_preview' ? submitted.reason : undefined}
              isPreview={submitted.kind === 'free_confirmed' ? submitted.previewMode : true}
            />

            <button
              type="button"
              onClick={() => onNavigate('product')}
              className="print:hidden text-xs font-bold text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
            >
              Back to home
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md space-y-7"
          >
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            {/* Minimal sliding underline mode switch */}
            <div className="inline-flex items-center justify-center gap-8 border-b border-zinc-200 dark:border-zinc-800 pb-0.5">
              {(
                [
                  { id: 'paid_reservation' as const, label: `${formatNgn(EARLY_ACCESS_RESERVATION_NGN)} Deposit` },
                  { id: 'free_waitlist' as const, label: 'Free Waitlist' },
                ]
              ).map((tab) => {
                const active = commitmentType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCommitmentType(tab.id)}
                    className={`relative pb-2.5 text-sm font-extrabold tracking-tight transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'text-zinc-950 dark:text-zinc-50'
                        : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {active && (
                      <motion.span
                        layoutId="commitmentUnderline"
                        transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                        className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] bg-zinc-950 dark:bg-zinc-50"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Editorial underline ledger inputs */}
            <div className="space-y-5 pt-1">
              <input
                id="ea-name"
                type="text"
                required
                aria-label="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full py-3 bg-transparent border-b-2 border-zinc-200 dark:border-zinc-800 focus:border-zinc-950 dark:focus:border-zinc-50 text-base font-bold text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none text-center transition-colors"
              />
              <input
                id="ea-email"
                type="email"
                required
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full py-3 bg-transparent border-b-2 border-zinc-200 dark:border-zinc-800 focus:border-zinc-950 dark:focus:border-zinc-50 text-base font-bold text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none text-center transition-colors"
              />
            </div>

            <TurnstileWidget onToken={setTurnstileToken} isDarkMode={isDarkMode} />

            {commitmentType === 'paid_reservation' && (
              <label className="flex items-center justify-center gap-2 text-xs font-bold text-zinc-500 dark:text-zinc-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="accent-zinc-950 dark:accent-zinc-50"
                />
                <span>
                  Refundable deposit ·{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="text-zinc-950 dark:text-zinc-50 underline underline-offset-4 cursor-pointer"
                  >
                    Terms
                  </button>
                </span>
              </label>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="flex items-center justify-center gap-2 text-xs font-bold text-red-600 dark:text-red-400"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="pt-2">
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING}
                className="min-h-[56px] px-12 rounded-full bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 disabled:opacity-60 text-white dark:text-zinc-950 text-base font-extrabold tracking-tight inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                ) : commitmentType === 'paid_reservation' ? (
                  `Reserve (${formatNgn(EARLY_ACCESS_RESERVATION_NGN)})`
                ) : (
                  'Join Waitlist'
                )}
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
};
