import React, { useState } from 'react';
import { PageRoute } from '../types';
import { JOURNEY_MILESTONES } from '../data/content';
import { ArrowRight } from 'lucide-react';
import { getConnectedArchiveContext } from '../data/archiveGraph';
import { Breadcrumb } from '../components/Breadcrumb';
import { EvidenceBadge } from '../components/EvidenceBadge';

interface JourneyViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const JourneyView: React.FC<JourneyViewProps> = ({ onNavigate }) => {
  const [activeType, setActiveType] = useState<string>('ALL');

  const types = [
    { label: 'All', value: 'ALL' },
    { label: 'Projects', value: 'project_started' },
    { label: 'Experiments', value: 'experiment' },
    { label: 'Breakthroughs', value: 'breakthrough' },
    { label: 'Decisions', value: 'decision' },
  ];

  const filteredMilestones = activeType === 'ALL'
    ? JOURNEY_MILESTONES
    : JOURNEY_MILESTONES.filter((m) => m.type === activeType);

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
      {/* Header */}
      <div className="space-y-5 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <Breadcrumb items={[{ label: 'The Journey', active: true }]} onNavigate={onNavigate} />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          The Journey
        </h1>

        <p className="text-xl font-editorial italic text-neutral-700 dark:text-neutral-300">
          "The compound timeline from zero."
        </p>

        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Every meaningful endeavor begins without momentum. This chronological timeline documents the real sequence of technical decisions, architectural breakthroughs, experiments, and lessons learned.
        </p>

        {/* Segmented Filter */}
        <div className="pt-1 overflow-x-auto no-scrollbar">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-neutral-200/70 dark:bg-neutral-800/80">
            {types.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setActiveType(t.value)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeType === t.value
                    ? 'bg-white text-[#111214] dark:bg-[#121418] dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline entries */}
      <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        {filteredMilestones.map((m) => {
          const archiveContext = getConnectedArchiveContext('MILESTONE', m.id);
          return (
            <article key={m.id} className="py-7 first:pt-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span className="font-semibold text-[#111214] dark:text-neutral-200">
                  {m.formattedMonth}
                </span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{m.type.replace('_', ' ')}</span>
                {m.evidenceLevel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <EvidenceBadge level={m.evidenceLevel} />
                  </>
                )}
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#111214] dark:text-white tracking-tight break-words">
                {m.title}
              </h2>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {m.description}
              </p>

              {m.context && (
                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  <strong className="font-medium text-neutral-700 dark:text-neutral-300">Context:</strong> {m.context}
                </p>
              )}

              {(archiveContext.totalCount > 0 || m.relatedRoute) && (
                <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                  <span className="text-neutral-500">Related:</span>
                  {archiveContext.projects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onNavigate('builds', p.id)}
                      className="font-medium text-[#111214] dark:text-neutral-200 hover:underline underline-offset-4"
                    >
                      {p.title} →
                    </button>
                  ))}
                  {archiveContext.notes.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => onNavigate('notes', n.slug)}
                      className="font-medium text-[#111214] dark:text-neutral-200 hover:underline underline-offset-4"
                    >
                      {n.title} →
                    </button>
                  ))}
                  {archiveContext.experiments.map((exp) => (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => onNavigate('lab', exp.id)}
                      className="font-medium text-[#111214] dark:text-neutral-200 hover:underline underline-offset-4"
                    >
                      {exp.title} →
                    </button>
                  ))}
                  {archiveContext.ideas.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => onNavigate('about', b.id)}
                      className="font-medium text-[#111214] dark:text-neutral-200 hover:underline underline-offset-4"
                    >
                      Principle →
                    </button>
                  ))}
                  {m.relatedRoute && archiveContext.projects.length === 0 && archiveContext.notes.length === 0 && (
                    <button
                      type="button"
                      onClick={() => onNavigate(m.relatedRoute!.page, m.relatedRoute!.id)}
                      className="font-medium text-[#111214] dark:text-neutral-200 hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>{m.relatedRoute.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Origin Anchor */}
      <div className="pt-4 text-center space-y-1.5">
        <p className="font-editorial text-lg text-neutral-700 dark:text-neutral-300 italic">
          "The timeline starts here. Every milestone above was achieved with zero shortcuts."
        </p>
        <p className="text-xs text-neutral-500">
          New milestones are committed continuously as builds progress.
        </p>
      </div>
    </div>
  );
};
