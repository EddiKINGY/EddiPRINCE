import React from 'react';
import { PageRoute } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowRight } from 'lucide-react';
import { AUTHORITATIVE_CONTACT } from '../config/contact';

interface PrivacyViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
  onOpenContact?: () => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ onNavigate, onOpenContact }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
      <Breadcrumb
        items={[
          { label: 'Home', page: 'home' },
          { label: 'Privacy Policy', active: true },
        ]}
        onNavigate={onNavigate}
      />

      <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Data Practices &amp; Disclosure
        </p>

        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight leading-tight">
          Privacy Policy
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          How EddiPRINCE.com collects, stores, and protects early-access registrations, payment verification records, and inquiries for Tatashi Market.
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-neutral-500">
          <span>Updated October 2026</span>
          <span aria-hidden="true">·</span>
          <span>Contact: {AUTHORITATIVE_CONTACT.email}</span>
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          1. Operator &amp; Scope
        </h2>
        <div className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 space-y-3 leading-relaxed">
          <p>
            EddiPRINCE.com is owned and operated by <strong className="font-semibold text-[#111214] dark:text-white">David Innocent (EddiPRINCE)</strong> to publish founder documentation and conduct pre-launch commercial validation for <strong className="font-semibold text-[#111214] dark:text-white">Tatashi Market</strong>.
          </p>
          <p>
            We never sell, rent, or broker personal information to third-party advertisers or data brokers.
          </p>
        </div>
      </section>

      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          2. Data Collected &amp; Infrastructure Providers
        </h2>

        <dl className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-[#121418]">
          <div className="p-5 space-y-1.5">
            <dt className="text-sm font-semibold text-[#111214] dark:text-white">
              Early-Access Registrations &amp; Reservations (Cloudflare D1)
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              When you register for early access, we store your name, email address, selected plan hypothesis, optional business name and phone number, unique referral code, referral attribution, and reservation state in our Cloudflare D1 database.
            </dd>
          </div>

          <div className="p-5 space-y-1.5">
            <dt className="text-sm font-semibold text-[#111214] dark:text-white">
              Payment Processing (Paystack)
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Paid early-access reservations (₦2,000) are processed exclusively by Paystack. We never see, collect, or store your card number, CVV, or bank PIN. We store only transaction references, payment status, and verification timestamps returned by Paystack.
            </dd>
          </div>

          <div className="p-5 space-y-1.5">
            <dt className="text-sm font-semibold text-[#111214] dark:text-white">
              Transactional Emails (Resend) &amp; Bot Protection (Cloudflare Turnstile)
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              We use Resend to dispatch registration confirmations, verified payment receipts, and direct contact messages. Form submissions may be protected against automated abuse by Cloudflare Turnstile.
            </dd>
          </div>

          <div className="p-5 space-y-1.5">
            <dt className="text-sm font-semibold text-[#111214] dark:text-white">
              Privacy-First Conversion Analytics
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              We measure aggregate funnel conversions (page views, plan selections, checkout starts, and verified completions) using privacy-focused analytics (Umami/Plausible when configured) and hashed first-party event counters without advertising cookies or cross-site tracking pixels. We honor browser Do-Not-Track (DNT) signals.
            </dd>
          </div>
        </dl>
      </section>

      <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          3. Retention, Access &amp; Deletion Rights
        </h2>
        <div className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            Registration and reservation records are retained for launch onboarding, accounting verification, and refund administration. You may request access to, correction of, or deletion of your registration record at any time by emailing{' '}
            <a href={`mailto:${AUTHORITATIVE_CONTACT.email}`} className="underline underline-offset-4 text-[#111214] dark:text-white">
              {AUTHORITATIVE_CONTACT.email}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
          4. Contact
        </h2>
        <div className="p-5 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-xs text-neutral-500">Privacy &amp; Data Requests</div>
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
              Open Contact Form
            </button>
          )}
        </div>
      </section>

      <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4 text-sm text-neutral-600 dark:text-neutral-400">
        <button
          type="button"
          onClick={() => onNavigate('terms')}
          className="hover:text-[#111214] dark:hover:text-white inline-flex items-center gap-1.5 min-h-[40px]"
        >
          <span>Read Terms &amp; Refund Policy</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('early-access')}
          className="hover:text-[#111214] dark:hover:text-white inline-flex items-center gap-1.5 min-h-[40px]"
        >
          <span>Go to Early Access</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
