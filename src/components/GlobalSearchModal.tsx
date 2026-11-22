import React, { useState, useEffect, useRef } from 'react';
import { performGlobalSearch } from '../data/content';
import { SearchResult, PageRoute } from '../types';
import { Search, X, ArrowRight, CornerDownLeft, BookOpen, Layers, Terminal, Compass, Bookmark, FileText } from 'lucide-react';
import { analytics } from '../services';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      setQuery('');
      setResults(performGlobalSearch(''));
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const res = performGlobalSearch(query);
    setResults(res);
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
      } else if (e.key === 'Enter' && results.length > 0) {
        e.preventDefault();
        const item = results[selectedIndex];
        if (item) {
          handleSelect(item);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  const handleSelect = (item: SearchResult) => {
    analytics.trackSearch(query.trim().length, results.length, item.type);
    onNavigate(item.targetPage, item.targetId);
    onClose();
  };

  if (!isOpen) return null;

  const getTypeIcon = (type: SearchResult['type']) => {
    const cls = 'w-4 h-4 text-neutral-500 dark:text-neutral-400';
    switch (type) {
      case 'Build':
        return <Layers className={cls} aria-hidden="true" />;
      case 'Field Note':
        return <BookOpen className={cls} aria-hidden="true" />;
      case 'Lab':
        return <Terminal className={cls} aria-hidden="true" />;
      case 'Journey':
        return <Compass className={cls} aria-hidden="true" />;
      case 'Resource':
        return <Bookmark className={cls} aria-hidden="true" />;
      default:
        return <FileText className={cls} aria-hidden="true" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-24 px-3 sm:px-4 pb-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Archive"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#121418] border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[78vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-3 bg-[#F9F9F8] dark:bg-[#0E1014]">
          <Search className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Notes, Builds, Lab, Journey..."
            className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[#111214] dark:text-neutral-100 placeholder-neutral-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="min-h-[36px] px-2 text-xs font-medium text-neutral-500 hover:text-[#111214] dark:hover:text-white"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-neutral-400 hover:text-[#111214] dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
          {results.length > 0 ? (
            results.map((result, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={result.id}
                  type="button"
                  onClick={() => handleSelect(result)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#F2F2EF] dark:bg-neutral-800/60 text-[#111214] dark:text-white'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/30'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 shrink-0">
                      {getTypeIcon(result.type)}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-sm font-medium text-[#111214] dark:text-neutral-100 truncate">
                        {result.title}
                      </div>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-1">
                        {result.snippet}
                      </p>
                      <div className="text-xs text-neutral-500">
                        {result.type} <span aria-hidden="true">·</span> {result.meta}
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-1" aria-hidden="true" />
                </button>
              );
            })
          ) : (
            <div className="py-12 px-4 text-center text-sm text-neutral-500">
              {query ? (
                <>No matches found for &ldquo;{query}&rdquo;. Try keywords like &ldquo;Tatashi&rdquo;, &ldquo;Pricing&rdquo;, or &ldquo;Escrow&rdquo;.</>
              ) : (
                <>Type to search across Tatashi Market, pricing, builds, and notes.</>
              )}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-[#F9F9F8] dark:bg-[#0E1014] border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
          <div className="sm:hidden">
            {results.length} results
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="font-mono-code px-1.5 py-0.5 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded text-[10px]">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="font-mono-code px-1.5 py-0.5 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded text-[10px]">
                <CornerDownLeft className="w-2.5 h-2.5 inline" />
              </kbd>
              Open
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="font-mono-code px-1.5 py-0.5 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded text-[10px]">
                ESC
              </kbd>
              Close
            </span>
          </div>
          <span className="hidden sm:inline tabular-nums">
            {results.length} indexed
          </span>
        </div>
      </div>
    </div>
  );
};
