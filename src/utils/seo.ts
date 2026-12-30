import { PageRoute } from '../types';

export interface RouteSeoData {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website';
}

const SITE_ORIGIN = 'https://eddiprince.com';

const ROUTE_SEO: Record<PageRoute, RouteSeoData> = {
  product: {
    title: 'Tatashi Market — EddiPRINCE',
    description:
      'Inventory, credit ledger, and orders for African trade desks. Built by David Abbah Innocent (EddiPRINCE).',
    canonicalUrl: `${SITE_ORIGIN}/`,
    ogType: 'website',
  },
  'coming-soon': {
    title: 'Coming Soon — Reserve Early Access · Tatashi Market',
    description:
      'Join the Tatashi Market waitlist or reserve priority onboarding with a refundable ₦2,000 deposit credited toward your first invoice.',
    canonicalUrl: `${SITE_ORIGIN}/coming-soon`,
    ogType: 'website',
  },
};

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  if (typeof document === 'undefined') return;
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyRouteSeo(page: PageRoute): RouteSeoData {
  const data = ROUTE_SEO[page] || ROUTE_SEO.product;
  if (typeof document !== 'undefined') {
    document.title = data.title;
    upsertMetaTag('name', 'description', data.description);
    upsertMetaTag('property', 'og:title', data.title);
    upsertMetaTag('property', 'og:description', data.description);
    upsertMetaTag('property', 'og:url', data.canonicalUrl);
    upsertMetaTag('property', 'og:type', data.ogType);
    upsertMetaTag('name', 'twitter:title', data.title);
    upsertMetaTag('name', 'twitter:description', data.description);
    upsertCanonical(data.canonicalUrl);
  }
  return data;
}
