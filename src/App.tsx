import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ContactModal } from './components/ContactModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomeView } from './views/HomeView';
import { TatashiView } from './views/TatashiView';
import { PricingView } from './views/PricingView';
import { EarlyAccessView } from './views/EarlyAccessView';
import { SuccessView } from './views/SuccessView';
import { AdminView } from './views/AdminView';
import { AboutView } from './views/AboutView';
import { BuildsView } from './views/BuildsView';
import { LabView } from './views/LabView';
import { FieldNotesView } from './views/FieldNotesView';
import { JourneyView } from './views/JourneyView';
import { NowView } from './views/NowView';
import { ResourcesView } from './views/ResourcesView';
import { TrustView } from './views/TrustView';
import { PrivacyView } from './views/PrivacyView';
import { TermsView } from './views/TermsView';
import { NotFoundView } from './views/NotFoundView';
import { ContactView } from './views/ContactView';
import { getRouteSeo, applySeoMeta } from './utils/seo';
import { RouteProgressBar } from './components/LoadingSkeleton';
import { analytics, initPerformanceMonitoring } from './services';
import { PROJECTS, FIELD_NOTES } from './data/content';

interface ParsedLocation {
  page: PageRoute;
  itemId?: string;
  queryParams: Record<string, string>;
}

const VALID_PAGES: PageRoute[] = [
  'home',
  'tatashi',
  'pricing',
  'early-access',
  'success',
  'admin',
  'about',
  'builds',
  'build-detail',
  'lab',
  'lab-detail',
  'notes',
  'writing',
  'note-detail',
  'journey',
  'now',
  'resources',
  'contact',
  'privacy',
  'terms',
  'trust',
  'not-found',
];

export default function App() {
  const parseRouteFromLocation = (): ParsedLocation => {
    if (typeof window === 'undefined') return { page: 'home', queryParams: {} };

    const searchParams = new URLSearchParams(window.location.search);
    const queryParams: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      queryParams[key] = value;
    });

    const hash = window.location.hash.replace(/^#\/?/, '');
    const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const routeStr = hash || (pathname && pathname !== 'index.html' ? pathname : '');

    if (!routeStr) return { page: 'home', queryParams };

    const [routePathPart, hashQueryPart] = routeStr.split('?');
    if (hashQueryPart) {
      new URLSearchParams(hashQueryPart).forEach((value, key) => {
        if (!queryParams[key]) queryParams[key] = value;
      });
    }

    const parts = routePathPart.split('/').filter(Boolean);
    const pageKey = parts[0] as PageRoute;
    const itemId = parts[1] || undefined;

    if (VALID_PAGES.includes(pageKey)) {
      return { page: pageKey, itemId, queryParams };
    }
    return { page: 'not-found', queryParams };
  };

  const initialRoute = parseRouteFromLocation();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedItemId, setSelectedItemId] = useState<string | undefined>(initialRoute.itemId);
  const [queryParams, setQueryParams] = useState<Record<string, string>>(initialRoute.queryParams);
  const [storedReferralCode, setStoredReferralCode] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return initialRoute.queryParams.ref || window.sessionStorage.getItem('tatashi_ref_code') || '';
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // Capture referral attribution (?ref=...) and track referral_clicked once per session/code
  useEffect(() => {
    const ref = (queryParams.ref || '').trim().toUpperCase();
    if (ref) {
      setStoredReferralCode(ref);
      try {
        window.sessionStorage.setItem('tatashi_ref_code', ref);
        const trackedKey = `tatashi_ref_clicked_${ref}`;
        if (!window.sessionStorage.getItem(trackedKey)) {
          window.sessionStorage.setItem(trackedKey, '1');
          analytics.trackCommercialEvent('referral_clicked', {
            path: window.location.pathname,
            referralCode: ref,
          });
        }
      } catch {
        // Ignore storage errors
      }
    }
  }, [queryParams.ref]);

  // Sync route on browser back/forward navigation
  useEffect(() => {
    const handleLocationChange = () => {
      const route = parseRouteFromLocation();
      setCurrentPage(route.page);
      setSelectedItemId(route.itemId);
      setQueryParams(route.queryParams);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme-mode');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
      localStorage.setItem('theme-mode', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
      localStorage.setItem('theme-mode', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    initPerformanceMonitoring();

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)
      ) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const seo = getRouteSeo(currentPage, selectedItemId);
    applySeoMeta(seo);
    analytics.trackPageView(currentPage, seo.title);
  }, [currentPage, selectedItemId]);

  const handleNavigate = (
    page: PageRoute,
    itemId?: string,
    nextQueryParams: Record<string, string> = {}
  ) => {
    setIsNavigating(true);
    setCurrentPage(page);
    setSelectedItemId(itemId);
    setQueryParams(nextQueryParams);

    if (itemId) {
      if (page === 'builds' || page === 'build-detail') {
        const project = PROJECTS.find((p) => p.id === itemId || p.slug === itemId);
        analytics.trackProjectClick(itemId, project?.title || itemId);
      } else if (page === 'notes' || page === 'writing' || page === 'note-detail') {
        const note = FIELD_NOTES.find((n) => n.id === itemId || n.slug === itemId);
        analytics.trackArticleOpen(itemId, note?.title || itemId);
      }
    }

    if (typeof window !== 'undefined') {
      const basePath = page === 'home' ? '/' : `/${page}${itemId ? `/${itemId}` : ''}`;
      const qs = new URLSearchParams();
      Object.entries(nextQueryParams).forEach(([k, v]) => {
        if (v) qs.set(k, v);
      });
      const targetUrl = qs.toString() ? `${basePath}?${qs.toString()}` : basePath;
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      if (currentUrl !== targetUrl || window.location.hash) {
        window.history.pushState(null, '', targetUrl);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsNavigating(false);
    }, 300);
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F8] dark:bg-[#0B0C0E] text-[#111214] dark:text-[#F3F4F6] transition-colors duration-200 overflow-x-hidden w-full">
      <RouteProgressBar isNavigating={isNavigating} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#111214] focus:text-white dark:focus:bg-white dark:focus:text-[#0B0C0E] focus:rounded-lg focus:shadow-lg focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 min-w-0 pb-16 md:pb-12">
        <ErrorBoundary>
          {currentPage === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              onOpenContact={() => setIsContactOpen(true)}
            />
          )}

          {currentPage === 'tatashi' && <TatashiView onNavigate={handleNavigate} />}

          {currentPage === 'pricing' && <PricingView onNavigate={handleNavigate} />}

          {currentPage === 'early-access' && (
            <EarlyAccessView
              initialPlan={queryParams.plan}
              initialMode={queryParams.mode}
              initialReferralCode={queryParams.ref || storedReferralCode}
              isDarkMode={isDarkMode}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'success' && (
            <SuccessView queryParams={queryParams} onNavigate={handleNavigate} />
          )}

          {currentPage === 'admin' && <AdminView onNavigate={handleNavigate} />}

          {currentPage === 'about' && (
            <AboutView
              onNavigate={handleNavigate}
              onOpenContact={() => setIsContactOpen(true)}
            />
          )}

          {(currentPage === 'builds' || currentPage === 'build-detail') && (
            <BuildsView
              selectedProjectId={selectedItemId}
              onNavigate={handleNavigate}
            />
          )}

          {(currentPage === 'lab' || currentPage === 'lab-detail') && (
            <LabView
              selectedExperimentId={selectedItemId}
              onNavigate={handleNavigate}
            />
          )}

          {(currentPage === 'notes' || currentPage === 'writing' || currentPage === 'note-detail') && (
            <FieldNotesView
              selectedNoteSlug={selectedItemId}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'contact' && <ContactView onNavigate={handleNavigate} />}

          {currentPage === 'journey' && <JourneyView onNavigate={handleNavigate} />}

          {currentPage === 'now' && <NowView onNavigate={handleNavigate} />}

          {currentPage === 'resources' && <ResourcesView onNavigate={handleNavigate} />}

          {currentPage === 'privacy' && (
            <PrivacyView
              onNavigate={handleNavigate}
              onOpenContact={() => setIsContactOpen(true)}
            />
          )}

          {currentPage === 'terms' && (
            <TermsView
              onNavigate={handleNavigate}
              onOpenContact={() => setIsContactOpen(true)}
            />
          )}

          {currentPage === 'trust' && (
            <TrustView
              onNavigate={handleNavigate}
              onOpenContact={() => setIsContactOpen(true)}
            />
          )}

          {currentPage === 'not-found' && (
            <NotFoundView
              onNavigate={handleNavigate}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          )}
        </ErrorBoundary>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
