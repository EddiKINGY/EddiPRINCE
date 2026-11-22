import React from 'react';
import { PageRoute } from '../types';
import { BELIEFS } from '../data/content';
import { ArrowRight } from 'lucide-react';
import { getConnectedArchiveContext } from '../data/archiveGraph';
import { Breadcrumb } from '../components/Breadcrumb';

interface AboutViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
  onOpenContact: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenContact }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-16 py-8 sm:py-12">
      {/* Intro Header */}
      <div className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <Breadcrumb items={[{ label: 'About', active: true }]} onNavigate={onNavigate} />

        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Identity &amp; Foundations
        </p>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          About EddiPRINCE
        </h1>

        <p className="text-xl sm:text-2xl font-editorial italic text-neutral-700 dark:text-neutral-300">
          "I’m building my future from scratch."
        </p>

        <p className="text-sm text-neutral-500">
          Creator · Builder · Learner · Founder-in-progress
        </p>
      </div>

      {/* Who I Am */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-neutral-500">
          Who I Am
        </h2>
        <div className="space-y-4 text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            I am a builder, technologist, and learner at the very beginning of a long journey. I do not come to this page with a roster of exited venture companies, viral metrics, or manufactured credentials. I am someone who loves figuring out how complex things actually work—whether that is a distributed database, a cross-border trade route, or a sustainable business model.
          </p>
          <p>
            I believe that in an internet saturated with performative certainty, the most valuable position is genuine intellectual curiosity. This website is my commitment to compound knowledge openly: designing software, testing business theses, and recording each step with uncompromised honesty.
          </p>
        </div>
      </section>

      {/* What I'm Interested In */}
      <section className="space-y-4 border-t border-neutral-200 dark:border-neutral-800 pt-10">
        <h2 className="text-sm font-semibold text-neutral-500">
          What I'm Interested In
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-neutral-100">
              Cross-Border Commerce &amp; Rails
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              How goods, verified identities, and payments move across emerging markets like West and East Africa without relying on broken legacy intermediaries.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-neutral-100">
              Cognitive Leverage &amp; AI
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Using modern language models as Socratic sparring partners to compress the feedback loop between conceptual model design and practical implementation.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-neutral-100">
              Software Systems Architecture
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Distributed storage, deterministic event queues, statecharts, and local-first data resilience under flaky network environments.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-[#121418] space-y-2">
            <h3 className="font-display text-base font-semibold text-[#111214] dark:text-neutral-100">
              Product Design &amp; Human Agency
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Designing uncluttered, quiet interfaces that respect user attention and treat cognitive clarity as the ultimate luxury.
            </p>
          </div>
        </div>
      </section>

      {/* What I'm Learning */}
      <section className="space-y-4 border-t border-neutral-200 dark:border-neutral-800 pt-10">
        <h2 className="text-sm font-semibold text-neutral-500">
          What I'm Learning
        </h2>
        <div className="space-y-3 text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            Right now, my active study revolves around two complementary axes:
          </p>
          <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400 divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
            <li className="pt-3 first:pt-0">
              <strong className="text-[#111214] dark:text-neutral-200 font-semibold">System Dynamics:</strong> Transaction isolation levels, asynchronous reconciliations, and statechart modeling for multi-party escrow workflows.
            </li>
            <li className="pt-3">
              <strong className="text-[#111214] dark:text-neutral-200 font-semibold">Economic Mechanism Design:</strong> Understanding counterparty risk in informal merchant corridors and how verification tiers can bootstrap liquidity safely.
            </li>
            <li className="pt-3">
              <strong className="text-[#111214] dark:text-neutral-200 font-semibold">Editorial Rigor:</strong> Developing concise, lucid technical writing that deconstructs complex trade-offs without buzzwords.
            </li>
          </ul>
        </div>
      </section>

      {/* What I'm Building */}
      <section className="space-y-4 border-t border-neutral-200 dark:border-neutral-800 pt-10">
        <h2 className="text-sm font-semibold text-neutral-500">
          What I'm Building
        </h2>
        <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] space-y-3">
          <div className="flex items-baseline justify-between gap-2 flex-wrap">
            <span className="font-display text-xl font-semibold text-[#111214] dark:text-white">
              Tatashi Market
            </span>
            <span className="text-xs font-medium text-[#0F766E] dark:text-[#34D399]">
              Commercial Validation
            </span>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Connected operations, POS &amp; credit ledgers, inventory workflows, and verified cross-border trade infrastructure for independent merchants. Currently publishing transparent pricing hypotheses and validating merchant willingness to pay before full launch.
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('tatashi')}
              className="text-sm font-medium text-[#111214] dark:text-neutral-100 hover:underline underline-offset-4 inline-flex items-center gap-1"
            >
              <span>Explore Tatashi Market</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('builds', 'tatashi-market')}
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white hover:underline underline-offset-4 inline-flex items-center gap-1"
            >
              <span>Inspect Architecture Blueprint</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* What I Believe */}
      <section className="space-y-6 border-t border-neutral-200 dark:border-neutral-800 pt-10">
        <h2 className="text-sm font-semibold text-neutral-500">
          What I Believe
        </h2>
        <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80">
          {BELIEFS.map((b) => {
            const archiveContext = getConnectedArchiveContext('IDEA', b.id);

            return (
              <div key={b.id} id={b.id} className="py-5 first:pt-0 last:pb-0 space-y-2">
                <h3 className="font-editorial text-xl font-medium text-[#111214] dark:text-neutral-100">
                  {b.principle}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {b.explanation}
                </p>

                {archiveContext.totalCount > 0 && (
                  <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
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
                        Experiment #{exp.id.replace('exp-', '')}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Long-Term Direction */}
      <section className="space-y-4 border-t border-neutral-200 dark:border-neutral-800 pt-10">
        <h2 className="text-sm font-semibold text-neutral-500">
          Long-term Direction
        </h2>
        <div className="space-y-4 text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            My long-term ambition is to build enduring technological and economic infrastructure. I want to launch companies that solve fundamental, non-trivial friction in how people collaborate, trade, and create value across borders.
          </p>
          <p>
            I recognize that this requires years of disciplined compounding: mastering systems engineering, building operational intuition, understanding capital allocation, and demonstrating relentless reliability. I am in no hurry to pretend I have arrived. I am focused entirely on doing the work.
          </p>
        </div>

        <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('journey')}
            className="min-h-[44px] px-5 py-2.5 bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            <span>View Timeline from Zero</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="min-h-[44px] px-5 py-2.5 border border-neutral-300 dark:border-neutral-700 text-[#111214] dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg text-sm font-medium inline-flex items-center justify-center transition-colors"
          >
            Start a Conversation
          </button>
        </div>
      </section>
    </div>
  );
};
