import React from 'react';
import { ArchiveEntityType, PageRoute } from '../types';
import { getConnectedArchiveContext } from '../data/archiveGraph';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface ConnectedArchiveSectionProps {
  entityType: ArchiveEntityType;
  entityId: string;
  onNavigate: (page: PageRoute, itemId?: string) => void;
  title?: string;
  subtitle?: string;
  className?: string;
}

export const ConnectedArchiveSection: React.FC<ConnectedArchiveSectionProps> = ({
  entityType,
  entityId,
  onNavigate,
  title = 'Connected in the Archive',
  subtitle = 'Cross-referenced notes, experiments, milestones, and principles linked across EddiPRINCE’s digital archive.',
  className = '',
}) => {
  const context = getConnectedArchiveContext(entityType, entityId);

  if (context.totalCount === 0) {
    return null;
  }

  return (
    <section className={`pt-10 border-t border-neutral-200 dark:border-neutral-800 space-y-6 ${className}`}>
      <div className="space-y-1.5">
        <div className="text-xs text-neutral-500">
          Digital Archive · {context.totalCount} {context.totalCount === 1 ? 'Connection' : 'Connections'}
        </div>
        <h3 className="font-display text-2xl font-semibold text-[#111214] dark:text-white tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>

      <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 border-t border-b border-neutral-200/80 dark:border-neutral-800/80">
        {context.projects.map((proj) => (
          <button
            key={proj.id}
            type="button"
            onClick={() => onNavigate('builds', proj.id)}
            className="w-full text-left py-4 group flex items-start justify-between gap-4 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40 px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="space-y-1">
              <div className="text-xs text-neutral-500">
                Build · {proj.status} · {proj.category}
              </div>
              <div className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100 group-hover:underline underline-offset-4">
                {proj.title}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                {proj.shortDescription}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#111214] dark:group-hover:text-white shrink-0 mt-1" />
          </button>
        ))}

        {context.notes.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => onNavigate('notes', note.slug)}
            className="w-full text-left py-4 group flex items-start justify-between gap-4 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40 px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="space-y-1">
              <div className="text-xs text-neutral-500">
                Field Note · {note.category} · {note.readingTime}
              </div>
              <div className="font-editorial text-lg font-medium text-[#111214] dark:text-neutral-100 group-hover:underline underline-offset-4">
                {note.title}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                {note.summary}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#111214] dark:group-hover:text-white shrink-0 mt-1" />
          </button>
        ))}

        {context.experiments.map((exp) => (
          <button
            key={exp.id}
            type="button"
            onClick={() => onNavigate('lab', exp.id)}
            className="w-full text-left py-4 group flex items-start justify-between gap-4 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40 px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="space-y-1">
              <div className="text-xs text-neutral-500">
                Lab Experiment · {exp.status} · {exp.date}
              </div>
              <div className="font-display text-base font-semibold text-[#111214] dark:text-neutral-100 group-hover:underline underline-offset-4">
                {exp.title}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-editorial italic line-clamp-1">
                "{exp.hypothesis}"
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#111214] dark:group-hover:text-white shrink-0 mt-1" />
          </button>
        ))}

        {context.milestones.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onNavigate('journey', m.id)}
            className="w-full text-left py-4 group flex items-start justify-between gap-4 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40 px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="space-y-0.5">
              <div className="text-xs text-neutral-500">
                Milestone · {m.formattedMonth}
              </div>
              <div className="font-display text-base font-semibold text-[#111214] dark:text-neutral-100 group-hover:underline underline-offset-4">
                {m.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#111214] dark:group-hover:text-white shrink-0 mt-1" />
          </button>
        ))}

        {context.ideas.map((idea) => (
          <button
            key={idea.id}
            type="button"
            onClick={() => onNavigate('about', idea.id)}
            className="w-full text-left py-4 group flex items-start justify-between gap-4 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40 px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="space-y-1">
              <div className="text-xs text-neutral-500">Principle</div>
              <div className="font-editorial text-base text-[#111214] dark:text-neutral-100 group-hover:underline underline-offset-4">
                "{idea.principle}"
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#111214] dark:group-hover:text-white shrink-0 mt-1" />
          </button>
        ))}

        {context.resources.map((res) => (
          <div key={res.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs text-neutral-500">
                Resource · {res.category} · {res.recommendationLevel}
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-base font-semibold text-[#111214] dark:text-neutral-100 hover:underline inline-flex items-center gap-1"
              >
                <span>{res.title}</span>
                <ExternalLink className="w-3 h-3 text-neutral-400" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('resources', res.id)}
              className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white shrink-0"
            >
              Reading list →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
