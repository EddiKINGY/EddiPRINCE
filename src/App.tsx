import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CommitmentType, PageRoute, PlanSlug } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { LegalModal } from './components/LegalModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouteProgressBar } from './components/LoadingSkeleton';
import { ProductView } from './views/ProductView';
import { ComingSoonView } from './views/ComingSoonView';
import { applyRouteSeo } from './utils/seo';
import { analytics } from './services';

interface NavigationState {
  page: PageRoute;
  plan?: PlanSlug;
  mode?: CommitmentType;
  ref?: string;
  reference?: string | null;
}

const VALID_PLANS: PlanSlug[] = ['starter', 'growth', 'business'];

function parsePlanParam(val: string | null): PlanSlug | undefined {
  if (!val) return undefined;
  return VALID_PLANS.includes(val as PlanSlug) ? (val as PlanSlug) : undefined;
}

function parseModeParam(val: string | null): CommitmentType | undefined {
  if (val === 'free_waitlist' || val === 'paid_reservation') return val;
  return undefined;
}

function parseLocation(): NavigationState {
  if (typeof window === 'undefined') {
    return { page: 'product' };
  }

  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  const plan = parsePlanParam(params.get('plan'));
  const mode = parseModeParam(params.get('mode'));
  const ref = params.get('ref') || undefined;
  const reference = params.get('reference') || params.get('trxref') || null;

  if (
    rawPath === '/coming-soon' ||
    rawPath === '/early-access' ||
    rawPath === '/success'
  ) {
    return { page: 'coming-soon', plan, mode, ref, reference };
  }

  return { page: 'product', plan, mode, ref, reference };
}

function buildUrl(
  page: PageRoute,
  options?: { plan?: PlanSlug; mode?: CommitmentType; ref?: string; reference?: string | null }
): string {
  const path = page === 'product' ? '/' : '/coming-soon';
  const params = new URLSearchParams();
  if (options?.plan) params.set('plan', options.plan);
  if (options?.mode) params.set('mode', options.mode);
  if (options?.ref) params.set('ref', options.ref);
  if (options?.reference) params.set('reference', options.reference);
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

export default function App() {
  const [nav, setNav] = useState<NavigationState>(() => parseLocation());
  const [isNavigating, setIsNavigating] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<{ open: boolean; tab: 'terms' | 'privacy' }>({
    open: false,
    tab: 'terms',
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem('eddiprince_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('eddiprince_theme', isDarkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDarkMode]);

  useEffect(() => {
    const seo = applyRouteSeo(nav.page);
    analytics.trackPageView(
      nav.page === 'product' ? '/' : `/${nav.page}`,
      seo.title
    );
  }, [nav.page]);

  useEffect(() => {
    const handlePopState = () => {
      setNav(parseLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (nav.ref) {
      analytics.trackCommercialEvent('referral_clicked', {
        referralCode: nav.ref,
        path: window.location.pathname,
      });
    }
  }, [nav.ref]);

  const navigate = useCallback(
    (
      page: PageRoute,
      options?: { plan?: PlanSlug; mode?: CommitmentType; ref?: string }
    ) => {
      setIsNavigating(true);
      const nextUrl = buildUrl(page, options);
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setNav({
        page,
        plan: options?.plan,
        mode: options?.mode,
        ref: options?.ref,
        reference: null,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => setIsNavigating(false), 260);
    },
    []
  );

  const openLegal = useCallback((tab: 'terms' | 'privacy') => {
    setLegalModal({ open: true, tab });
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#09090B] text-zinc-950 dark:text-zinc-50 transition-colors">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-zinc-950 focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>

        <RouteProgressBar isNavigating={isNavigating} />

        <Header
          currentPage={nav.page}
          onNavigate={navigate}
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          onOpenContact={() => setIsContactOpen(true)}
        />

        <main
          id="main-content"
          className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col"
        >
          <ErrorBoundary>
            <AnimatePresence mode="wait">
              <motion.div
                key={nav.page}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                {nav.page === 'product' && (
                  <ProductView
                    onNavigate={navigate}
                    onOpenContact={() => setIsContactOpen(true)}
                    onOpenLegal={openLegal}
                  />
                )}
                {nav.page === 'coming-soon' && (
                  <ComingSoonView
                    initialPlan={nav.plan}
                    initialMode={nav.mode}
                    initialReferralCode={nav.ref}
                    verifyReference={nav.reference}
                    isDarkMode={isDarkMode}
                    onNavigate={navigate}
                    onOpenLegal={openLegal}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </ErrorBoundary>
        </main>

        <Footer
          onNavigate={navigate}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenLegal={openLegal}
        />

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />

        <LegalModal
          isOpen={legalModal.open}
          activeTab={legalModal.tab}
          onTabChange={(tab) => setLegalModal((prev) => ({ ...prev, tab }))}
          onClose={() => setLegalModal((prev) => ({ ...prev, open: false }))}
        />
      </div>
    </MotionConfig>
  );
}
