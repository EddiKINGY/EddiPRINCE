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
  Layers,
  Compass,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Clock,
  Sparkles,
  FileCode2,
  Network,
  Eye,
  Workflow,
  ShieldCheck,
  Cpu,
  Database,
  ExternalLink,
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
    <article className="max-w-3xl mx-auto space-y-12 py-6 sm:py-10">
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
          onClick={() => onNavigate('notes')}
          className="min-h-[44px] px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 text-xs font-mono-code text-neutral-500 hover:text-neutral-900 dark:hover:text-white active:bg-neutral-100 dark:active:bg-neutral-800 transition-colors shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Notes</span>
        </button>
      </div>

      {/* 2. Article Header & Metadata */}
      <header className="space-y-5 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-neutral-400">
          <span className="uppercase text-sky-700 dark:text-sky-300 font-semibold bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-800">
            OBSERVATION • BUILDER'S NOTE
          </span>
          <span>•</span>
          <span>October 2026</span>
          <span>•</span>
          <span>6 min read</span>
          <span>•</span>
          <span>By EddiPRINCE</span>
        </div>

        <h1 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-neutral-900 dark:text-neutral-50 leading-[1.12] break-words">
          Seeing Tatashi Market as a System
        </h1>

        <p className="text-base sm:text-xl font-serif-display italic text-neutral-600 dark:text-neutral-300 leading-relaxed">
          What happened when I visualized the architecture behind the code.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-code text-neutral-500 border-t border-neutral-100 dark:border-neutral-800/80">
          <div className="flex items-center gap-2">
            <span className="text-neutral-400">Domain:</span>
            <span className="font-medium text-neutral-800 dark:text-neutral-200">
              Architecture Visualization &amp; Systems Inspection
            </span>
          </div>
          <button
            onClick={handleCopyLink}
            className="min-h-[40px] px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white active:scale-95 transition-all text-neutral-700 dark:text-neutral-300"
            aria-label="Copy note link"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? 'Link Copied' : 'Share Note'}</span>
          </button>
        </div>
      </header>

      {/* 3. ABOVE-THE-FOLD MESSAGE & TRUTHFUL STATUS BANNER */}
      <section
        aria-label="Core Insight Summary"
        className="rounded-2xl p-5 sm:p-7 border border-sky-500/30 bg-sky-50/40 dark:bg-sky-950/20 shadow-xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
              Builder Reflection • Systems Inspection
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono-code text-neutral-500 dark:text-neutral-400">
            <span>
              Product Status:{' '}
              <strong className="text-amber-700 dark:text-amber-400">In Progress</strong>
            </span>
          </div>
        </div>

        <blockquote className="space-y-3 font-serif-display text-lg sm:text-xl text-neutral-900 dark:text-neutral-100 leading-relaxed italic border-l-2 border-sky-500/60 pl-4 sm:pl-5">
          <p>
            «I had been looking at Tatashi Market one file, feature, and workflow at a time. Then I
            visualized the codebase.
          </p>
          <p>
            Seeing the relationships between the application shell, authentication, business
            workspace, marketplace, backend services, database, inventory, ledger, AI, and other
            systems gave me a different perspective on what I was actually building.
          </p>
          <p className="font-semibold not-italic font-sans-body text-base sm:text-lg text-sky-900 dark:text-sky-200">
            The diagram didn't build the system for me. It helped me see the system.»
          </p>
        </blockquote>

        <div className="pt-3 border-t border-sky-500/20 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-neutral-600 dark:text-neutral-400">
          <span>Epistemic Grade: Observation / Reflective Artifact</span>
          <span>No Benchmarks or Vanity Metrics Claimed</span>
        </div>
      </section>

      {/* 4. SHOW THE ACTUAL DIAGRAM (PRIMARY VISUAL ARTIFACT) */}
      <section className="space-y-4" aria-label="GitDiagram Architecture Visualization">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h2 className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 font-semibold">
              The Codebase Diagram (Evidence Artifact)
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsExpandedModal(true)}
              className="min-h-[36px] px-2.5 py-1 text-xs font-mono-code rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 inline-flex items-center gap-1.5 active:scale-95 transition-all shadow-2xs"
              title="Open full interactive viewport"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Expand View</span>
            </button>
          </div>
        </div>

        {/* Diagram Card Container */}
        <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-[#f1edfa] dark:bg-[#15121e] shadow-sm">
          <div className="p-3 sm:p-5 flex justify-center items-center overflow-x-auto">
            <picture>
              <source srcSet="/assets/tatashi-gitdiagram.webp" type="image/webp" />
              <source srcSet="/assets/tatashi-gitdiagram.svg" type="image/svg+xml" />
              <img
                src="/assets/tatashi-gitdiagram.png"
                alt="GitDiagram visualization of the Tatashi Market codebase showing the relationship between the application experience, business operations, marketplace and trade, backend services, identity, payments, and Neon database."
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full max-w-[680px] h-auto object-contain rounded-lg border border-neutral-200/50 dark:border-neutral-800/60 shadow-xs cursor-pointer hover:opacity-95 transition-opacity"
                onClick={() => setIsExpandedModal(true)}
              />
            </picture>
          </div>

          <div className="px-4 py-3 bg-white/80 dark:bg-neutral-900/90 border-t border-neutral-200/80 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400 font-sans-body space-y-1">
            <p className="font-medium text-neutral-800 dark:text-neutral-200">
              A generated view of the Tatashi Market codebase.
            </p>
            <p className="text-[13px] leading-relaxed">
              GitDiagram helped me see the relationships between the product experience, services,
              business operations, and data layer in one view. Tap or click expand to inspect every
              file node in high resolution.
            </p>
          </div>
        </div>

        {/* Expanded View Modal for Mobile & Desktop deep inspection */}
        {isExpandedModal && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col p-2 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded Architecture Visualization"
          >
            {/* Modal Toolbar */}
            <div className="flex items-center justify-between bg-neutral-900 text-white px-4 py-2.5 rounded-t-xl border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono-code font-semibold uppercase tracking-wider text-sky-400">
                  Full Diagram View
                </span>
                <span className="hidden sm:inline text-xs text-neutral-400 font-mono-code">
                  ({Math.round(zoomLevel * 100)}%)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleZoomOut}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleResetZoom}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300"
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomIn}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsExpandedModal(false)}
                  className="p-1.5 rounded-md hover:bg-neutral-800 text-neutral-300 ml-2"
                  aria-label="Close modal"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body with Zooming & Pan Scrolling */}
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
                  className="max-w-full w-[850px] h-auto object-contain shadow-md rounded"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 5. EXPLAIN WHAT BECAME VISIBLE */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 font-semibold">
            01. Structural Decomposition
          </h2>
          <h3 className="font-serif-display text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50">
            What became visible
          </h3>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            The visualization exposed how distinct domain concerns group together and where
            information flows across boundaries. Rather than a flat list of TypeScript files, four
            primary operational clusters emerged:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Cluster 1: Product Experience */}
          <div className="p-4 sm:p-5 rounded-xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/30 dark:bg-blue-950/20 space-y-2.5">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-sans-body">
                Product Experience
              </h4>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The front door and merchant workspace. Connects the root shell to public-facing and
              authenticated operations:
            </p>
            <ul className="text-xs font-mono-code text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>• Application shell <code className="text-blue-600 dark:text-blue-400">[App.tsx]</code></li>
              <li>• Authentication <code className="text-blue-600 dark:text-blue-400">[authService.ts]</code></li>
              <li>• Marketing website <code className="text-blue-600 dark:text-blue-400">[TatashiWebsite.tsx]</code></li>
              <li>• Business workspace <code className="text-blue-600 dark:text-blue-400">[BusinessView.tsx]</code></li>
              <li>• Business onboarding workflow</li>
            </ul>
          </div>

          {/* Cluster 2: Marketplace & Trade */}
          <div className="p-4 sm:p-5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-2.5">
            <div className="flex items-center gap-2">
              <Workflow className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-sans-body">
                Marketplace &amp; Trade
              </h4>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The exchange mechanisms governing discovery, transaction initiation, and dispute
              containment:
            </p>
            <ul className="text-xs font-mono-code text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>• Marketplace catalog discovery</li>
              <li>• Cross-border trade protocols</li>
              <li>• Trade lifecycle service &amp; inspection state machines</li>
            </ul>
          </div>

          {/* Cluster 3: Business Operations */}
          <div className="p-4 sm:p-5 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/30 dark:bg-amber-950/20 space-y-2.5">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-sans-body">
                Business Operations
              </h4>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The active execution hub invoked from within the merchant workspace during daily
              commerce:
            </p>
            <ul className="text-xs font-mono-code text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>• Inventory &amp; restocking trackers</li>
              <li>• POS &amp; credit ledger <code className="text-amber-600 dark:text-amber-400">[ledgerService.ts]</code></li>
              <li>• AI copilot assistant</li>
              <li>• Adaptive merchant experience</li>
              <li>• Knowledge retrieval <code className="text-amber-600 dark:text-amber-400">[ragService.ts]</code></li>
            </ul>
          </div>

          {/* Cluster 4: Services & Platform */}
          <div className="p-4 sm:p-5 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/30 dark:bg-rose-950/20 space-y-2.5">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 font-sans-body">
                Services &amp; Platform
              </h4>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              The consolidated authoritative backend and persistence boundary handling inbound
              requests:
            </p>
            <ul className="text-xs font-mono-code text-neutral-700 dark:text-neutral-300 space-y-1">
              <li>• HTTP server <code className="text-rose-600 dark:text-rose-400">[server.ts]</code></li>
              <li>• Authoritative API router</li>
              <li>• Payment provider integrations</li>
              <li>• Identity adapter</li>
              <li>• Neon database client <code className="text-rose-600 dark:text-rose-400">[neonClient.ts]</code></li>
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
          <p>
            <strong>Note on system maturity:</strong> The diagram illustrates structural
            relationships and boundary connections, not production readiness or completed volume.
            Exposing these nodes makes it clear which subsystems are actively coupled and where
            rigor must be applied.
          </p>
        </div>
      </section>

      {/* 6. THE IMPORTANT INSIGHT: PERSPECTIVE AS A THINKING TOOL */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 font-semibold">
            02. The Central Takeaway
          </h2>
          <h3 className="font-serif-display text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50">
            The useful part wasn't the diagram.
          </h3>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-sky-500/40 bg-gradient-to-br from-sky-50/50 via-white to-sky-50/20 dark:from-sky-950/30 dark:via-neutral-900 dark:to-sky-950/10 space-y-4">
          <p className="font-serif-display text-xl sm:text-2xl text-neutral-900 dark:text-neutral-100 leading-snug">
            «The useful part was the perspective it created.»
          </p>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
            When you're writing code daily, your mental model is inevitably narrow: you think about
            the syntax in line 42, the HTTP status returned by an Express handler, or whether a
            React hook is re-rendering. Stepping back into a structural representation forces you to
            ask completely different questions:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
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
              <div
                key={idx}
                className="p-3 rounded-lg border border-neutral-200/80 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 space-y-1"
              >
                <div className="text-xs font-mono-code font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
                  <span className="text-sky-600 dark:text-sky-400">?</span>
                  <span>{item.q}</span>
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  {item.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BEFORE / AFTER PERSPECTIVE (CONCEPTUAL CONTRAST) */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 font-semibold">
            03. Cognitive Shift
          </h2>
          <h3 className="font-serif-display text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50">
            Before vs. After: Inside the Codebase vs. Seeing the System
          </h3>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Nothing necessarily changed in the code simply because I generated the diagram. What
            changed first was my perspective.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Before */}
          <div className="p-5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code font-semibold text-neutral-500 uppercase tracking-wider">
                Before
              </span>
              <span className="text-xs font-mono-code text-neutral-400">Inside the Codebase</span>
            </div>
            <div className="space-y-1.5 text-xs font-mono-code text-neutral-600 dark:text-neutral-400">
              <div className="p-1.5 rounded bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                • Files &amp; directories
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                • Individual React components
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                • Express route handlers
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                • Helper utility functions
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                • Isolated feature tickets
              </div>
            </div>
            <p className="text-xs text-neutral-500 italic">
              «Cognitive friction: you see the immediate implementation but lose the macroscopic
              boundary lines.»
            </p>
          </div>

          {/* After */}
          <div className="p-5 rounded-xl border border-sky-300 dark:border-sky-800 bg-sky-50/30 dark:bg-sky-950/20 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code font-semibold text-sky-700 dark:text-sky-300 uppercase tracking-wider">
                After
              </span>
              <span className="text-xs font-mono-code text-sky-600 dark:text-sky-400">Seeing the System</span>
            </div>
            <div className="space-y-1.5 text-xs font-mono-code text-neutral-800 dark:text-neutral-200">
              <div className="p-1.5 rounded bg-white dark:bg-neutral-900 border border-sky-200 dark:border-sky-800/60 flex items-center justify-between">
                <span>Product Experience</span>
                <span className="text-sky-500 text-[10px]">Entry Surface</span>
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-900 border border-sky-200 dark:border-sky-800/60 flex items-center justify-between">
                <span>Services &amp; Platform</span>
                <span className="text-sky-500 text-[10px]">Canonical Server</span>
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-900 border border-sky-200 dark:border-sky-800/60 flex items-center justify-between">
                <span>Authoritative API &amp; Identity</span>
                <span className="text-sky-500 text-[10px]">Boundary</span>
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-900 border border-sky-200 dark:border-sky-800/60 flex items-center justify-between">
                <span>Business Operations</span>
                <span className="text-sky-500 text-[10px]">Ledger &amp; POS</span>
              </div>
              <div className="p-1.5 rounded bg-white dark:bg-neutral-900 border border-sky-200 dark:border-sky-800/60 flex items-center justify-between">
                <span>Marketplace &amp; Trade Lifecycle</span>
                <span className="text-sky-500 text-[10px]">Core Domain</span>
              </div>
            </div>
            <p className="text-xs text-sky-700 dark:text-sky-300 italic">
              «Clarity: seeing the system as interconnected flows lets you decide where to direct
              engineering focus.»
            </p>
          </div>
        </div>
      </section>

      {/* 8. CONNECTION TO BACKEND CONSOLIDATION */}
      <section className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 font-semibold">
            04. Progression &amp; Narrative Arc
          </h2>
          <h3 className="font-serif-display text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50">
            Connecting to the Backend Consolidation
          </h3>
        </div>

        <div className="p-5 sm:p-6 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/40 space-y-4">
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
            This visualization does not exist in a vacuum. It represents the immediate logical step
            following the backend consolidation documented in September 2026:
          </p>

          <div className="p-3 sm:p-4 rounded-lg bg-neutral-100/80 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700/60 text-xs font-mono-code space-y-2">
            <div className="text-neutral-400 text-[11px]">// Coherent engineering progression:</div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-neutral-800 dark:text-neutral-200 font-semibold">
              <span className="px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-700">1. Divergence</span>
              <span className="text-neutral-400">→</span>
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                2. Consolidation
              </span>
              <span className="text-neutral-400">→</span>
              <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300">
                3. Visualization
              </span>
              <span className="text-neutral-400">→</span>
              <span className="px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-700">4. Inspection</span>
              <span className="text-neutral-400">→</span>
              <span className="px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-700">5. Next Decisions</span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            <p>
              <strong>First:</strong> I faced competing backend implementations—an active Express
              server wired to client dev paths alongside a separate unmounted FastAPI specification.
            </p>
            <p>
              <strong>Then:</strong> I eliminated duplicate overhead by consolidating the active
              runtime strictly around Express and PostgreSQL/Supabase.
            </p>
            <p>
              <strong>Now:</strong> Visualizing the resulting codebase gives me an empirical lens to
              inspect how that consolidated backend actually fits with the business workspace, trade
              lifecycle, and persistent data layers.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 dark:border-neutral-800">
            <span className="text-xs font-mono-code text-neutral-500">
              Related Milestone: September 26, 2026
            </span>
            <button
              onClick={() => onNavigate('notes', 'tatashi-market-backend-consolidation')}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-mono-code font-semibold bg-emerald-600 hover:bg-emerald-700 text-white inline-flex items-center gap-1.5 transition-all active:scale-95 shadow-2xs"
            >
              <span>Read Backend Consolidation Record</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. WHAT I WANT TO FOCUS ON NEXT (THE DECISION TOOL) */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 font-semibold">
            05. Grounded Prioritization
          </h2>
          <h3 className="font-serif-display text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50">
            What I want to focus on next
          </h3>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Because visualization clarifies boundaries, it prevents me from chasing hypothetical
            features. Instead, it categorizes existing systems by verified reality:
          </p>
        </div>

        <div className="space-y-3">
          {/* Category A: Already Implemented */}
          <div className="p-4 rounded-xl border border-emerald-300/80 dark:border-emerald-800/80 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                Already Implemented
              </span>
            </div>
            <ul className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-1 pl-6 list-disc">
              <li>Canonical Node.js/Express backend server consolidation with unified request paths.</li>
              <li>PostgreSQL/Supabase authoritative persistence layer with schema migrations.</li>
              <li>Basic merchant workspace UI shell and routing structure in React/Vite.</li>
            </ul>
          </div>

          {/* Category B: Needs Verification */}
          <div className="p-4 rounded-xl border border-amber-300/80 dark:border-amber-800/80 bg-amber-50/30 dark:bg-amber-950/20 space-y-2">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Needs Immediate Verification
              </span>
            </div>
            <ul className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-1 pl-6 list-disc">
              <li>
                <strong>Architectural Boundaries:</strong> Ensuring the frontend client strictly uses
                the authoritative API and does not bypass business rules.
              </li>
              <li>
                <strong>Tenant Isolation:</strong> Validating that merchant inventory and POS ledger
                records cannot leak across merchant accounts.
              </li>
              <li>
                <strong>State Machine Invariants:</strong> Verifying trade lifecycle transitions
                (Deposit → Freight Hand-off → Verification → Release) reject invalid state jumps.
              </li>
            </ul>
          </div>

          {/* Category C: Planned */}
          <div className="p-4 rounded-xl border border-blue-300/80 dark:border-blue-800/80 bg-blue-50/30 dark:bg-blue-950/20 space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                Planned
              </span>
            </div>
            <ul className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-1 pl-6 list-disc">
              <li>Multi-signature milestone escrow release coordinator with authenticated webhooks.</li>
              <li>Simplified mobile-first UI for merchant inventory restocking and offline cash logging.</li>
            </ul>
          </div>

          {/* Category D: Future */}
          <div className="p-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 space-y-2">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-neutral-500" />
              <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                Future / Parked
              </span>
            </div>
            <ul className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 space-y-1 pl-6 list-disc">
              <li>Offloading heavy numeric trade calculations to the parked Python/FastAPI reference service.</li>
              <li>Third-party physical logistics barcode integration at border crossing depots.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. BUILDER'S NOTE */}
      <section className="space-y-4">
        <div className="p-5 sm:p-7 rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono-code font-semibold uppercase tracking-wider text-neutral-500">
              Builder's Note
            </span>
          </div>

          <p className="font-serif-display text-lg sm:text-xl italic text-neutral-800 dark:text-neutral-200 leading-relaxed">
            «I found this surprisingly useful.
          </p>
          <p className="font-serif-display text-lg sm:text-xl italic text-neutral-800 dark:text-neutral-200 leading-relaxed">
            When you're building continuously, it's easy to think in fragments: this component, that
            route, this service, that feature.
          </p>
          <p className="font-serif-display text-lg sm:text-xl italic text-neutral-800 dark:text-neutral-200 leading-relaxed">
            Seeing the project as a connected system forced me to zoom out. It didn't give me all
            the answers. It gave me better questions.»
          </p>
        </div>
      </section>

      {/* 11. WHAT I LEARNED */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 font-semibold">
          06. Core Reflections
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/40 dark:bg-neutral-900/40 space-y-1.5">
            <span className="text-xs font-mono-code text-neutral-400 font-semibold">01. Code vs. System</span>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Code tells me how the pieces are implemented. A system view helps me think about how
              the pieces relate.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/40 dark:bg-neutral-900/40 space-y-1.5">
            <span className="text-xs font-mono-code text-neutral-400 font-semibold">02. Proximity Blindness</span>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Building can make you too close to the individual parts. Stepping back reveals
              relationships that are difficult to notice when you're moving file by file.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-sky-200 dark:border-sky-900/50 bg-sky-50/20 dark:bg-sky-950/10 space-y-1.5 sm:col-span-2">
            <span className="text-xs font-mono-code text-sky-600 dark:text-sky-400 font-semibold">
              03. Visualization is Not Validation
            </span>
            <p className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed font-medium">
              Visualization is not validation. But it can be a powerful way to generate better
              questions. Building is not only writing code; it is developing better ways to
              understand what you're building.
            </p>
          </div>
        </div>
      </section>

      {/* 12. CONNECTED ARCHIVE RELATIONSHIPS */}
      <ConnectedArchiveSection
        entityType="NOTE"
        entityId="fn-005"
        onNavigate={onNavigate}
        title="Connected in the Archive"
        subtitle="Tatashi Market builds, milestone records, and empirical field notes cross-referenced with this architecture visualization."
      />

      {/* Sticky Mobile CTA for direct correspondence */}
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
