import React, { useEffect } from 'react';
import { PageRoute, PlanSlug } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { EARLY_ACCESS_RESERVATION_NGN, TATASHI_PLANS, formatNgn } from '../data/plans';
import { analytics } from '../services';
import { ArrowRight, Check } from 'lucide-react';

interface PricingViewProps {
  onNavigate: (page: PageRoute, itemId?: string, queryParams?: Record<string, string>) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ onNavigate }) => {
  useEffect(() => {
    analytics.trackCommercialEvent('pricing_view', { path: '/pricing' });
  }, []);

  const handleSelectPlan = (planSlug: PlanSlug, mode: 'free_waitlist' | 'paid_reservation' = 'paid_reservation') => {
    analytics.trackCommercialEvent('plan_selected', {
      path: '/pricing',
      planSlug,
      commitmentType: mode,
    });
    onNavigate('early-access', undefined, { plan: planSlug, mode });
  };

  return (
    <div className="space-y-16 sm:space-y-20 py-8 sm:py-12">
      <div className="space-y-5 max-w-3xl">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'Pricing' },
          ]}
          onNavigate={onNavigate}
        />

        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Pre-Launch Pricing Hypotheses
        </p>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight leading-[1.08]">
          Straightforward merchant pricing
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          These monthly plans are our published pre-launch pricing hypotheses for Tatashi Market. You can register for early access at no cost, or reserve priority onboarding for{' '}
          <strong className="font-semibold text-[#111214] dark:text-neutral-100 tabular-nums">
            {formatNgn(EARLY_ACCESS_RESERVATION_NGN)}
          </strong>
          , which is credited in full toward your first monthly invoice at launch.
        </p>
      </div>

      {/* Pricing Tiers */}
      <section aria-label="Subscription plans" className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {TATASHI_PLANS.map((plan) => {
          const isFeatured = plan.slug === 'growth';
          return (
            <div
              key={plan.slug}
              className={`p-6 sm:p-8 rounded-xl border flex flex-col justify-between space-y-8 bg-white dark:bg-[#121418] ${
                isFeatured
                  ? 'border-[#111214] dark:border-neutral-200'
                  : 'border-neutral-200 dark:border-neutral-800'
              }`}
            >
              <div className="space-y-5">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-semibold text-[#111214] dark:text-white">
                      {plan.name}
                    </h2>
                    {isFeatured && (
                      <span className="text-xs font-medium text-[#0F766E] dark:text-[#34D399]">
                        Most Selected Focus
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-500">
                    {plan.targetMerchant}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5 pb-5 border-b border-neutral-100 dark:border-neutral-800/80">
                  <span className="font-display text-4xl font-semibold text-[#111214] dark:text-white tabular-nums tracking-tight">
                    {formatNgn(plan.monthlyPriceNgn)}
                  </span>
                  <span className="text-sm text-neutral-500">/month</span>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {plan.summary}
                </p>

                <ul className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300 pt-1">
                  {plan.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0F766E] dark:text-[#34D399] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.slug, 'paid_reservation')}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                    isFeatured
                      ? 'bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] hover:bg-neutral-800 dark:hover:bg-neutral-200'
                      : 'border border-neutral-300 dark:border-neutral-700 text-[#111214] dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  <span>Select {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.slug, 'free_waitlist')}
                  className="w-full min-h-[36px] text-xs font-medium text-neutral-500 hover:text-[#111214] dark:hover:text-white underline underline-offset-4 transition-colors"
                >
                  Register free without payment
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Early Access Deposit & Refund Disclosure */}
      <section className="border-t border-b border-neutral-200 dark:border-neutral-800 py-10 space-y-5">
        <h2 className="font-display text-lg font-semibold text-[#111214] dark:text-neutral-100">
          Early-Access Reservation Terms ({formatNgn(EARLY_ACCESS_RESERVATION_NGN)} Deposit)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          <p>
            <strong className="font-semibold text-[#111214] dark:text-neutral-200 block mb-1">100% Invoice Credit</strong>
            Your verified {formatNgn(EARLY_ACCESS_RESERVATION_NGN)} deposit is applied in full toward your first monthly Tatashi Market subscription invoice when your workspace goes live.
          </p>
          <p>
            <strong className="font-semibold text-[#111214] dark:text-neutral-200 block mb-1">Free Option Always Available</strong>
            Payment is optional. You can select any plan and register on the free waitlist with zero card details or fees.
          </p>
          <p>
            <strong className="font-semibold text-[#111214] dark:text-neutral-200 block mb-1">Full Refund Right</strong>
            If Tatashi Market does not launch within your onboarding window or you request cancellation before activation, deposits are refundable in full per our{' '}
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="underline underline-offset-4 text-[#111214] dark:text-neutral-100"
            >
              Reservation Terms
            </button>
            .
          </p>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111214] dark:text-white tracking-tight">
          Plan limits &amp; operational comparison
        </h2>

        <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121418]">
          <table className="w-full text-left text-sm border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F9F9F8] dark:bg-[#16191E] text-xs font-semibold text-neutral-500">
                <th className="py-3.5 px-5">Dimension</th>
                {TATASHI_PLANS.map((p) => (
                  <th key={p.slug} className="py-3.5 px-5 text-[#111214] dark:text-neutral-100 tabular-nums">
                    {p.name} ({formatNgn(p.monthlyPriceNgn)}/mo)
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 text-sm">
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#111214] dark:text-neutral-200">Target Merchant</td>
                {TATASHI_PLANS.map((p) => (
                  <td key={p.slug} className="py-3.5 px-5 text-neutral-600 dark:text-neutral-400">
                    {p.targetMerchant}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#111214] dark:text-neutral-200">Catalog Capacity</td>
                {TATASHI_PLANS.map((p) => (
                  <td key={p.slug} className="py-3.5 px-5 text-neutral-600 dark:text-neutral-400 tabular-nums">
                    {p.limits.skuLimit}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#111214] dark:text-neutral-200">Team Seats</td>
                {TATASHI_PLANS.map((p) => (
                  <td key={p.slug} className="py-3.5 px-5 text-neutral-600 dark:text-neutral-400 tabular-nums">
                    {p.limits.teamSeats}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#111214] dark:text-neutral-200">Locations</td>
                {TATASHI_PLANS.map((p) => (
                  <td key={p.slug} className="py-3.5 px-5 text-neutral-600 dark:text-neutral-400 tabular-nums">
                    {p.limits.inventoryLocations}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#111214] dark:text-neutral-200">Operations Copilot</td>
                {TATASHI_PLANS.map((p) => (
                  <td key={p.slug} className="py-3.5 px-5 text-neutral-600 dark:text-neutral-400 tabular-nums">
                    {p.limits.aiCopilotQuota}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#111214] dark:text-neutral-200">Settlement &amp; Support</td>
                {TATASHI_PLANS.map((p) => (
                  <td key={p.slug} className="py-3.5 px-5 text-neutral-600 dark:text-neutral-400">
                    {p.limits.settlementSupport}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
