import React from 'react';
import { PageRoute } from '../types';
import { NOW_DATA } from '../data/content';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';

interface NowViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const NowView: React.FC<NowViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8 sm:py-12">
      {/* Header */}
      <div className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <Breadcrumb items={[{ label: 'Now', active: true }]} onNavigate={onNavigate} />
        <div className="text-xs text-neutral-500">
          Now — Active Priorities · Updated {NOW_DATA.lastUpdated}
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          What I'm Doing Now
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Inspired by Derek Sivers' /now convention. A public log of current focus, active building commitments, intellectual diet, and proximate milestones.
        </p>
      </div>

      {/* Building */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-neutral-500">
          Building
        </h2>
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
          {NOW_DATA.building.map((item, idx) => (
            <div key={idx} className="py-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                  {item.title}
                </h3>
                {item.linkRoute && (
                  <button
                    type="button"
                    onClick={() => onNavigate(item.linkRoute!, item.linkId)}
                    className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white inline-flex items-center gap-1 shrink-0"
                  >
                    <span>View Spec</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-neutral-500">
          Learning
        </h2>
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
          {NOW_DATA.learning.map((item, idx) => (
            <div key={idx} className="py-4 space-y-1">
              <h3 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Exploring */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-neutral-500">
          Exploring
        </h2>
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
          {NOW_DATA.exploring.map((item, idx) => (
            <div key={idx} className="py-4 space-y-1">
              <h3 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reading */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-neutral-500">
          Reading
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          {NOW_DATA.reading.map((item, idx) => (
            <div key={idx} className="p-5 bg-white dark:bg-[#121418] space-y-1.5">
              <div className="text-xs text-neutral-500">
                {item.author} · {item.status}
              </div>
              <h3 className="font-editorial text-lg font-medium text-[#111214] dark:text-neutral-100">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Thinking About */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-neutral-500">
          Thinking About
        </h2>
        <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800 text-sm text-neutral-700 dark:text-neutral-300">
          {NOW_DATA.thinkingAbout.map((item, idx) => (
            <li key={idx} className="py-3.5 leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Up Next */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-neutral-500">
          Up Next
        </h2>
        <ol className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800 text-sm text-neutral-700 dark:text-neutral-300">
          {NOW_DATA.next.map((item, idx) => (
            <li key={idx} className="py-3.5 flex items-baseline gap-3.5 leading-relaxed">
              <span className="font-mono-code text-xs text-neutral-400 tabular-nums shrink-0">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};
