import React from 'react';
import { PageRoute } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { Search, ArrowRight } from 'lucide-react';

interface NotFoundViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
  onOpenSearch?: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate, onOpenSearch }) => {
  return (
    <main className="space-y-12 py-8 sm:py-12 max-w-3xl mx-auto" id="not-found-view">
      <Breadcrumb
        items={[
          { label: 'Home', page: 'home' },
          { label: '404', active: true },
        ]}
        onNavigate={onNavigate}
      />

      <div className="max-w-lg py-8 space-y-6">
        <div className="space-y-3">
          <div className="font-mono-code text-4xl sm:text-5xl font-semibold text-neutral-400 dark:text-neutral-600 tabular-nums">
            404
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111214] dark:text-white tracking-tight">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            The link you followed may be outdated, moved, or misspelled. Use the paths below to navigate back to the archive or Tatashi Market overview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            id="not-found-return-home"
            type="button"
            onClick={() => onNavigate('home')}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            <span>Return home</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            id="not-found-explore-builds"
            type="button"
            onClick={() => onNavigate('builds')}
            className="min-h-[44px] px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121418] text-[#111214] dark:text-neutral-200 font-medium text-sm inline-flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <span>Explore builds</span>
          </button>

          <button
            id="not-found-read-writing"
            type="button"
            onClick={() => onNavigate('notes')}
            className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
          >
            Read Field Notes
          </button>
        </div>

        {onOpenSearch && (
          <div className="pt-2">
            <button
              id="not-found-search-button"
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-[#111214] dark:text-neutral-400 dark:hover:text-white transition-colors py-1.5"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Search the archive (⌘K)</span>
            </button>
          </div>
        )}
      </div>
    </main>
  );
};
