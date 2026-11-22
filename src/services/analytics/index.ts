import {
  AnalyticsConfig,
  AnalyticsEvent,
  CommercialEventParams,
  CommercialFunnelEventName,
  OutboundSocialClickEventParams,
} from './types';

function getAnalyticsConfig(): AnalyticsConfig {
  const provider = (import.meta.env.VITE_ANALYTICS_PROVIDER || 'none').toLowerCase() as AnalyticsConfig['provider'];
  const domain = import.meta.env.VITE_ANALYTICS_DOMAIN || undefined;
  const apiHost = import.meta.env.VITE_ANALYTICS_API_HOST || undefined;
  const umamiWebsiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID || undefined;

  const isEnabled = provider !== 'none' && Boolean(domain || umamiWebsiteId || apiHost);

  return {
    provider: ['none', 'plausible', 'umami', 'custom'].includes(provider) ? provider : 'none',
    domain,
    apiHost,
    umamiWebsiteId,
    enabled: isEnabled,
    honorDnt: true,
  };
}

function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'ssr_session';
  const key = 'tatashi_session_id';
  try {
    const existing = window.sessionStorage.getItem(key);
    if (existing) return existing;
    const created =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(key, created);
    return created;
  } catch {
    return `sess_${Date.now()}`;
  }
}

class AnalyticsService {
  private config: AnalyticsConfig;
  private isDntActive: boolean = false;

  constructor() {
    this.config = getAnalyticsConfig();
    this.checkDntStatus();
  }

  private checkDntStatus(): void {
    if (typeof window !== 'undefined' && typeof navigator !== 'undefined') {
      const dnt = navigator.doNotTrack || (window as unknown as { doNotTrack?: string }).doNotTrack;
      this.isDntActive = dnt === '1' || dnt === 'yes';
    }
  }

  public getSessionId(): string {
    return getOrCreateSessionId();
  }

  private sendToExternalProvider(event: AnalyticsEvent): void {
    if (!this.config.enabled) return;
    if (this.config.honorDnt && this.isDntActive) return;

    try {
      if (this.config.provider === 'plausible' && this.config.domain) {
        const host = this.config.apiHost || 'https://plausible.io';
        const url = `${host.replace(/\/$/, '')}/api/event`;
        const payload = {
          name: event.name,
          url: typeof window !== 'undefined' ? window.location.href : '',
          domain: this.config.domain,
          props: event.params,
        };

        if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
          navigator.sendBeacon(url, JSON.stringify(payload));
        } else {
          fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            keepalive: true,
          }).catch(() => {});
        }
      } else if (this.config.provider === 'umami') {
        const winUmami =
          typeof window !== 'undefined'
            ? (window as unknown as { umami?: { track: (name: string, data?: Record<string, unknown>) => void } }).umami
            : undefined;

        if (winUmami && typeof winUmami.track === 'function') {
          winUmami.track(event.name, event.params as Record<string, unknown>);
        } else if (this.config.apiHost && this.config.umamiWebsiteId) {
          const url = `${this.config.apiHost.replace(/\/$/, '')}/api/send`;
          fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'event',
              payload: {
                website: this.config.umamiWebsiteId,
                hostname: typeof window !== 'undefined' ? window.location.hostname : this.config.domain,
                url: typeof window !== 'undefined' ? window.location.pathname : '/',
                name: event.name,
                data: event.params,
              },
            }),
            keepalive: true,
          }).catch(() => {});
        }
      } else if (this.config.provider === 'custom' && this.config.apiHost) {
        fetch(this.config.apiHost, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: event.name,
            domain: this.config.domain,
            data: event.params,
            timestamp: Date.now(),
          }),
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Telemetry never disrupts UX
    }
  }

  private persistFirstPartyFunnelEvent(
    eventName: CommercialFunnelEventName,
    params: CommercialEventParams
  ): void {
    if (typeof window === 'undefined') return;
    if (this.config.honorDnt && this.isDntActive) return;

    const payload = {
      eventName,
      sessionId: getOrCreateSessionId(),
      path: params.path || window.location.pathname,
      planSlug: params.planSlug,
      referralCode: params.referralCode,
      metadata: {
        commitmentType: params.commitmentType,
        source: params.source,
      },
    };

    try {
      fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Non-blocking
    }
  }

  public trackCommercialEvent(
    eventName: CommercialFunnelEventName,
    params: CommercialEventParams = {},
    persistToD1 = true
  ): void {
    this.sendToExternalProvider({ name: eventName, params });
    if (persistToD1) {
      this.persistFirstPartyFunnelEvent(eventName, params);
    }
  }

  public trackPageView(route: string, title?: string): void {
    this.sendToExternalProvider({
      name: 'page_view',
      params: {
        route,
        title: title || (typeof document !== 'undefined' ? document.title : undefined),
      },
    });
  }

  public trackOutboundSocialClick(
    platform: OutboundSocialClickEventParams['platform'],
    targetUrl: string
  ): void {
    this.sendToExternalProvider({
      name: 'outbound_social_click',
      params: { platform, targetUrl },
    });
  }

  public trackProjectClick(projectId: string, projectTitle: string): void {
    this.sendToExternalProvider({
      name: 'project_click',
      params: { projectId, projectTitle },
    });
  }

  public trackArticleOpen(articleSlug: string, articleTitle: string): void {
    this.sendToExternalProvider({
      name: 'article_open',
      params: { articleSlug, articleTitle },
    });
  }

  public trackSearch(queryLength: number, resultsCount: number, category?: string): void {
    this.sendToExternalProvider({
      name: 'search',
      params: { queryLength, resultsCount, category },
    });
  }

  public trackContactSubmission(
    topic: string,
    success: boolean,
    deliveryChannel: 'api' | 'webhook' | 'local_fallback'
  ): void {
    this.sendToExternalProvider({
      name: 'contact_submission',
      params: { topic, success, deliveryChannel },
    });
  }

  public getStatus(): { isConfigured: boolean; provider: string; dntEnabled: boolean } {
    return {
      isConfigured: this.config.enabled,
      provider: this.config.provider,
      dntEnabled: this.isDntActive,
    };
  }
}

export const analytics = new AnalyticsService();
