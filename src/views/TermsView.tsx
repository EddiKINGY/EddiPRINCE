import React from 'react';
import { PageRoute } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowRight } from 'lucide-react';
import { AUTHORITATIVE_CONTACT } from '../config/contact';
import { EARLY_ACCESS_RESERVATION_NGN, formatNgn } from '../data/plans';

interface TermsViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
  onOpenContact?: () => void;
}

export const TermsView: React.FC<TermsViewProps> = ({ onNavigate, onOpenContact }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
      <Breadcrumb
        items={[
          { label: 'Home', page: 'home' },
          { label: 'Terms & Reservation Conditions', active: true },
        ]}
        onNavigate={onNavigate}
      />

      <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Commercial Terms &amp; Reservation Conditions
        </p>

        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight leading-tight">
          Terms of Use &amp; Early-Access Reservations
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Clear rules governing the use of EddiPRINCE.com, pre-launch Tatashi Market pricing hypotheses, and {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} early-access deposits.
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-neutral-500">
          <span>Updated October 2026</span>
          <span aria-hidden="true">·</span>
          <span>Contact: {AUTHORITATIVE_CONTACT.email}</span>
        </div>
      </header>

      {/* 1. Early-Access Reservation & Credit Terms */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          1. Paid Early-Access Reservation ({formatNgn(EARLY_ACCESS_RESERVATION_NGN)} Deposit)
        </h2>

        <dl className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-[#121418]">
          <div className="p-5 space-y-1.5">
            <dt className="text-sm font-semibold text-[#111214] dark:text-white">
              Invoice Credit
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              A verified {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} early-access reservation is applied in full as a credit toward your first monthly Tatashi Market subscription invoice when your merchant workspace is activated.
            </dd>
          </div>

          <div className="p-5 space-y-1.5">
            <dt className="text-sm font-semibold text-[#111214] dark:text-white">
              Refund Conditions
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Early-access deposits are 100% refundable upon request prior to subscription activation, or automatically refundable in full if EddiPRINCE elects not to proceed with commercial launch within the communicated onboarding window. To request a refund, email{' '}
              <a href={`mailto:${AUTHORITATIVE_CONTACT.email}`} className="underline underline-offset-4 text-[#111214] dark:text-white">
                {AUTHORITATIVE_CONTACT.email}
              </a>{' '}
              with your Paystack transaction reference.
            </dd>
          </div>

          <div className="p-5 space-y-1.5">
            <dt className="text-sm font-semibold text-[#111214] dark:text-white">
              Authoritative Verification Only
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              No reservation is active or credited until Paystack confirms transaction settlement server-side via webhook or authoritative verification. Unverified or failed checkouts confer no reservation status.
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Pricing Hypotheses & Free Registration */}
      <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          2. Pre-Launch Pricing Hypotheses
        </h2>
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          Published monthly plans (Starter at ₦4,900/month, Growth at ₦9,900/month, Business at ₦19,900/month) represent pre-launch commercial pricing hypotheses. Final plan terms are confirmed prior to subscription activation, and anyone may register on the free waitlist without financial commitment.
        </p>
      </section>

      {/* 3. Referral Attribution Rules */}
      <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          3. Referral Codes &amp; Attribution Integrity
        </h2>
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          Each registered lead receives a unique referral code for tracking organic merchant invitations. Self-referrals and duplicate attribution attempts are blocked automatically. Referral rewards are not offered during the initial baseline validation phase.
        </p>
      </section>

      {/* 4. Intellectual Property & Limitation of Liability */}
      <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          4. Intellectual Property &amp; Disclaimers
        </h2>
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          All writing, brand assets (<strong className="font-semibold text-[#111214] dark:text-white">EddiPRINCE</strong> and <strong className="font-semibold text-[#111214] dark:text-white">Tatashi Market</strong>), and software architecture materials remain the property of David Innocent (EddiPRINCE). This site is provided &ldquo;as is&rdquo; without warranties beyond statutory consumer protections governing refundable deposits.
        </p>
      </section>

      <section className="pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="p-5 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-xs text-neutral-500">Refunds &amp; Terms Inquiries</div>
            <div className="text-sm font-semibold text-[#111214] dark:text-white">
              {AUTHORITATIVE_CONTACT.email}
            </div>
          </div>
          {onOpenContact && (
            <button
              type="button"
              onClick={onOpenContact}
              className="px-4 py-2 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium min-h-[40px] hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              Send an Inquiry
            </button>
          )}
        </div>
      </section>

      <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4 text-sm text-neutral-600 dark:text-neutral-400">
        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="hover:text-[#111214] dark:hover:text-white inline-flex items-center gap-1.5 min-h-[40px]"
        >
          <span>Review Privacy Policy</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('pricing')}
          className="hover:text-[#111214] dark:hover:text-white inline-flex items-center gap-1.5 min-h-[40px]"
        >
          <span>View Pricing Plans</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
