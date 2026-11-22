import React, { useEffect } from 'react';
import { PageRoute } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { analytics } from '../services';
import { ArrowRight } from 'lucide-react';

interface TatashiViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const TatashiView: React.FC<TatashiViewProps> = ({ onNavigate }) => {
  useEffect(() => {
    analytics.trackCommercialEvent('tatashi_view', { path: '/tatashi' });
  }, []);

  const capabilities = [
    {
      title: 'Inventory & Restocking',
      desc: 'Track SKUs, stock levels, supplier restock logs, and branch movement without scattered spreadsheets or lost notebook pages.',
    },
    {
      title: 'POS & Credit Ledger',
      desc: 'Record cash, transfer, and customer credit balances in one merchant ledger so receivables and daily settlements reconcile cleanly.',
    },
    {
      title: 'Marketplace & Trade Rails',
      desc: 'Publish verified merchant catalogs for discovery and coordinate cross-border order milestones with explicit verification checkpoints.',
    },
    {
      title: 'Authoritative Payment & Identity',
      desc: 'Single canonical API path connecting merchant onboarding, verification status, Paystack settlement, and PostgreSQL persistence.',
    },
  ];

  const workflows = [
    'Merchant registers store profile, products, and initial stock ledger.',
    'Orders from walk-in POS or online discovery write against the same inventory state.',
    'Customer credit balances and supplier payables stay linked to real invoices.',
    'Cross-border buyers inspect verified business identity and milestone terms before settlement.',
  ];

  return (
    <div className="space-y-16 sm:space-y-24 py-8 sm:py-12">
      <div className="space-y-6 max-w-3xl">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'Tatashi Market' },
          ]}
          onNavigate={onNavigate}
        />

        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Product Overview · Pre-Launch Commercial Validation
        </p>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#111214] dark:text-white tracking-tight leading-[1.06]">
          Tatashi Market
        </h1>

        <p className="text-lg sm:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
          Connected operations, credit ledger, and verified cross-border trade infrastructure for independent merchants.
        </p>

        <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Built by EddiPRINCE to replace fragmented WhatsApp order threads, paper credit books, and blind supplier transfers with one structured merchant workspace. Currently in pre-launch commercial validation: inspect the pricing hypotheses and reserve early access only if it solves a real problem in your trade workflow.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="min-h-[48px] px-6 py-3 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            <span>View Pricing Plans</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('early-access')}
            className="min-h-[48px] px-6 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 text-[#111214] dark:text-neutral-100 font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-colors whitespace-nowrap"
          >
            <span>Join Early Access</span>
          </button>
        </div>
      </div>

      {/* Problem & Workflow */}
      <section className="border-t border-neutral-200 dark:border-neutral-800 pt-14 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        <div className="space-y-3">
          <p className="text-sm font-medium text-neutral-500">
            The Operational Gap
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
            Why informal trade leaks margin
          </h2>
          <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed pt-1">
            Independent wholesalers and retail merchants run high-velocity trade across chat threads, paper credit tallies, and disconnected bank transfers. Stock counts drift from reality, credit repayments slip through the cracks, and buyers hesitate to pay unknown suppliers upfront.
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-medium text-neutral-500">
            How Tatashi Connects It
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
            One workspace from counter to corridor
          </h2>
          <ol className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 border-t border-neutral-200/80 dark:border-neutral-800/80 text-sm text-neutral-700 dark:text-neutral-300">
            {workflows.map((item, idx) => (
              <li key={item} className="py-3.5 flex items-baseline gap-4">
                <span className="font-mono-code text-xs text-neutral-400 tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Modules Hairline Grid */}
      <section className="border-t border-neutral-200 dark:border-neutral-800 pt-14 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-neutral-500">
            Core System Scope
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
            Built around daily merchant operations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
          {capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              className="p-6 sm:p-8 bg-white dark:bg-[#121418] space-y-2.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
                  {cap.title}
                </h3>
                <span className="font-mono-code text-xs text-neutral-400 tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-sm font-medium text-neutral-500">
            Validation Status
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
            See pricing and commit only if it fits your business
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Review Starter (₦4,900/mo), Growth (₦9,900/mo), and Business (₦19,900/mo). Join the waitlist free or reserve priority launch onboarding with a ₦2,000 credit toward your first invoice.
          </p>
        </div>
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="min-h-[48px] px-6 py-3 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            <span>Inspect Pricing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
