import React, { useState } from 'react';
import { PageRoute } from '../types';
import { LAB_EXPERIMENTS } from '../data/content';
import { getConnectedArchiveContext } from '../data/archiveGraph';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProgressiveDisclosureCard } from '../components/ProgressiveDisclosureCard';

interface LabViewProps {
  selectedExperimentId?: string;
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const LabView: React.FC<LabViewProps> = ({ selectedExperimentId, onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filters = ['ALL', 'PLANNED', 'IN PROGRESS', 'EXPLORING', 'REFUTED'];

  const filteredExperiments = activeFilter === 'ALL'
    ? LAB_EXPERIMENTS
    : LAB_EXPERIMENTS.filter((exp) => exp.status === activeFilter);

  return (
    <div className="space-y-12 py-8 sm:py-12 max-w-3xl mx-auto">
      <div className="space-y-5 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <Breadcrumb
          items={[
            { label: 'The Lab', page: 'lab' },
            ...(selectedExperimentId ? [{ label: selectedExperimentId, active: true }] : []),
          ]}
          onNavigate={onNavigate}
        />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          The Lab
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          An empirical laboratory where technical assumptions, algorithmic spikes, and product models are tested before committing to production. Incomplete and abandoned experiments are recorded with the same rigor as successes.
        </p>

        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
          <strong className="font-semibold text-[#111214] dark:text-neutral-100">Operating Principle:</strong> An experiment that quickly disproves an invalid assumption is a high-value outcome. It prevents squandering months building the wrong system.
        </p>

        <div className="pt-1 overflow-x-auto no-scrollbar">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-neutral-200/70 dark:bg-neutral-800/80">
            {filters.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setActiveFilter(st)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === st
                    ? 'bg-white text-[#111214] dark:bg-[#121418] dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white'
                }`}
              >
                {st === 'ALL' ? 'All' : st.charAt(0) + st.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {filteredExperiments.map((exp) => {
          const archiveContext = getConnectedArchiveContext('EXPERIMENT', exp.id);
          const isSelected = selectedExperimentId === exp.id;

          return (
            <ProgressiveDisclosureCard
              key={exp.id}
              id={exp.id}
              className={isSelected ? 'border-[#111214] dark:border-neutral-200' : ''}
              level1={{
                title: exp.title,
                summary: `"${exp.hypothesis}"`,
                state: {
                  label: exp.status,
                  evidenceLevel: exp.evidenceLevel,
                },
                primaryAction: {
                  label: exp.relatedProject ? 'View Project Architecture' : 'Review Methodology & Takeaways',
                  onClick: () => {
                    if (exp.relatedProject) {
                      onNavigate('builds', exp.relatedProject);
                    }
                  },
                  ariaLabel: `Action for ${exp.title}`,
                },
              }}
              level2={{
                tags: exp.tags,
                metadata: [
                  { label: 'Date', value: exp.date },
                  { label: 'Status', value: exp.status },
                  ...(exp.relatedProject ? [{ label: 'Related Project', value: exp.relatedProject }] : []),
                ],
                relatedWorkCount: archiveContext.totalCount,
                relatedWorkLabel: 'Archive connections',
              }}
              level3={{
                methodology: exp.process,
                technicalDetails: (
                  <div className="space-y-3">
                    <div>
                      <strong className="text-[#111214] dark:text-neutral-100 font-semibold block text-xs">
                        Empirical Finding
                      </strong>
                      <p className="mt-0.5">{exp.result}</p>
                    </div>
                    <div className="pt-2 border-t border-neutral-200/70 dark:border-neutral-800">
                      <strong className="text-[#111214] dark:text-neutral-100 font-semibold block text-xs">
                        Takeaway &amp; Decision Rule
                      </strong>
                      <p className="mt-0.5">{exp.lesson}</p>
                    </div>
                  </div>
                ),
                evidenceNotes: `Epistemic Status: ${exp.evidenceLevel}. Objective: ${exp.objective}. Documented objectively to prevent repeating failure modes.`,
                archiveLinks: [
                  ...archiveContext.projects.map((p) => ({
                    label: `Project: ${p.title}`,
                    onClick: () => onNavigate('builds', p.id),
                  })),
                  ...archiveContext.notes.map((n) => ({
                    label: `Note: ${n.title}`,
                    onClick: () => onNavigate('notes', n.slug),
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
