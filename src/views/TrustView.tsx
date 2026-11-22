import React from 'react';
import { PageRoute } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowRight } from 'lucide-react';
import { AUTHORITATIVE_CONTACT } from '../config/contact';

interface TrustViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
  onOpenContact?: () => void;
}

export const TrustView: React.FC<TrustViewProps> = ({ onNavigate, onOpenContact }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
      <Breadcrumb
        items={[
          { label: 'Home', page: 'home' },
          { label: 'Trust, Ethics & Colophon', active: true },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Operating Standards &amp; Protocol
        </p>

        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight leading-tight">
          Trust, Transparency &amp; Colophon
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          EddiPRINCE.com is a personal digital headquarters founded on radical intellectual honesty. This document outlines our epistemic standards, privacy guarantees, and technical colophon.
        </p>
      </header>

      {/* 1. Radical Transparency & Zero Synthetic Prestige */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          Zero Synthetic Prestige Policy
        </h2>

        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          Modern technology portfolios frequently suffer from &ldquo;synthetic prestige&rdquo;—inflated user counts, cherry-picked revenue figures, fabricated enterprise logos, and unverified testimonials.
        </p>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] divide-y divide-neutral-200 dark:divide-neutral-800">
          <div className="px-5 py-3 text-xs font-semibold text-neutral-500">
            Invariant Operating Rules
          </div>
          <ul className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-sm text-neutral-700 dark:text-neutral-300">
            <li className="px-5 py-3">
              Prototypes are clearly marked as prototypes; production systems are marked as production.
            </li>
            <li className="px-5 py-3">
              Completion percentages represent honest engineering milestones, never inflated vanity claims.
            </li>
            <li className="px-5 py-3">
              Hypotheses that fail in the Lab are retained with post-mortems rather than swept away.
            </li>
            <li className="px-5 py-3">
              Milestones reflect ground-truth dates from day zero (September 2026 onward).
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Epistemic Evidence Framework */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          Epistemic Evidence Framework
        </h2>

        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Every project, lab experiment, and field note in this archive carries an explicit epistemic classification to prevent ambiguity between ambition and verified fact:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-4 bg-white dark:bg-[#121418] space-y-1.5">
            <div className="text-xs font-semibold text-[#111214] dark:text-neutral-100">
              Idea
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Conceptual model or philosophical premise awaiting structural decomposition.
            </p>
          </div>

          <div className="p-4 bg-white dark:bg-[#121418] space-y-1.5">
            <div className="text-xs font-semibold text-[#111214] dark:text-neutral-100">
              Hypothesis
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Falsifiable proposition structured with clear testing criteria.
            </p>
          </div>

          <div className="p-4 bg-white dark:bg-[#121418] space-y-1.5">
            <div className="text-xs font-semibold text-[#111214] dark:text-neutral-100">
              Prototype
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Exploratory code spike built to stress-test an isolated architectural question.
            </p>
          </div>

          <div className="p-4 bg-white dark:bg-[#121418] space-y-1.5">
            <div className="text-xs font-semibold text-[#0F766E] dark:text-[#34D399]">
              Validated
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Empirically tested with reproducible outcomes and observable evidence.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Privacy & Data Ownership Stance */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          Privacy, Cookies &amp; Data Stance
        </h2>

        <div className="space-y-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            Your attention is treated with complete respect. EddiPRINCE.com enforces an uncompromising, privacy-first posture:
          </p>
          <ul className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-sm text-neutral-600 dark:text-neutral-400">
            <li className="py-3">
              <strong className="text-[#111214] dark:text-neutral-100 font-semibold">Zero Advertising Cookies:</strong> We do not set marketing, profiling, or cross-site tracking cookies.
            </li>
            <li className="py-3">
              <strong className="text-[#111214] dark:text-neutral-100 font-semibold">Privacy-First Measurement:</strong> Aggregate funnel conversions are recorded via first-party counters and privacy-focused analytics while respecting browser Do-Not-Track (DNT) signals.
            </li>
            <li className="py-3">
              <strong className="text-[#111214] dark:text-neutral-100 font-semibold">Local-First Theme Preference:</strong> Your light or dark mode preference is saved locally in your browser (<code className="font-mono-code text-xs">theme-mode</code>) and never transmitted.
            </li>
            <li className="py-3">
              <strong className="text-[#111214] dark:text-neutral-100 font-semibold">Direct Correspondence:</strong> Inquiries sent through the Contact form route directly to <code className="font-mono-code text-xs">{AUTHORITATIVE_CONTACT.email}</code>. We never sell or trade contact details.
            </li>
            <li className="py-3">
              <strong className="text-[#111214] dark:text-neutral-100 font-semibold">Physical Address Policy:</strong> Under our zero-fabrication commitment, no physical corporate mailing address is published because none has been established. Direct communication is conducted strictly through verified email and public social profiles.
            </li>
          </ul>
        </div>
      </section>

      {/* 4. Colophon: Typography, Tech Stack & Infrastructure */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          Colophon: Typography &amp; Architecture
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-white dark:bg-[#121418] space-y-3">
            <div className="text-xs font-semibold text-neutral-500">
              Typography
            </div>
            <div className="space-y-2.5 text-sm">
              <div>
                <span className="font-display font-semibold block text-[#111214] dark:text-neutral-100">
                  Plus Jakarta Sans
                </span>
                <span className="text-xs text-neutral-500">
                  Display headings, UI controls &amp; body text
                </span>
              </div>
              <div>
                <span className="font-editorial text-base block text-[#111214] dark:text-neutral-100">
                  Source Serif 4
                </span>
                <span className="text-xs text-neutral-500">
                  Editorial essay titles &amp; longform prose
                </span>
              </div>
              <div>
                <span className="font-mono-code text-xs block text-[#111214] dark:text-neutral-100">
                  JetBrains Mono
                </span>
                <span className="text-xs text-neutral-500">
                  Reference codes, identifiers &amp; tabular figures
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-3">
            <div className="text-xs font-semibold text-neutral-500">
              Frontend Stack
            </div>
            <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
              <li>React 19 (TypeScript)</li>
              <li>Vite Build Engine</li>
              <li>Tailwind CSS v4</li>
              <li>Lucide React Icons</li>
              <li>SPA History &amp; Path Routing</li>
            </ul>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-3">
            <div className="text-xs font-semibold text-neutral-500">
              Backend &amp; Persistence
            </div>
            <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
              <li>Cloudflare Pages &amp; Functions</li>
              <li>Cloudflare D1 Relational Database</li>
              <li>Paystack Authoritative Verification</li>
              <li>Resend Transactional Mail</li>
              <li>Cloudflare Turnstile Protection</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Contact & Questions */}
      <section className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-xl font-semibold text-[#111214] dark:text-white">
            Questions regarding our standards?
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            I welcome critical inquiries, corrections on technical notes, and dialogue.
          </p>
        </div>

        {onOpenContact && (
          <button
            type="button"
            onClick={onOpenContact}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium inline-flex items-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </section>
    </div>
  );
};
