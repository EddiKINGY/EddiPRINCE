import React from 'react';
import { PageRoute } from '../types';
import { PROJECTS } from '../data/content';
import { ArrowRight, ArrowLeft, AlertCircle, MessageSquare } from 'lucide-react';
import { ConnectedArchiveSection } from '../components/ConnectedArchiveSection';
import { getConnectedArchiveContext } from '../data/archiveGraph';
import { Breadcrumb } from '../components/Breadcrumb';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { StickyMobileCta } from '../components/StickyMobileCta';
import { ProgressiveDisclosureCard } from '../components/ProgressiveDisclosureCard';

interface BuildsViewProps {
  selectedProjectId?: string;
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const BuildsView: React.FC<BuildsViewProps> = ({ selectedProjectId, onNavigate }) => {
  const selectedProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId || p.slug === selectedProjectId)
    : null;

  if (selectedProject) {
    return (
      <div className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'Builds', page: 'builds' },
              { label: selectedProject.title, active: true },
            ]}
            onNavigate={onNavigate}
          />
          <button
            type="button"
            onClick={() => onNavigate('builds')}
            className="min-h-[40px] px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111214] dark:hover:text-white transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Builds</span>
          </button>
        </div>

        {/* Project Header */}
        <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span className="font-medium text-[#111214] dark:text-neutral-200">
              {selectedProject.status === 'Paused' ? 'Paused Until Further Notice' : selectedProject.status}
            </span>
            <span aria-hidden="true">·</span>
            <EvidenceBadge level={selectedProject.evidenceLevel} />
            <span aria-hidden="true">·</span>
            <span>{selectedProject.category}</span>
            <span aria-hidden="true">·</span>
            <span>Initiated {selectedProject.dateStarted}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight break-words">
            {selectedProject.title}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {selectedProject.tagline}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-code text-neutral-500">
            {selectedProject.technologies.map((tech, i) => (
              <React.Fragment key={tech}>
                {i > 0 && <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">/</span>}
                <span>{tech}</span>
              </React.Fragment>
            ))}
          </div>

          <div className="p-4 mt-4 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-1">
            <div className="font-semibold text-[#111214] dark:text-neutral-100">
              Project Status: Paused Until Further Notice
            </div>
            <p className="leading-relaxed">
              The building of Tatashi Market is currently paused until further notice. All architectures, backend consolidation records, and system visualizations documented below remain preserved as part of the engineering archive, not a live production deployment.
            </p>
          </div>
        </header>

        <div className="space-y-12 text-neutral-800 dark:text-neutral-200">
          {/* Problem & Market Fracture */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-neutral-500">
              01. The Problem &amp; Market Fracture
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
              {selectedProject.problem}
            </p>
          </section>

          {/* Core Motivation */}
          <section className="space-y-3 border-t border-neutral-200/80 dark:border-neutral-800/80 pt-10">
            <h2 className="text-sm font-semibold text-neutral-500">
              02. Why Build This: The Systems Hypothesis
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
              {selectedProject.motivation}
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 pt-2">
              {selectedProject.vision}
            </p>
          </section>

          {/* Technical Blueprint & State Machine */}
          <section className="space-y-6 border-t border-neutral-200/80 dark:border-neutral-800/80 pt-10">
            <h2 className="text-sm font-semibold text-neutral-500">
              03. Architecture &amp; Escrow Statechart
            </h2>

            {selectedProject.id === 'tatashi-market' && (
              <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-[#121418]">
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#0F766E] dark:text-[#34D399]">
                      Architecture Milestone · Completed
                    </span>
                    <span className="text-neutral-500">September 2026</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#111214] dark:text-white">
                    Backend Architecture Consolidated Around Express
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Eliminated competing backend paths by establishing Node.js/Express as the canonical application server with PostgreSQL/Supabase as the authoritative datastore. Python/FastAPI is cleanly parked as reference architecture.
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('notes', 'tatashi-market-backend-consolidation')}
                      className="text-xs font-medium text-[#111214] dark:text-neutral-100 hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>Read Consolidation Record</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-neutral-600 dark:text-neutral-300">
                      Architecture Reflection · Observed
                    </span>
                    <span className="text-neutral-500">October 2026</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#111214] dark:text-white">
                    Seeing Tatashi Market as a System
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Visualized the codebase with GitDiagram to inspect structural boundaries across services, operations, and persistence. The diagram didn't build the system—it served as a thinking tool to prioritize what needs attention next.
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('notes', 'seeing-tatashi-market-as-a-system')}
                      className="text-xs font-medium text-[#111214] dark:text-neutral-100 hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>Read System Reflection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              {selectedProject.architectureNotes}
            </p>

            <div className="p-5 rounded-xl bg-white dark:bg-[#121418] border border-neutral-200 dark:border-neutral-800 font-mono-code text-xs space-y-2 text-neutral-700 dark:text-neutral-300">
              <div className="text-neutral-500 text-xs font-sans font-medium">Transaction Lifecycle Statechart</div>
              <div className="overflow-x-auto no-scrollbar py-2 text-xs whitespace-nowrap leading-relaxed">
                <div>[1. Supplier Profile]  ──(Micro-Proof Identity)──&gt; [2. Verified Status]</div>
                <div>[3. Buyer Quote]      ──(Escrow Deposit)       ──&gt; [4. Vault Locked (Local Fiat)]</div>
                <div>[5. Freight Intake]    ──(Waybill Barcode)      ──&gt; [6. Transit Milestone Validated]</div>
                <div>[7. Cargo Delivery]    ──(Physical Handoff OTP) ──&gt; [8. Automated Vault Settlement]</div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/20 text-sm text-amber-900 dark:text-amber-200 leading-relaxed flex items-start gap-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-1 text-amber-600 dark:text-amber-400" />
              <div>
                <strong>Core Physical Constraint:</strong> Software alone cannot inspect cargo crates in a customs depot. System integrity requires coupling asynchronous digital escrow with verified physical carrier weigh-ins.
              </div>
            </div>
          </section>

          {/* Lessons Learned */}
          <section className="space-y-4 border-t border-neutral-200/80 dark:border-neutral-800/80 pt-10">
            <h2 className="text-sm font-semibold text-neutral-500">
              04. Lessons &amp; Empirical Discoveries
            </h2>
            <ol className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 border-t border-b border-neutral-200/80 dark:border-neutral-800/80">
              {selectedProject.lessonsLearned.map((lesson, idx) => (
                <li key={idx} className="py-4 flex items-baseline gap-4">
                  <span className="font-mono-code text-xs text-neutral-400 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {lesson}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Phased Milestones */}
          <section className="space-y-5 border-t border-neutral-200/80 dark:border-neutral-800/80 pt-10">
            <h2 className="text-sm font-semibold text-neutral-500">
              05. Chronological Roadmap &amp; Changelog
            </h2>
            <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80">
              {selectedProject.timeline.map((item, idx) => (
                <div key={idx} className="py-4 first:pt-0 space-y-1">
                  <span className="text-xs text-neutral-500">
                    {item.date}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.notes}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <ConnectedArchiveSection
            entityType="PROJECT"
            entityId={selectedProject.id}
            onNavigate={onNavigate}
            title="Connected in the Archive"
            subtitle="Field notes, empirical experiments, milestones, and foundational ideas cross-referenced with Tatashi Market."
          />
        </div>

        <StickyMobileCta
          id="sticky-mobile-build-contact"
          label="Discuss build architecture"
          actionText={`Discuss ${selectedProject.title} Architecture`}
          hintText="Direct correspondence with Eddi Prince"
          icon={<MessageSquare className="w-4 h-4" aria-hidden="true" />}
          onAction={() => onNavigate('contact')}
          storageKey={`project_${selectedProject.id}`}
        />
      </div>
    );
  }

  return (
    <div className="space-y-12 py-8 sm:py-12 max-w-4xl mx-auto">
      <div className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <Breadcrumb items={[{ label: 'Builds', active: true }]} onNavigate={onNavigate} />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          Builds
        </h1>
        <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
          The public directory of software systems and infrastructure I am actively designing. Rather than scattering attention across ten disposable prototypes, I focus deeply on durable architectures and document every failure mode openly.
        </p>
      </div>

      <div className="space-y-6">
        {PROJECTS.map((project) => {
          const archiveContext = getConnectedArchiveContext('PROJECT', project.id);
          return (
            <ProgressiveDisclosureCard
              key={project.id}
              id={`build-card-${project.id}`}
              level1={{
                title: project.title,
                summary: project.tagline,
                state: {
                  label: project.status === 'Paused' ? 'Paused Until Further Notice' : project.status,
                  evidenceLevel: project.evidenceLevel,
                },
                primaryAction: {
                  label: 'Read Specification Case Study',
                  onClick: () => onNavigate('builds', project.id),
                  ariaLabel: `Read Specification Case Study for ${project.title}`,
                },
              }}
              level2={{
                tags: project.technologies,
                metadata: [
                  { label: 'Phase', value: project.currentStage },
                  { label: 'Category', value: project.category },
                  { label: 'Initiated', value: project.dateStarted },
                ],
                relatedWorkCount: archiveContext.totalCount,
                relatedWorkLabel: 'Archive links',
              }}
              level3={{
                methodology: `Exploratory domain analysis and architecture specification. Focused on ${project.category.toLowerCase()} constraints and failure-mode analysis before writing code.`,
                technicalDetails: (
                  <div className="space-y-2">
                    <p>{project.shortDescription}</p>
                    <p className="text-xs text-neutral-500">
                      Problem Context: {project.problem}
                    </p>
                  </div>
                ),
                evidenceNotes: `Epistemic Status: ${project.evidenceLevel}. Pre-code domain modeling and state-machine design. No production claims are made.`,
                archiveLinks: [
                  ...archiveContext.notes.map((n) => ({
                    label: `Field Note: ${n.title}`,
                    onClick: () => onNavigate('notes', n.slug),
                  })),
                  ...archiveContext.experiments.map((e) => ({
                    label: `Lab Experiment: ${e.title}`,
                    onClick: () => onNavigate('lab', e.id),
                  })),
                ],
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
