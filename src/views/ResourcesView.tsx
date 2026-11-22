import React, { useState } from 'react';
import { PageRoute, ResourceItem } from '../types';
import { RESOURCES } from '../data/content';
import { ExternalLink } from 'lucide-react';
import { getConnectedArchiveContext } from '../data/archiveGraph';
import { Breadcrumb } from '../components/Breadcrumb';

interface ResourcesViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'BOOKS', 'DEVELOPMENT', 'BUSINESS', 'DESIGN'];

  const filteredResources =
    activeCategory === 'ALL'
      ? RESOURCES
      : RESOURCES.filter((r) => r.category === activeCategory);

  const getLevelTone = (level: ResourceItem['recommendationLevel']) => {
    switch (level) {
      case 'Essential / Foundation':
        return 'text-[#0F766E] dark:text-[#34D399] font-medium';
      case 'High Impact':
        return 'text-[#111214] dark:text-neutral-200 font-medium';
      default:
        return 'text-neutral-600 dark:text-neutral-400';
    }
  };

  const formatCategoryLabel = (cat: string) =>
    cat === 'ALL' ? 'All Resources' : cat.charAt(0) + cat.slice(1).toLowerCase();

  return (
    <div className="space-y-12 py-8 sm:py-12 max-w-3xl mx-auto">
      {/* Header */}
      <div className="space-y-5 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <Breadcrumb items={[{ label: 'Resources', active: true }]} onNavigate={onNavigate} />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          Resources &amp; Reading
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          The books, technical papers, and system heuristics that form my intellectual foundation. Selected for lasting signal rather than momentary novelty.
        </p>

        {/* Segmented Category Filter */}
        <div className="pt-1 overflow-x-auto no-scrollbar">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-neutral-200/70 dark:bg-neutral-800/80">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-white text-[#111214] dark:bg-[#121418] dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white'
                }`}
              >
                {formatCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resource List */}
      <div className="space-y-6">
        {filteredResources.map((res) => {
          const archiveContext = getConnectedArchiveContext('RESOURCE', res.id);

          return (
            <article
              key={res.id}
              className="p-6 sm:p-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className={getLevelTone(res.recommendationLevel)}>
                  {res.recommendationLevel}
                </span>
                <span className="text-neutral-500">
                  {formatCategoryLabel(res.category)}
                </span>
              </div>

              <div className="space-y-1.5">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-xl sm:text-2xl font-semibold text-[#111214] dark:text-white hover:underline underline-offset-4 inline-flex items-center gap-1.5"
                >
                  <span>{res.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
                </a>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {res.description}
                </p>
              </div>

              {/* Commentary note separated by hairline instead of nested card */}
              <div className="pt-3 border-t border-neutral-200/70 dark:border-neutral-800/70 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-1">
                <span className="text-xs font-semibold text-neutral-500 block">
                  Personal Annotation
                </span>
                <p>{res.notes}</p>
              </div>

              {/* Clean inline metadata & archive links */}
              <div className="pt-3 border-t border-neutral-200/70 dark:border-neutral-800/70 space-y-2 text-xs text-neutral-500">
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {res.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>

                {archiveContext.totalCount > 0 && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>Referenced in:</span>
                    {archiveContext.projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onNavigate('builds', p.id)}
                        className="text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white underline underline-offset-4"
                      >
                        {p.title}
                      </button>
                    ))}
                    {archiveContext.notes.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => onNavigate('notes', n.slug)}
                        className="text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white underline underline-offset-4"
                      >
                        {n.title}
                      </button>
                    ))}
                    {archiveContext.experiments.map((exp) => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => onNavigate('lab', exp.id)}
                        className="text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white underline underline-offset-4"
                      >
                        {exp.title}
                      </button>
                    ))}
                    {archiveContext.ideas.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => onNavigate('about', b.id)}
                        className="text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white underline underline-offset-4 truncate max-w-[240px]"
                      >
                        {b.principle}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
