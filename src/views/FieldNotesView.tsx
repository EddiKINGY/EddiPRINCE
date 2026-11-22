import React, { useState } from 'react';
import { PageRoute } from '../types';
import { FIELD_NOTES } from '../data/content';
import { ArrowLeft, Copy, Check, BookOpen } from 'lucide-react';
import { ConnectedArchiveSection } from '../components/ConnectedArchiveSection';
import { getConnectedArchiveContext } from '../data/archiveGraph';
import { Breadcrumb } from '../components/Breadcrumb';
import { StickyMobileCta } from '../components/StickyMobileCta';
import { ProgressiveDisclosureCard } from '../components/ProgressiveDisclosureCard';
import { TatashiConsolidationArtifact } from '../components/TatashiConsolidationArtifact';
import { TatashiVisualizationArtifact } from '../components/TatashiVisualizationArtifact';

interface FieldNotesViewProps {
  selectedNoteSlug?: string;
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const FieldNotesView: React.FC<FieldNotesViewProps> = ({ selectedNoteSlug, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [copied, setCopied] = useState(false);

  const categories = ['ALL', 'BUILDING', 'BUSINESS', 'TECHNOLOGY'];

  const selectedNote = selectedNoteSlug
    ? FIELD_NOTES.find((n) => n.slug === selectedNoteSlug || n.id === selectedNoteSlug)
    : null;

  const filteredNotes = activeCategory === 'ALL'
    ? FIELD_NOTES
    : FIELD_NOTES.filter((n) => n.category === activeCategory);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && selectedNote) {
      const url = `${window.location.origin}${window.location.pathname}#notes/${selectedNote.slug}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (selectedNote && (selectedNote.slug === 'tatashi-market-backend-consolidation' || selectedNote.id === 'fn-004')) {
    return <TatashiConsolidationArtifact onNavigate={onNavigate} />;
  }

  if (selectedNote && (selectedNote.slug === 'seeing-tatashi-market-as-a-system' || selectedNote.id === 'fn-005')) {
    return <TatashiVisualizationArtifact onNavigate={onNavigate} />;
  }

  if (selectedNote) {
    const currentIndex = FIELD_NOTES.findIndex((n) => n.slug === selectedNote.slug);
    const nextNote = currentIndex >= 0 && currentIndex < FIELD_NOTES.length - 1
      ? FIELD_NOTES[currentIndex + 1]
      : FIELD_NOTES[0];

    return (
      <article className="max-w-2xl mx-auto space-y-12 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'Field Notes', page: 'notes' },
              { label: selectedNote.title, active: true },
            ]}
            onNavigate={onNavigate}
          />
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="min-h-[40px] px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111214] dark:hover:text-white transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Notes</span>
          </button>
        </div>

        {/* Article Header */}
        <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span className="font-medium text-[#111214] dark:text-neutral-200">{selectedNote.category}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedNote.publicationDate}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedNote.readingTime}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#111214] dark:text-white leading-[1.12] break-words">
            {selectedNote.title}
          </h1>

          <p className="text-lg sm:text-xl font-editorial italic text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {selectedNote.subtitle}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500 border-t border-neutral-200/70 dark:border-neutral-800">
            <div>By <strong className="font-semibold text-[#111214] dark:text-neutral-100">{selectedNote.author}</strong></div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 inline-flex items-center gap-1.5 hover:text-[#111214] dark:hover:text-white transition-colors text-neutral-700 dark:text-neutral-300"
              aria-label="Copy note link"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Share Note'}</span>
            </button>
          </div>
        </header>

        {/* Table of Contents */}
        {selectedNote.tableOfContents.length > 0 && (
          <nav aria-label="Table of Contents" className="pb-6 border-b border-neutral-200/80 dark:border-neutral-800 space-y-2.5">
            <div className="text-xs font-semibold text-neutral-500">
              In this note
            </div>
            <ul className="space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
              {selectedNote.tableOfContents.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="py-1 inline-block hover:underline hover:text-[#111214] dark:hover:text-neutral-200">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Article Body */}
        <div className="prose-editorial text-neutral-800 dark:text-neutral-200">
          {selectedNote.content.map((block, idx) => {
            if (block.startsWith('### ')) {
              const text = block.replace('### ', '');
              const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <h2 key={idx} id={slug} className="scroll-mt-24">
                  {text}
                </h2>
              );
            }
            if (block.startsWith('1. ') || block.startsWith('2. ') || block.startsWith('3. ')) {
              return (
                <p key={idx} className="pl-4 text-neutral-700 dark:text-neutral-300">
                  {block}
                </p>
              );
            }
            if (block.startsWith('- ')) {
              return (
                <div key={idx} className="pl-4 py-1 text-base text-neutral-700 dark:text-neutral-300">
                  {block}
                </div>
              );
            }
            return <p key={idx}>{block}</p>;
          })}
        </div>

        {/* Tags & Archive Connections */}
        <footer className="pt-8 border-t border-neutral-200 dark:border-neutral-800 space-y-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-code text-neutral-500">
            {selectedNote.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>

          <ConnectedArchiveSection
            entityType="ARTICLE"
            entityId={selectedNote.slug}
            onNavigate={onNavigate}
            title="Connected in the Archive"
            subtitle="Builds, empirical experiments, milestones, and foundational principles cross-referenced with this note."
          />
        </footer>

        {nextNote && nextNote.slug !== selectedNote.slug && (
          <StickyMobileCta
            id="sticky-mobile-read-next"
            label="Read next field note"
            actionText={`Read Next: ${nextNote.title}`}
            hintText={`${nextNote.readingTime} · Field Notes`}
            icon={<BookOpen className="w-4 h-4" aria-hidden="true" />}
            onAction={() => {
              onNavigate('notes', nextNote.slug);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            storageKey={`note_${selectedNote.slug}`}
          />
        )}
      </article>
    );
  }

  return (
    <div className="space-y-12 py-8 sm:py-12 max-w-3xl mx-auto">
      <div className="space-y-5 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <Breadcrumb items={[{ label: 'Field Notes', active: true }]} onNavigate={onNavigate} />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          Field Notes
        </h1>

        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Essays, architectural deconstructions, and observations on building systems. Written to crystallize thoughts and compound technical understanding over decades.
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
                {cat === 'ALL' ? 'All Notes' : cat.charAt(0) + cat.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {filteredNotes.map((note) => {
          const archiveContext = getConnectedArchiveContext('ARTICLE', note.slug);
          return (
            <ProgressiveDisclosureCard
              key={note.id}
              id={`note-card-${note.slug}`}
              level1={{
                title: note.title,
                summary: note.summary,
                state: {
                  label: note.category,
                },
                primaryAction: {
                  label: 'Read Field Note',
                  onClick: () => onNavigate('notes', note.slug),
                  ariaLabel: `Read field note: ${note.title}`,
                },
              }}
              level2={{
                tags: note.tags,
                metadata: [
                  { label: 'Published', value: note.publicationDate },
                  { label: 'Length', value: note.readingTime },
                  { label: 'Author', value: note.author },
                ],
                relatedWorkCount: archiveContext.totalCount,
                relatedWorkLabel: 'Archive links',
              }}
              level3={{
                methodology: 'Observation, first-principles deduction, and production architecture retrospective.',
                technicalDetails: (
                  <div className="space-y-2">
                    <p className="font-editorial italic text-sm text-[#111214] dark:text-neutral-200">
                      "{note.subtitle}"
                    </p>
                    {note.tableOfContents.length > 0 && (
                      <div className="text-xs text-neutral-500 space-y-1 pt-1">
                        <span className="font-semibold text-neutral-600 dark:text-neutral-400 block">Essay Sections:</span>
                        <ul className="list-disc pl-4 space-y-0.5">
                          {note.tableOfContents.map((toc) => (
                            <li key={toc.id}>{toc.label}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ),
                evidenceNotes: `Epistemic Basis: Experiential synthesis. Written to document architectural patterns and operating rules without revisionist hindsight.`,
                archiveLinks: [
                  ...archiveContext.projects.map((p) => ({
                    label: `Related Project: ${p.title}`,
                    onClick: () => onNavigate('builds', p.id),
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
