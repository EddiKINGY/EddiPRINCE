import React, { useState } from 'react';
import { PageRoute } from '../types';
import { Breadcrumb } from './Breadcrumb';
import { ConnectedArchiveSection } from './ConnectedArchiveSection';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
} from 'lucide-react';

interface TatashiConsolidationArtifactProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const TatashiConsolidationArtifact: React.FC<TatashiConsolidationArtifactProps> = ({
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}${window.location.pathname}#notes/tatashi-market-backend-consolidation`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
      {/* 1. Breadcrumb & Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <Breadcrumb
          items={[
            { label: 'Writing', page: 'notes' },
            { label: 'Tatashi Market: Consolidating the Backend', active: true },
          ]}
          onNavigate={onNavigate}
        />
        <button
          type="button"
          onClick={() => onNavigate('notes')}
          className="min-h-[40px] px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111214] dark:hover:text-white transition-colors shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Notes</span>
        </button>
      </div>

      {/* 2. Article Header & Metadata */}
      <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <span className="font-medium text-[#0F766E] dark:text-[#34D399]">
            Engineering Milestone
          </span>
          <span aria-hidden="true">·</span>
          <span>September 26, 2026</span>
          <span aria-hidden="true">·</span>
          <span>8 min read</span>
          <span aria-hidden="true">·</span>
          <span>By EddiPRINCE</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#111214] dark:text-white leading-[1.12] break-words">
          Tatashi Market: Consolidating the Backend
        </h1>

        <p className="text-lg sm:text-xl font-editorial italic text-neutral-600 dark:text-neutral-300 leading-relaxed">
          From competing backend implementations to one canonical request path.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500 border-t border-neutral-200/70 dark:border-neutral-800">
          <div>
            Domain:{' '}
            <strong className="font-medium text-[#111214] dark:text-neutral-200">
              Cross-Border Commerce Infrastructure
            </strong>
          </div>
          <button
            type="button"
            onClick={handleCopyLink}
            className="min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 inline-flex items-center gap-1.5 hover:text-[#111214] dark:hover:text-white transition-colors text-neutral-700 dark:text-neutral-300"
            aria-label="Copy note link"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copied ? 'Link Copied' : 'Share Note'}</span>
          </button>
        </div>
      </header>

      {/* 3. Summary Banner */}
      <section
        aria-label="Milestone Summary"
        className="rounded-xl p-6 sm:p-7 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[#0F766E] dark:text-[#34D399]">
            Architectural Record
          </span>
          <span className="text-neutral-500">
            Doc v1.0.0 · Approved &amp; Implemented
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
            Backend architecture consolidated
          </h2>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Previously, Tatashi Market had both Express and FastAPI implementations competing for
            the same backend boundary. That architecture has now been consolidated around{' '}
            <strong className="text-[#111214] dark:text-white font-semibold">
              Node.js + Express
            </strong>{' '}
            as the active backend. The result is one canonical API path, one authoritative data path,
            and clearly defined storage boundaries.
          </p>
        </div>

        {/* Hairline twin-state grid */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-4 bg-[#F9F9F8] dark:bg-[#0E1014] flex items-center justify-between gap-3">
            <div>
              <dt className="text-xs text-neutral-500">Architecture Milestone</dt>
              <dd className="text-sm font-semibold text-[#0F766E] dark:text-[#34D399] mt-0.5">
                Completed
              </dd>
            </div>
            <span className="text-xs text-neutral-500">September 2026</span>
          </div>

          <div className="p-4 bg-[#F9F9F8] dark:bg-[#0E1014] flex items-center justify-between gap-3">
            <div>
              <dt className="text-xs text-neutral-500">Product Build Record</dt>
              <dd className="text-sm font-semibold text-[#111214] dark:text-neutral-200 mt-0.5">
                Paused until further notice
              </dd>
            </div>
            <span className="text-xs text-neutral-500">Engineering Record</span>
          </div>
        </dl>

        <p className="text-xs text-neutral-500 leading-relaxed">
          Note: This architectural milestone was completed in September 2026; active building on the original prototype was paused while commercial validation proceeds. This is an engineering progress record, not a production launch claim.
        </p>
      </section>

      {/* 4. Visual Architecture Transformation */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
            The Architectural Transformation
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Comparison between the previous dual-backend divergence and the consolidated canonical system topology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          {/* BEFORE */}
          <div className="p-6 bg-[#F9F9F8] dark:bg-[#0E1014] space-y-4 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                  Before: Architectural Divergence
                </span>
                <span className="text-neutral-500">Split paths</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Two competing backend runtimes and duplicated client paths created ambiguity over business logic authority and data boundaries.
              </p>
            </div>

            <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-[#121418] text-xs">
              <div className="px-3.5 py-2.5 font-medium text-[#111214] dark:text-neutral-200">
                React 19 Frontend
              </div>
              <div className="px-3.5 py-2.5 space-y-0.5 text-neutral-600 dark:text-neutral-400">
                <div className="font-medium text-[#111214] dark:text-neutral-200">Duplicated API Clients</div>
                <div className="font-mono-code text-[11px]">src/services/apiClient.ts · src/utils/apiClient.ts</div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-neutral-200 dark:divide-neutral-800">
                <div className="px-3.5 py-2.5">
                  <div className="font-medium text-[#111214] dark:text-neutral-200">Node.js / Express</div>
                  <div className="text-[11px] text-neutral-500">Active in dev loop</div>
                </div>
                <div className="px-3.5 py-2.5">
                  <div className="font-medium text-[#111214] dark:text-neutral-200">Python / FastAPI</div>
                  <div className="text-[11px] text-neutral-500">Competing spec</div>
                </div>
              </div>
              <div className="px-3.5 py-2.5 text-neutral-600 dark:text-neutral-400">
                Overlapping schemas &amp; localStorage authority drift
              </div>
              <div className="px-3.5 py-2.5 text-neutral-600 dark:text-neutral-400">
                PostgreSQL / fragmented state
              </div>
            </div>

            <p className="text-xs text-neutral-500">
              Friction: Dual maintenance overhead &amp; schema divergence under mobile development constraints.
            </p>
          </div>

          {/* AFTER */}
          <div className="p-6 bg-white dark:bg-[#121418] space-y-4 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F766E] dark:text-[#34D399]">
                  After: Canonical Pipeline
                </span>
                <span className="text-[#0F766E] dark:text-[#34D399] font-medium">Consolidated</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                One canonical client, one Express application server gateway, verified middleware contracts, and authoritative PostgreSQL datastore.
              </p>
            </div>

            <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-[#0F766E]/30 dark:border-[#34D399]/30 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] text-xs">
              <div className="px-3.5 py-2.5 font-medium text-[#111214] dark:text-neutral-100">
                React 19 Frontend
              </div>
              <div className="px-3.5 py-2.5 space-y-0.5">
                <div className="font-medium text-[#111214] dark:text-neutral-100">Canonical API Client</div>
                <div className="font-mono-code text-[11px] text-[#0F766E] dark:text-[#34D399]">
                  src/services/apiClient.ts
                </div>
              </div>
              <div className="px-3.5 py-2.5 space-y-1">
                <div className="font-semibold text-[#111214] dark:text-neutral-100">
                  Express Application Server
                </div>
                <div className="text-[11px] text-neutral-600 dark:text-neutral-400">
                  Auth &amp; session verification · Tenant/branch checks · RBAC · Idempotency · Zod validation
                </div>
              </div>
              <div className="px-3.5 py-2.5 font-medium text-[#111214] dark:text-neutral-200">
                Domain Services (Verification, Inventory, Escrow)
              </div>
              <div className="px-3.5 py-2.5 font-semibold text-[#0F766E] dark:text-[#34D399]">
                Authoritative PostgreSQL / Supabase
              </div>
            </div>

            <p className="text-xs font-medium text-[#0F766E] dark:text-[#34D399]">
              Result: Zero competing backend paths, clear server authority, and a mobile-viable workflow.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Before & The Pragmatic Decision */}
      <section className="space-y-6 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          Before &amp; The Pragmatic Decision
        </h2>

        <div className="prose-editorial space-y-6 text-[#111214] dark:text-neutral-200">
          <div className="space-y-3">
            <h3>The Reality of the Divergence</h3>
            <p>
              In early prototyping, Tatashi Market accumulated an architectural fork. On one side,
              an active Express/Node.js server was wired into the build and preview workflow. On the
              other, a separate Python/FastAPI specification was drafted to model domain entities.
            </p>
            <p>
              The problem was not merely having different languages. The problem was{' '}
              <strong className="font-semibold text-[#111214] dark:text-white">
                architectural divergence
              </strong>
              : two distinct backend boundaries competing for the same business logic, duplicate API
              clients in <code className="text-xs font-mono-code bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">src/services</code> and{' '}
              <code className="text-xs font-mono-code bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">src/utils</code>, and client-side localStorage fallback
              behavior creeping into areas that strictly required authoritative server consensus.
            </p>
          </div>

          <div className="space-y-3">
            <h3>The Pragmatic Decision Under Constraints</h3>
            <p>
              I initially preferred Python/FastAPI for backend engineering and domain modeling.
              However, good engineering requires humility before real-world operational constraints.
              My reality is solo development, limited resources, and building and maintaining
              codebases primarily from a mobile setup and phone terminal.
            </p>
            <blockquote className="p-5 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] border border-neutral-200 dark:border-neutral-800 font-editorial italic text-lg sm:text-xl text-[#111214] dark:text-neutral-100">
              &ldquo;One working, testable backend is infinitely more valuable to this project right now
              than two competing implementations.&rdquo;
            </blockquote>
            <p>
              This was not an assertion that Express is universally superior to FastAPI. It was a
              disciplined, resource-aware architectural consolidation: eliminate competing paths,
              park the Python implementation cleanly as future reference architecture, and focus
              every ounce of execution on building out the live Express + Supabase request path.
            </p>
          </div>
        </div>
      </section>

      {/* 6. What Was Consolidated */}
      <section className="space-y-6 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          What Was Consolidated
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <div className="text-sm font-semibold text-[#111214] dark:text-white">
              Active Backend
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Express is now the sole active application server. FastAPI is no longer in the running
              path, eliminating competing runtime requirements.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <div className="text-sm font-semibold text-[#111214] dark:text-white">
              Canonical API Client
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <code className="font-mono-code text-[11px]">src/services/apiClient.ts</code> is the
              single authoritative client. The legacy utils path is now a backwards-compatible
              deprecated re-export.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <div className="text-sm font-semibold text-[#111214] dark:text-white">
              Authoritative Datastore
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              PostgreSQL / Supabase serves as the single source of truth for all business-critical
              state, backed by schema migrations and RLS policies.
            </p>
          </div>
        </div>

        {/* Canonical Flow Stack */}
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] overflow-hidden">
          <div className="px-5 py-3 bg-[#F9F9F8] dark:bg-[#0E1014] border-b border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-500">
            Canonical Request Pipeline
          </div>
          <ol className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-xs sm:text-sm">
            {[
              'User action in UI (e.g. confirm escrow milestone)',
              'Canonical API client (src/services/apiClient.ts)',
              'Express gateway and correlation ID logging',
              'Authentication token and session verification',
              'Tenant and branch boundary validation with RBAC check',
              'Rate limiting and idempotency key deduplication',
              'Zod schema validation and payload sanitization',
              'Domain service execution (escrow, ledger, verification)',
              'Authoritative PostgreSQL / Supabase mutation with RLS',
              'Sanitized JSON response and React Query state refresh',
            ].map((step, i) => (
              <li key={i} className="px-5 py-2.5 flex items-baseline gap-3 text-neutral-700 dark:text-neutral-300">
                <span className="font-mono-code text-xs text-neutral-400 tabular-nums shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={i === 8 ? 'font-medium text-[#0F766E] dark:text-[#34D399]' : ''}>
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Storage Boundaries */}
      <section className="space-y-5 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
            Controlled Storage Boundaries
          </h2>
          <p className="font-editorial italic text-lg text-neutral-700 dark:text-neutral-300">
            &ldquo;The browser may remember things. It does not become the source of truth for business state.&rdquo;
          </p>
        </div>

        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          An essential outcome of consolidation is the strict separation between what the browser can cache and what the server must authoritatively govern. LocalStorage fallback is strictly forbidden for business-critical entities.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-white dark:bg-[#121418] space-y-3">
            <div className="text-sm font-semibold text-[#0F766E] dark:text-[#34D399]">
              Server-Authoritative Only
            </div>
            <p className="text-xs text-neutral-500">
              Must originate from the database. Zero local client fallback.
            </p>
            <ul className="text-xs sm:text-sm space-y-1.5 text-neutral-700 dark:text-neutral-300">
              <li>Verified merchant identity</li>
              <li>User profiles &amp; tenant membership</li>
              <li>Live inventory &amp; stock tallies</li>
              <li>Orders, payments &amp; escrow state</li>
              <li>Financial ledger &amp; balances</li>
              <li>Carrier waybills &amp; dispute records</li>
            </ul>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-3">
            <div className="text-sm font-semibold text-[#111214] dark:text-white">
              Client-Only Storage (Browser)
            </div>
            <p className="text-xs text-neutral-500">
              Volatile browser persistence. Non-authoritative by design.
            </p>
            <ul className="text-xs sm:text-sm space-y-1.5 text-neutral-700 dark:text-neutral-300">
              <li>UI preferences (theme, filter toggles)</li>
              <li>Temporary form drafts before submission</li>
              <li>Ephemeral search history</li>
              <li>Explicit offline queues tagged <code className="font-mono-code text-xs">PENDING_SYNC</code></li>
              <li>Short-lived read caches with TTL</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. Financial State & Multi-Tenancy */}
      <section className="space-y-5 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          Financial State &amp; Multi-Tenancy Controls
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-white">
              Ledger-Derived Financials
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Balances are never stored as arbitrary mutable client fields. All commercial balances
              are derived strictly from an immutable transaction ledger. Calculations use integer
              minor units (e.g. kobo, cents) to prevent floating-point rounding errors, backed by
              asynchronous reconciliation and audit logging.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-white">
              Tenant &amp; Branch Isolation
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Consolidation ensures multi-tenant security runs through a single gatekeeper. Every
              incoming request is validated against the authenticated user&apos;s tenant ID and branch ID,
              enforced by server-side RBAC and Row-Level Security (RLS) in Supabase.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Why This Matters */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          Why This Matters
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
          Eliminating competing implementations yields immediate architectural clarity:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800 text-sm">
          <div className="p-4 bg-white dark:bg-[#121418] text-neutral-700 dark:text-neutral-300">
            <strong className="font-semibold text-[#111214] dark:text-white">One canonical client:</strong> Eliminates duplicate fetch implementations.
          </div>
          <div className="p-4 bg-white dark:bg-[#121418] text-neutral-700 dark:text-neutral-300">
            <strong className="font-semibold text-[#111214] dark:text-white">One runtime to debug:</strong> Zero context-switching across virtualenvs.
          </div>
          <div className="p-4 bg-white dark:bg-[#121418] text-neutral-700 dark:text-neutral-300">
            <strong className="font-semibold text-[#111214] dark:text-white">Strict data boundaries:</strong> No client tampering with inventory or escrow.
          </div>
          <div className="p-4 bg-white dark:bg-[#121418] text-neutral-700 dark:text-neutral-300">
            <strong className="font-semibold text-[#111214] dark:text-white">Mobile-first viability:</strong> A clean development loop that runs anywhere.
          </div>
        </div>
      </section>

      {/* 10. Human & Operational Story */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
          The Human &amp; Operational Story
        </h2>
        <div className="space-y-4 font-editorial italic text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            &ldquo;I started with a preference for Python/FastAPI, but the practical reality of building
            with limited resources forced me to confront an architectural problem: maintaining
            multiple backend implementations was creating unnecessary complexity.&rdquo;
          </p>
          <p>
            &ldquo;Instead of keeping both alive because they looked technically impressive, I consolidated
            the system around the backend that I could actually run, test, maintain, and continue
            building with. The goal was not to use the most impressive stack. The goal was to create
            one coherent system.&rdquo;
          </p>
        </div>
      </section>

      {/* 11. Completed Evidence Block */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
            Completed Evidence Block
          </h2>
          <span className="text-xs font-medium text-[#0F766E] dark:text-[#34D399]">
            Verified in codebase
          </span>
        </div>

        <ul className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] text-sm text-neutral-700 dark:text-neutral-300">
          {[
            'Express established as the sole active backend runtime.',
            'FastAPI removed from the active runtime architecture (parked cleanly).',
            'Canonical API client established at src/services/apiClient.ts.',
            'Duplicate API-client path converted into a deprecated backwards-compatible re-export.',
            'Tenant and branch validation enforced on server requests.',
            'Authoritative database path preserved via PostgreSQL / Supabase with RLS.',
            'LocalStorage authority boundaries strictly demarcated (zero client financial authority).',
            'No competing Python runtime required for active application execution.',
          ].map((item, idx) => (
            <li key={idx} className="px-5 py-3 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 12. What Remains */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
            What Remains
          </h2>
          <span className="text-xs text-neutral-500">Grounded roadmap</span>
        </div>

        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          The backend architecture consolidation is a milestone of simplification, not the finish line. The active technical scope centers on grounded domain mechanics:
        </p>

        <dl className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] text-sm">
          <div className="px-5 py-3.5">
            <dt className="font-semibold text-[#111214] dark:text-white">Verification Statechart</dt>
            <dd className="text-neutral-600 dark:text-neutral-400 mt-0.5">
              Implementing supplier tiered identity state machine (Unverified → Submitted → Attested → Active).
            </dd>
          </div>
          <div className="px-5 py-3.5">
            <dt className="font-semibold text-[#111214] dark:text-white">Escrow Release Coordinator</dt>
            <dd className="text-neutral-600 dark:text-neutral-400 mt-0.5">
              Multi-signature webhook pipeline for cargo milestone approvals.
            </dd>
          </div>
          <div className="px-5 py-3.5">
            <dt className="font-semibold text-[#111214] dark:text-white">Mobile Onboarding Prototype</dt>
            <dd className="text-neutral-600 dark:text-neutral-400 mt-0.5">
              Scoping lightweight mobile-first discovery wireframe for non-technical merchants.
            </dd>
          </div>
          <div className="px-5 py-3.5">
            <dt className="font-semibold text-[#111214] dark:text-white">Qualitative Trade Discovery</dt>
            <dd className="text-neutral-600 dark:text-neutral-400 mt-0.5">
              Primary corridor interviews with informal exporters in West and East Africa.
            </dd>
          </div>
        </dl>
      </section>

      {/* 13. Architectural Reflection */}
      <section className="pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="p-6 sm:p-7 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] border border-neutral-200 dark:border-neutral-800 space-y-3">
          <p className="font-editorial text-xl sm:text-2xl text-[#111214] dark:text-white leading-snug">
            &ldquo;Architecture is not only about choosing powerful technologies. It is also about removing ambiguity.&rdquo;
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            A simpler architecture that I can actually run, test, understand, and maintain is more useful to Tatashi Market right now than a theoretically broader architecture that I cannot operate consistently.
          </p>
        </div>
      </section>

      {/* 14. Cross-navigation */}
      <footer className="pt-8 border-t border-neutral-200 dark:border-neutral-800 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('builds', 'tatashi-market')}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium inline-flex items-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            <span>View Tatashi Market Spec</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('journey')}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white transition-colors"
            >
              Timeline
            </button>
            <button
              type="button"
              onClick={() => onNavigate('now')}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white transition-colors"
            >
              What I&apos;m Doing Now
            </button>
          </div>
        </div>

        <ConnectedArchiveSection
          entityType="ARTICLE"
          entityId="tatashi-market-backend-consolidation"
          onNavigate={onNavigate}
          title="Connected in the Archive"
          subtitle="Builds, empirical experiments, milestones, and foundational principles cross-referenced with this note."
        />
      </footer>
    </article>
  );
};
