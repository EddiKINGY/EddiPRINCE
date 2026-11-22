import { PlanConfig, PlanSlug } from '../types';

export const EARLY_ACCESS_RESERVATION_NGN = 2000;

export const TATASHI_PLANS: PlanConfig[] = [
  {
    slug: 'starter',
    name: 'Starter',
    monthlyPriceNgn: 4900,
    summary: 'For solo traders moving inventory, orders, and credit ledgers off WhatsApp and paper notebooks.',
    targetMerchant: 'Solo shop owners & emerging micro-traders',
    included: [
      'Structured product catalog & storefront link',
      'POS & customer credit ledger tracking',
      'Real-time stock alerts & restock history',
      'Order verification & milestone tracking',
    ],
    limits: {
      skuLimit: 'Up to 150 active SKUs',
      teamSeats: '1 operator seat',
      inventoryLocations: '1 shop / stockroom',
      aiCopilotQuota: '50 receipt / catalog assists per month',
      settlementSupport: 'Standard bank & transfer confirmation',
    },
  },
  {
    slug: 'growth',
    name: 'Growth',
    monthlyPriceNgn: 9900,
    summary: 'For active merchant teams managing multiple stock points, wholesale inquiries, and regular restocking.',
    targetMerchant: 'Growing retail & wholesale merchant desks',
    included: [
      'Everything in Starter with expanded catalog capacity',
      'Staff permissions & multi-location inventory sync',
      'Cross-border supplier verification & trade records',
      'Priority onboarding & automated invoice reconciliation',
    ],
    limits: {
      skuLimit: 'Up to 1,500 active SKUs',
      teamSeats: 'Up to 5 team seats',
      inventoryLocations: 'Up to 3 locations',
      aiCopilotQuota: '300 receipt / operations assists per month',
      settlementSupport: 'Escrow-ready milestone records & Paystack sync',
    },
  },
  {
    slug: 'business',
    name: 'Business',
    monthlyPriceNgn: 19900,
    summary: 'For high-volume trade desks and distributors coordinating cross-border corridors and multi-branch ledgers.',
    targetMerchant: 'Trade hubs, importers & multi-branch distributors',
    included: [
      'Unlimited product catalog & branch inventory routing',
      'Full audit trail across POS, credit, and supplier orders',
      'Dedicated founder onboarding & corridor workflow setup',
      'Exportable accounting & ledger reconciliation feeds',
    ],
    limits: {
      skuLimit: 'Unlimited SKUs',
      teamSeats: 'Up to 20 team seats',
      inventoryLocations: 'Unlimited branches',
      aiCopilotQuota: '1,500+ operations assists per month',
      settlementSupport: 'Multi-corridor verification & direct support',
    },
  },
];

export function getPlanBySlug(slug: string | null | undefined): PlanConfig {
  return TATASHI_PLANS.find((p) => p.slug === slug) || TATASHI_PLANS[1];
}

export function formatNgn(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const PLAN_MAP: Record<PlanSlug, PlanConfig> = {
  starter: TATASHI_PLANS[0],
  growth: TATASHI_PLANS[1],
  business: TATASHI_PLANS[2],
};
