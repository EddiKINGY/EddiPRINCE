import React, { useState } from 'react';
import { PageRoute } from '../types';
import { Breadcrumb } from './Breadcrumb';
import { ConnectedArchiveSection } from './ConnectedArchiveSection';
import { StickyMobileCta } from './StickyMobileCta';
import {
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';

interface TatashiVisualizationArtifactProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const TatashiVisualizationArtifact: React.FC<TatashiVisualizationArtifactProps> = ({
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);
  const [isExpandedModal, setIsExpandedModal] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}${window.location.pathname}#notes/seeing-tatashi-market-as-a-system`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <article className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
      {/* 1. Breadcrumb & Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <Breadcrumb
          items={[
            { label: 'Writing', page: 'notes' },
            { label: 'Seeing Tatashi Market as a System', active: true },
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
            Observation · Builder&apos;s Note
          </span>
          <span aria-hidden="true">·</span>
          <span>October 2026</span>
          <span aria-hidden="true">·</span>
          <span>6 min read</span>
          <span aria-hidden="true">·</span>
          <span>By EddiPRINCE</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#111214] dark:text-white leading-[1.12] break-words">
          Seeing Tatashi Market as a System
        </h1>

        <p className="text-lg sm:text-xl font-editorial italic text-neutral-600 dark:text-neutral-300 leading-relaxed">
          What happened when I visualized the architecture behind the code.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500 border-t border-neutral-200/70 dark:border-neutral-800">
          <div>
            Domain:{' '}
            <strong className="font-medium text-[#111214] dark:text-neutral-200">
              Architecture Visualization &amp; Systems Inspection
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

      {/* 3. Core Insight Summary */}
      <section
        aria-label="Core Insight Summary"
        className="rounded-xl p-6 sm:p-7 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[#0F766E] dark:text-[#34D399]">
            Systems Inspection
          </span>
          <span className="text-neutral-500">
            Status: Engineering reflection artifact
          </span>
        </div>

        <blockquote className="space-y-3 font-editorial text-lg sm:text-xl text-[#111214] dark:text-neutral-100 leading-relaxed italic">
          <p>
            &ldquo;I had been looking at Tatashi Market one file, feature, and workflow at a time. Then I
            visualized the codebase.
          </p>
          <p>
            Seeing the relationships between the application shell, authentication, business
            workspace, marketplace, backend services, database, inventory, ledger, AI, and other
            systems gave me a different perspective on what I was actually building.
          </p>
          <p className="font-display font-semibold not-italic text-base sm:text-lg text-[#111214] dark:text-white pt-1">
            The diagram didn&apos;t build the system for me. It helped me see the system.&rdquo;
          </p>
        </blockquote>

        <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
          <span>Epistemic Grade: Observation / Reflective Artifact</span>
          <span>No benchmarks or vanity metrics claimed</span>
        </div>
      </section>

      {/* 4. GitDiagram Architecture Visualization */}
      <section className="space-y-4" aria-label="GitDiagram Architecture Visualization">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[#111214] dark:text-white">
            The Codebase Diagram (Evidence Artifact)
          </h2>
          <button
            type="button"
            onClick={() => setIsExpandedModal(true)}
            className="min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121418] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-[#111214] dark:text-neutral-200 inline-flex items-center gap-1.5 transition-colors"
            title="Open full interactive viewport"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Expand View</span>
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-[#f1edfa] dark:bg-[#15121e]">
          <div className="p-4 sm:p-6 flex justify-center items-center overflow-x-auto">
            <picture>
              <source srcSet="/assets/tatashi-gitdiagram.webp" type="image/webp" />
              <source srcSet="/assets/tatashi-gitdiagram.svg" type="image/svg+xml" />
              <img
                src="/assets/tatashi-gitdiagram.png"
                alt="GitDiagram visualization of the Tatashi Market codebase showing the relationship between the application experience, business operations, marketplace and trade, backend services, identity, payments, and Neon database."
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full max-w-[680px] h-auto object-contain rounded-lg border border-neutral-200/60 dark:border-neutral-800/60 cursor-pointer hover:opacity-95 transition-opacity"
                onClick={() => setIsExpandedModal(true)}
              />
            </picture>
          </div>

          <div className="px-5 py-3.5 bg-white dark:bg-[#121418] border-t border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
            <p className="font-medium text-[#111214] dark:text-neutral-200">
              A generated view of the Tatashi Market codebase.
            </p>
            <p className="leading-relaxed">
              GitDiagram helped visualize the relationships between the product experience, services,
              business operations, and data layer in one view. Click expand to inspect every node in high resolution.
            </p>
          </div>
        </div>

        {/* Expanded View Modal */}
        {isExpandedModal && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex flex-col p-2 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded Architecture Visualization"
          >
            <div className="flex items-center justify-between bg-[#111214] text-white px-4 py-2.5 rounded-t-xl border-b border-neutral-800">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-medium text-white">Full Diagram View</span>
                <span className="hidden sm:inline font-mono-code text-neutral-400 tabular-nums">
                  ({Math.round(zoomLevel * 100)}%)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300"
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpandedModal(false)}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300 ml-2"
                  aria-label="Close modal"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#f1edfa] dark:bg-[#15121e] overflow-auto rounded-b-xl p-4 sm:p-8 flex items-center justify-center">
              <div
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: 'top center',
                  transition: 'transform 0.15s ease-out',
                }}
                className="max-w-none"
              >
                <img
                  src="/assets/tatashi-gitdiagram.svg"
                  alt="Full resolution GitDiagram visualization"
                  referrerPolicy="no-referrer"
                  className="max-w-full w-[850px] h-auto object-contain rounded"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 5. Structural Decomposition */}
      <section className="space-y-6 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
            What became visible
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            The visualization exposed how distinct domain concerns group together and where
            information flows across boundaries. Four primary operational clusters emerged:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-white dark:bg-[#121418] space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-white">
              Product Experience
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The front door and merchant workspace, connecting the root shell to public and authenticated operations:
            </p>
            <ul className="text-xs text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>Application shell (<code className="font-mono-code">App.tsx</code>)</li>
              <li>Authentication (<code className="font-mono-code">authService.ts</code>)</li>
              <li>Marketing surface &amp; merchant workspace (<code className="font-mono-code">BusinessView.tsx</code>)</li>
              <li>Business onboarding workflow</li>
            </ul>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-white">
              Marketplace &amp; Trade
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The exchange mechanisms governing discovery, transaction initiation, and dispute containment:
            </p>
            <ul className="text-xs text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>Marketplace catalog discovery</li>
              <li>Cross-border trade protocols</li>
              <li>Trade lifecycle service &amp; inspection state machines</li>
            </ul>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-white">
              Business Operations
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The execution hub invoked from within the merchant workspace during daily commerce:
            </p>
            <ul className="text-xs text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>Inventory &amp; restocking trackers</li>
              <li>POS &amp; credit ledger (<code className="font-mono-code">ledgerService.ts</code>)</li>
              <li>Knowledge retrieval (<code className="font-mono-code">ragService.ts</code>)</li>
            </ul>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-white">
              Services &amp; Platform
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The consolidated authoritative backend and persistence boundary handling inbound requests:
            </p>
            <ul className="text-xs text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>HTTP server (<code className="font-mono-code">server.ts</code>) &amp; authoritative API router</li>
              <li>Payment provider integrations &amp; identity adapter</li>
              <li>Relational database client</li>
            </ul>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">
          <strong className="font-semibold text-[#111214] dark:text-neutral-200">Note on system maturity:</strong> The diagram illustrates structural relationships and boundary connections, not production readiness or completed volume.
        </p>
      </section>

      {/* 6. Central Takeaway */}
      <section className="space-y-6 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
            The useful part wasn&apos;t the diagram
          </h2>
          <p className="font-editorial text-xl italic text-neutral-700 dark:text-neutral-300">
            &ldquo;The useful part was the perspective it created.&rdquo;
          </p>
        </div>

        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          When writing code daily, your mental model is narrow: syntax, status codes, or component re-renders. Stepping back into a structural representation forces sharper questions:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          {[
            { q: 'What depends on what?', note: 'Tracing downstream cascading failures.' },
            { q: 'Where is the authoritative boundary?', note: 'Verifying data mutation ownership.' },
            { q: 'Which systems are actually connected?', note: 'Detecting orphaned or illusory modules.' },
            { q: 'Which parts are core vs. supporting?', note: 'Distinguishing trade mechanics from sidecars.' },
            { q: 'Where is complexity accumulating?', note: 'Identifying multi-hop dependency clusters.' },
            { q: 'What should I simplify?', note: 'Pruning unnecessary abstractions early.' },
            { q: 'What should I verify next?', note: 'Selecting the most critical failure surfaces.' },
            { q: 'What can wait?', note: 'Resisting premature feature expansion.' },
          ].map((item, idx) => (
            <div key={idx} className="p-4 bg-white dark:bg-[#121418] space-y-1">
              <div className="text-sm font-medium text-[#111214] dark:text-neutral-100">
                {item.q}
              </div>
              <div className="text-xs text-neutral-500">
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Before / After Perspective */}
      <section className="space-y-6 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
            Inside the codebase vs. seeing the system
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Nothing necessarily changed in the code simply because I generated the diagram. What changed first was perspective.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-[#F9F9F8] dark:bg-[#0E1014] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-neutral-600 dark:text-neutral-400">Before</span>
              <span className="text-neutral-500">Inside the codebase</span>
            </div>
            <ul className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              <li className="py-2">Files &amp; directories</li>
              <li className="py-2">Individual React components</li>
              <li className="py-2">Express route handlers</li>
              <li className="py-2">Helper utility functions</li>
              <li className="py-2">Isolated feature tickets</li>
            </ul>
            <p className="text-xs text-neutral-500">
              Cognitive friction: immediate implementation hides macroscopic boundary lines.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#0F766E] dark:text-[#34D399]">After</span>
              <span className="text-neutral-500">Seeing the system</span>
            </div>
            <ul className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-xs sm:text-sm text-[#111214] dark:text-neutral-200">
              <li className="py-2 flex justify-between gap-2">
                <span>Product Experience</span>
                <span className="text-xs text-neutral-500">Entry surface</span>
              </li>
              <li className="py-2 flex justify-between gap-2">
                <span>Services &amp; Platform</span>
                <span className="text-xs text-neutral-500">Canonical server</span>
              </li>
              <li className="py-2 flex justify-between gap-2">
                <span>Authoritative API &amp; Identity</span>
                <span className="text-xs text-neutral-500">Boundary</span>
              </li>
              <li className="py-2 flex justify-between gap-2">
                <span>Business Operations</span>
                <span className="text-xs text-neutral-500">Ledger &amp; POS</span>
              </li>
              <li className="py-2 flex justify-between gap-2">
                <span>Marketplace &amp; Trade Lifecycle</span>
                <span className="text-xs text-neutral-500">Core domain</span>
              </li>
            </ul>
            <p className="text-xs text-[#0F766E] dark:text-[#34D399]">
              Clarity: interconnected flows clarify where to focus engineering effort.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Progression & Narrative Arc */}
      <section className="space-y-5 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
          Connecting to the Backend Consolidation
        </h2>

        <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5">
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            This visualization follows the backend consolidation documented in September 2026:
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400 border-y border-neutral-200/70 dark:border-neutral-800 py-3">
            <span>01 Divergence</span>
            <span aria-hidden="true">→</span>
            <span className="font-medium text-[#111214] dark:text-neutral-200">02 Consolidation</span>
            <span aria-hidden="true">→</span>
            <span className="font-semibold text-[#0F766E] dark:text-[#34D399]">03 Visualization</span>
            <span aria-hidden="true">→</span>
            <span>04 Inspection</span>
            <span aria-hidden="true">→</span>
            <span>05 Next Decisions</span>
          </div>

          <div className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            <p>
              <strong className="font-semibold text-[#111214] dark:text-neutral-200">First:</strong> Competing backend implementations created duplicate overhead across Express and FastAPI drafts.
            </p>
            <p>
              <strong className="font-semibold text-[#111214] dark:text-neutral-200">Then:</strong> Active runtime paths were consolidated around Node.js/Express and PostgreSQL.
            </p>
            <p>
              <strong className="font-semibold text-[#111214] dark:text-neutral-200">Now:</strong> Visualizing the system reveals how the backend connects to merchant operations, trade workflows, and persistent storage.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-neutral-500">
              Related milestone: September 26, 2026
            </span>
            <button
              type="button"
              onClick={() => onNavigate('notes', 'tatashi-market-backend-consolidation')}
              className="min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] hover:bg-neutral-800 dark:hover:bg-neutral-200 inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Read Consolidation Record</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. Grounded Prioritization */}
      <section className="space-y-5 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white">
            What I want to focus on next
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Clarifying system boundaries separates verified implementation from open engineering questions:
          </p>
        </div>

        <dl className="divide-y divide-neutral-200 dark:divide-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418]">
          <div className="p-5 space-y-2">
            <dt className="text-xs font-semibold text-[#0F766E] dark:text-[#34D399]">
              Already Implemented
            </dt>
            <dd className="text-sm text-neutral-700 dark:text-neutral-300 space-y-1">
              <p>Canonical Node.js/Express backend server consolidation with unified request paths.</p>
              <p>Authoritative persistence layer with schema migrations.</p>
              <p>Merchant workspace UI shell and routing structure in React/Vite.</p>
            </dd>
          </div>

          <div className="p-5 space-y-2">
            <dt className="text-xs font-semibold text-[#111214] dark:text-white">
              Needs Verification
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1.5">
              <p><strong className="text-[#111214] dark:text-neutral-200">Architectural Boundaries:</strong> Ensuring the frontend strictly uses the authoritative API without bypassing rules.</p>
              <p><strong className="text-[#111214] dark:text-neutral-200">Tenant Isolation:</strong> Validating merchant inventory and ledger records cannot leak across accounts.</p>
              <p><strong className="text-[#111214] dark:text-neutral-200">State Machine Invariants:</strong> Verifying trade lifecycle transitions reject invalid state jumps.</p>
            </dd>
          </div>

          <div className="p-5 space-y-2">
            <dt className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
              Planned Scope
            </dt>
            <dd className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
              <p>Multi-signature milestone escrow release coordinator with authenticated webhooks.</p>
              <p>Simplified mobile-first UI for merchant inventory restocking and cash logging.</p>
            </dd>
          </div>

          <div className="p-5 space-y-2">
            <dt className="text-xs font-semibold text-neutral-500">
              Future / Parked
            </dt>
            <dd className="text-sm text-neutral-500 space-y-1">
              <p>Offloading heavy numeric trade calculations to the parked Python/FastAPI reference service.</p>
              <p>Third-party logistics barcode integration at border crossing depots.</p>
            </dd>
          </div>
        </dl>
      </section>

      {/* 10. Builder's Note & Reflections */}
      <section className="space-y-6 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="p-6 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] border border-neutral-200 dark:border-neutral-800 space-y-3">
          <div className="text-xs font-semibold text-neutral-500">
            Builder&apos;s Note
          </div>
          <p className="font-editorial text-lg sm:text-xl italic text-[#111214] dark:text-neutral-200 leading-relaxed">
            &ldquo;When you&apos;re building continuously, it&apos;s easy to think in fragments: this component, that route, this service, that feature. Seeing the project as a connected system forced me to zoom out. It didn&apos;t give me all the answers. It gave me better questions.&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-white dark:bg-[#121418] space-y-1.5">
            <div className="text-xs font-semibold text-neutral-500">Code vs. System</div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Code shows how pieces are implemented. A system view clarifies how pieces relate.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-1.5">
            <div className="text-xs font-semibold text-neutral-500">Proximity Blindness</div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Moving file by file hides cross-cutting dependencies that appear when zooming out.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-1.5">
            <div className="text-xs font-semibold text-[#0F766E] dark:text-[#34D399]">Visualization ≠ Validation</div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Diagrams do not prove product demand; they help formulate sharper verification steps.
            </p>
          </div>
        </div>
      </section>

      <ConnectedArchiveSection
        entityType="NOTE"
        entityId="fn-005"
        onNavigate={onNavigate}
        title="Connected in the Archive"
        subtitle="Tatashi Market builds, milestone records, and empirical field notes cross-referenced with this architecture visualization."
      />

      <StickyMobileCta
        id="sticky-mobile-visualization-cta"
        label="Discuss system architecture"
        actionText="Discuss System Architecture"
        hintText="Direct correspondence with EddiPRINCE"
        icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
        onAction={() => {
          onNavigate('contact');
        }}
        storageKey="note_fn_005_vis"
      />
    </article>
  );
};
