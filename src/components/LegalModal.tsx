import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { AUTHORITATIVE_CONTACT } from '../config/contact';
import { EARLY_ACCESS_RESERVATION_NGN, formatNgn } from '../data/plans';

interface LegalModalProps {
  isOpen: boolean;
  activeTab: 'terms' | 'privacy';
  onTabChange: (tab: 'terms' | 'privacy') => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#111419] border border-slate-200 dark:border-[#222933] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#222933] bg-slate-50 dark:bg-[#161B22] flex items-center justify-between gap-3">
          <h2 id="legal-modal-title" className="font-display text-lg sm:text-xl text-slate-900 dark:text-slate-50">
            Terms &amp; Privacy
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal modal"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 border-b border-slate-200 dark:border-[#222933] flex items-center gap-6">
          <button
            type="button"
            onClick={() => onTabChange('terms')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'terms'
                ? 'border-zinc-950 dark:border-zinc-50 text-zinc-950 dark:text-zinc-50'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Terms &amp; Refunds
          </button>
          <button
            type="button"
            onClick={() => onTabChange('privacy')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'privacy'
                ? 'border-zinc-950 dark:border-zinc-50 text-zinc-950 dark:text-zinc-50'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Privacy Policy
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {activeTab === 'terms' ? (
            <>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  1. Pre-launch status &amp; pricing hypotheses
                </h3>
                <p>
                  Tatashi Market is operated by David Abbah Innocent under EddiPRINCE. Active development is currently paused while early-access demand is evaluated. Published monthly prices (Starter ₦4,900, Growth ₦9,900, Business ₦19,900) are pre-launch hypotheses and may adjust before general release with prior notice to waitlisted accounts.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  2. Priority deposit credit ({formatNgn(EARLY_ACCESS_RESERVATION_NGN)})
                </h3>
                <p>
                  The optional {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} priority reservation deposit is processed only when live Paystack checkout is enabled. No payment is marked complete unless confirmed server-side. Verified deposits are credited 100% toward your first monthly subscription invoice on launch.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  3. Full refund right
                </h3>
                <p>
                  You may request a full refund of any verified reservation deposit at any time prior to launch onboarding, or if Tatashi Market does not proceed to release. Email{' '}
                  <a
                    href={`mailto:${AUTHORITATIVE_CONTACT.email}`}
                    className="text-zinc-950 dark:text-zinc-50 underline underline-offset-4 font-semibold"
                  >
                    {AUTHORITATIVE_CONTACT.email}
                  </a>{' '}
                  with your payment reference to initiate a refund.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  4. Referral attribution
                </h3>
                <p>
                  Registrations generate a unique referral code used to track interest attribution. Self-referrals and duplicate reward claims are disallowed. No monetary referral rewards are offered during the initial baseline phase.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  1. Data we collect
                </h3>
                <p>
                  When you join the waitlist, submit an inquiry, or reserve early access, we collect the information you provide: name, email address, optional business name, optional phone number, selected plan, commitment type, and referral code.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  2. Infrastructure &amp; processors
                </h3>
                <p>
                  In production, records are stored in Cloudflare D1, optional transactional emails are delivered via Resend, bot checks run via Cloudflare Turnstile, and payments are handled directly by Paystack (card details never touch EddiPRINCE servers). When viewing a browser preview without live backend endpoints, submissions are stored only in your browser&apos;s local storage.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  3. Analytics &amp; Do Not Track
                </h3>
                <p>
                  Anonymous conversion events respect browser Do Not Track preferences and avoid invasive cross-site advertising trackers.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  4. Access &amp; deletion requests
                </h3>
                <p>
                  To request a copy of your data or ask for permanent deletion, contact David Abbah Innocent at{' '}
                  <a
                    href={`mailto:${AUTHORITATIVE_CONTACT.email}`}
                    className="text-zinc-950 dark:text-zinc-50 underline underline-offset-4 font-semibold"
                  >
                    {AUTHORITATIVE_CONTACT.email}
                  </a>
                  .
                </p>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 dark:border-[#222933] bg-slate-50 dark:bg-[#161B22] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-4 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
