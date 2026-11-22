/**
 * Analytics Domain Types & Events
 * Privacy-first event definitions for commercial validation & archive navigation.
 */

export type AnalyticsProviderType = 'none' | 'plausible' | 'umami' | 'custom';

export interface AnalyticsConfig {
  provider: AnalyticsProviderType;
  domain?: string;
  apiHost?: string;
  umamiWebsiteId?: string;
  enabled: boolean;
  honorDnt: boolean;
}

export type CommercialFunnelEventName =
  | 'landing_view'
  | 'tatashi_view'
  | 'pricing_view'
  | 'plan_selected'
  | 'early_access_started'
  | 'lead_registered'
  | 'checkout_started'
  | 'reservation_paid'
  | 'referral_clicked'
  | 'referral_converted';

export interface PageViewEventParams {
  route: string;
  title?: string;
}

export interface OutboundSocialClickEventParams {
  platform: 'github' | 'x' | 'linkedin' | 'whatsapp' | 'email' | 'other';
  targetUrl: string;
}

export interface ProjectClickEventParams {
  projectId: string;
  projectTitle: string;
}

export interface ArticleOpenEventParams {
  articleSlug: string;
  articleTitle: string;
}

export interface SearchEventParams {
  queryLength: number;
  resultsCount: number;
  category?: string;
}

export interface ContactSubmissionEventParams {
  topic: string;
  success: boolean;
  deliveryChannel: 'api' | 'webhook' | 'local_fallback';
}

export interface CommercialEventParams {
  path?: string;
  planSlug?: string;
  referralCode?: string;
  commitmentType?: string;
  source?: string;
}

export type AnalyticsEvent =
  | { name: 'page_view'; params: PageViewEventParams }
  | { name: 'outbound_social_click'; params: OutboundSocialClickEventParams }
  | { name: 'project_click'; params: ProjectClickEventParams }
  | { name: 'article_open'; params: ArticleOpenEventParams }
  | { name: 'search'; params: SearchEventParams }
  | { name: 'contact_submission'; params: ContactSubmissionEventParams }
  | { name: CommercialFunnelEventName; params: CommercialEventParams };
