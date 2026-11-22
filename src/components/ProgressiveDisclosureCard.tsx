import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { EvidenceBadge } from './EvidenceBadge';
import { EvidenceLevel } from '../types';

export interface ProgressiveDisclosureProps {
  id: string;
  level1: {
    title: string;
    summary: string;
    state: {
      label: string;
      badgeClass?: string;
      evidenceLevel?: EvidenceLevel;
    };
    primaryAction: {
      label: string;
      onClick: () => void;
      ariaLabel?: string;
    };
  };
  level2?: {
    tags?: string[];
    metadata?: { label: string; value: string }[];
    relatedWorkCount?: number;
    relatedWorkLabel?: string;
  };
  level3?: {
    methodology?: string;
    technicalDetails?: string | React.ReactNode;
    evidenceNotes?: string;
    archiveLinks?: { label: string; onClick: () => void; type?: string }[];
  };
  className?: string;
}

export const ProgressiveDisclosureCard: React.FC<ProgressiveDisclosureProps> = ({
  id,
  level1,
  level2,
  level3,
  className = '',
}) => {
  const [isDeepOpen, setIsDeepOpen] = useState(false);

  const hasLevel3 = Boolean(
    level3 && (level3.methodology || level3.technicalDetails || level3.evidenceNotes || (level3.archiveLinks && level3.archiveLinks.length > 0))
  );

  return (
    <article
      id={id}
      className={`p-6 sm:p-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-5 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 ${className}`}
    >
      <div className="space-y-3">
        {/* Quiet unboxed metadata line */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <span className="font-medium text-[#111214] dark:text-neutral-200">
            {level1.state.label}
          </span>
          {level1.state.evidenceLevel && (
            <>
              <span aria-hidden="true">·</span>
              <EvidenceBadge level={level1.state.evidenceLevel} />
            </>
          )}
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111214] dark:text-white tracking-tight break-words">
          {level1.title}
        </h3>

        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-[70ch]">
          {level1.summary}
        </p>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={level1.primaryAction.onClick}
            aria-label={level1.primaryAction.ariaLabel || level1.primaryAction.label}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <span>{level1.primaryAction.label}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {hasLevel3 && (
            <button
              type="button"
              onClick={() => setIsDeepOpen(!isDeepOpen)}
              aria-expanded={isDeepOpen}
              aria-controls={`${id}-level3-content`}
              className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/60 inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{isDeepOpen ? 'Hide Technical Details' : 'Inspect Technical Details'}</span>
              {isDeepOpen ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {level2 && (
        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 space-y-2 text-xs text-neutral-500">
          {level2.metadata && level2.metadata.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {level2.metadata.map((meta, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <span>{meta.label}:</span>
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">{meta.value}</span>
                </div>
              ))}
              {level2.relatedWorkCount !== undefined && level2.relatedWorkCount > 0 && (
                <span>
                  · {level2.relatedWorkCount} {level2.relatedWorkLabel || 'Connected Records'}
                </span>
              )}
            </div>
          )}

          {level2.tags && level2.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-neutral-500" aria-label="Tags and categories">
              {level2.tags.map((tag) => (
                <span key={tag} className="font-mono-code text-[11px]">
                  {tag.startsWith('#') ? tag : `#${tag}`}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {hasLevel3 && isDeepOpen && (
        <div
          id={`${id}-level3-content`}
          className="pt-5 border-t border-neutral-200 dark:border-neutral-800 space-y-5 divide-y divide-neutral-100 dark:divide-neutral-800/80"
        >
          {level3?.methodology && (
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#111214] dark:text-neutral-200 block">
                Methodology &amp; Protocol
              </span>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {level3.methodology}
              </p>
            </div>
          )}

          {level3?.technicalDetails && (
            <div className="pt-4 space-y-1">
              <span className="text-xs font-semibold text-[#111214] dark:text-neutral-200 block">
                Technical Detail &amp; State Architecture
              </span>
              {typeof level3.technicalDetails === 'string' ? (
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {level3.technicalDetails}
                </p>
              ) : (
                <div className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {level3.technicalDetails}
                </div>
              )}
            </div>
          )}

          {level3?.evidenceNotes && (
            <div className="pt-4 space-y-1">
              <span className="text-xs font-semibold text-neutral-500 block">
                Epistemic Basis &amp; Evidence Limits
              </span>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {level3.evidenceNotes}
              </p>
            </div>
          )}

          {level3?.archiveLinks && level3.archiveLinks.length > 0 && (
            <div className="pt-4 space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">
                Archive Relationships
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {level3.archiveLinks.map((link, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={link.onClick}
                    className="text-xs font-medium text-[#111214] dark:text-neutral-200 hover:underline underline-offset-4"
                  >
                    {link.label} →
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
};
