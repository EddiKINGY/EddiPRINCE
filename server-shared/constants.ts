import { PlanSlug } from './types';

export const CANONICAL_PLANS: Record<
  PlanSlug,
  { slug: PlanSlug; name: string; monthlyPriceNgn: number }
> = {
  starter: {
    slug: 'starter',
    name: 'Starter',
    monthlyPriceNgn: 4900,
  },
  growth: {
    slug: 'growth',
    name: 'Growth',
    monthlyPriceNgn: 9900,
  },
  business: {
    slug: 'business',
    name: 'Business',
    monthlyPriceNgn: 19900,
  },
};

export const EARLY_ACCESS_RESERVATION_NGN = 2000;
export const EARLY_ACCESS_RESERVATION_KOBO = 200000;
export const RESERVATION_CURRENCY = 'NGN';

export const ALLOWED_FUNNEL_EVENTS = new Set([
  'landing_view',
  'tatashi_view',
  'pricing_view',
  'plan_selected',
  'early_access_started',
  'lead_registered',
  'checkout_started',
  'reservation_paid',
  'referral_clicked',
  'referral_converted',
]);
