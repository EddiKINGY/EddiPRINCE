import React, { useEffect } from 'react';
import { PageRoute } from '../types';
import { FIELD_NOTES } from '../data/content';
import { EARLY_ACCESS_RESERVATION_NGN, TATASHI_PLANS, formatNgn } from '../data/plans';
import { analytics } from '../services';
import { ArrowRight } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: PageRoute, itemId?: string, queryParams?: Record<string, string>) => void;
  onOpenContact?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenContact }) => {
  const featuredNotes = FIELD_NOTES.slice(0, 3);

  useEffect(() => {
    analytics.trackCommercialEvent('landing_view', { path: '/' });
  }, []);

  return (
    <div className="space-y-20 sm:space-y-28 py-8 sm:py-14">
      {/* Hero */}
      <section id="identity" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
            EddiPRINCE · Commercial Pre-Launch
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#111214] dark:text-white tracking-tight leading-[1.08]">
            Tatashi Market: structured operations and verified trade for independent merchants.
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            Built by David Abbah Innocent (EddiPRINCE) to replace scattered WhatsApp order chats, paper credit notebooks, and unverified transfers with unified inventory, POS credit ledgers, and cross-border trade workflows.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              id="hero-action-early-access"
              onClick={() => onNavigate('early-access')}
              className="min-h-[48px] px-6 py-3 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Reserve Early Access</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              id="hero-action-explore-tatashi"
              onClick={() => onNavigate('tatashi')}
              className="min-h-[48px] px-6 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 text-[#111214] dark:text-neutral-100 font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Tatashi Market</span>
            </button>
          </div>
        </div>

        {/* Commercial Summary Sheet */}
        <div className="lg:col-span-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418] p-6 sm:p-7">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-200/80 dark:border-neutral-800">
            <span className="text-sm font-semibold text-[#111214] dark:text-neutral-100">
              Early-access overview
            </span>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white underline underline-offset-4"
            >
              Compare plans
            </button>
          </div>

          <dl className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 text-sm">
            <div className="py-4 space-y-1">
              <dt className="font-medium text-[#111214] dark:text-neutral-100">
                Three monthly plans
              </dt>
              <dd className="text-neutral-600 dark:text-neutral-400 leading-relaxed tabular-nums">
                Starter ({formatNgn(4900)}), Growth ({formatNgn(9900)}), and Business ({formatNgn(19900)}).
              </dd>
            </div>

            <div className="py-4 space-y-1">
              <dt className="font-medium text-[#111214] dark:text-neutral-100">
                Optional {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} reservation
              </dt>
              <dd className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Priority onboarding deposit credited in full toward your first subscription invoice.
              </dd>
            </div>

            <div className="py-4 space-y-1">
              <dt className="font-medium text-[#111214] dark:text-neutral-100">
                Free waitlist option
              </dt>
              <dd className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Register interest without payment or card details.
              </dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
            <span>Paystack verified checkout</span>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="font-medium text-[#111214] dark:text-neutral-200 hover:underline underline-offset-4"
            >
              Founder profile →
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="border-t border-neutral-200 dark:border-neutral-800 pt-14 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-medium text-neutral-500">
              Commercial Plans
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
              Pre-launch pricing hypotheses
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Compare full plan limits</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TATASHI_PLANS.map((plan) => {
            const isFeatured = plan.slug === 'growth';
            return (
              <div
                key={plan.slug}
                className={`p-6 sm:p-7 rounded-xl border bg-white dark:bg-[#121418] flex flex-col justify-between space-y-6 ${
                  isFeatured
                    ? 'border-[#111214] dark:border-neutral-200'
                    : 'border-neutral-200 dark:border-neutral-800'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111214] dark:text-neutral-100">
                      {plan.name}
                    </span>
                    {isFeatured && (
                      <span className="text-xs font-medium text-[#0F766E] dark:text-[#34D399]">
                        Primary Focus
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl sm:text-4xl font-semibold text-[#111214] dark:text-white tabular-nums tracking-tight">
                      {formatNgn(plan.monthlyPriceNgn)}
                    </span>
                    <span className="text-sm text-neutral-500">/month</span>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {plan.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 space-y-3">
                  <div className="text-xs text-neutral-500">
                    {plan.limits.skuLimit} · {plan.limits.teamSeats}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      analytics.trackCommercialEvent('plan_selected', {
                        path: '/',
                        planSlug: plan.slug,
                      });
                      onNavigate('early-access', undefined, { plan: plan.slug });
                    }}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors ${
                      isFeatured
                        ? 'bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] hover:bg-neutral-800 dark:hover:bg-neutral-200'
                        : 'border border-neutral-300 dark:border-neutral-700 text-[#111214] dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Founder Writing & Direct Contact */}
      <section className="border-t border-neutral-200 dark:border-neutral-800 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-neutral-500">
                Engineering &amp; Founder Notes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
                Building notes from day zero
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>All notes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
            {featuredNotes.map((note) => (
              <button
                key={note.id}
                type="button"
                onClick={() => onNavigate('notes', note.slug)}
                className="w-full text-left py-5 group flex items-start justify-between gap-4 hover:bg-neutral-100/50 dark:hover:bg-neutral-900/40 px-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="text-xs text-neutral-500">
                    {note.publicationDate} · {note.readingTime}
                  </div>
                  <div className="font-editorial text-xl font-medium text-[#111214] dark:text-neutral-100 group-hover:underline underline-offset-4">
                    {note.title}
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {note.summary}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#111214] dark:group-hover:text-white shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] p-6 sm:p-8 space-y-5 self-start">
          <div className="space-y-2">
            <p className="text-sm font-medium text-neutral-500">
              Direct Founder Channel
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#111214] dark:text-white tracking-tight">
              Questions about Tatashi Market or early access?
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Reach out directly for merchant onboarding questions, trade workflow feedback, or architecture inquiries.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            {onOpenContact && (
              <button
                type="button"
                onClick={onOpenContact}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
              >
                Send a Message
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[44px] px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-sm font-medium text-[#111214] dark:text-neutral-200 inline-flex items-center justify-center hover:bg-white dark:hover:bg-neutral-800 transition-colors whitespace-nowrap"
            >
              Contact Details
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
