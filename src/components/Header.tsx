import React, { useState } from 'react';
import { PageRoute } from '../types';
import { Search, Sun, Moon, Menu, X, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, itemId?: string) => void;
  onOpenSearch: () => void;
  onOpenContact: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  onOpenContact,
  isDarkMode,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryNavItems: { label: string; page: PageRoute }[] = [
    { label: 'Tatashi', page: 'tatashi' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'Builds', page: 'builds' },
    { label: 'Writing', page: 'notes' },
    { label: 'About', page: 'about' },
  ];

  const commercialNav: { label: string; page: PageRoute }[] = [
    { label: 'Tatashi Market', page: 'tatashi' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'Early Access', page: 'early-access' },
  ];

  const founderNav: { label: string; page: PageRoute }[] = [
    { label: 'About EddiPRINCE', page: 'about' },
    { label: 'Builds', page: 'builds' },
    { label: 'Field Notes', page: 'notes' },
    { label: 'Journey', page: 'journey' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/90 dark:border-neutral-800/90 bg-[#F9F9F8]/95 dark:bg-[#0B0C0E]/95 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Mark */}
        <button
          id="header-brand-logo"
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-left flex items-center min-h-[44px] text-[#111214] dark:text-[#F3F4F6] hover:opacity-75 transition-opacity shrink-0 whitespace-nowrap"
          aria-label="EddiPRINCE Home"
        >
          <BrandLogo variant="mark" className="h-6" />
        </button>

        {/* Zone 2: Clean Typographic Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {primaryNavItems.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'builds' && currentPage === 'build-detail') ||
              (item.page === 'notes' && (currentPage === 'note-detail' || currentPage === 'writing'));
            return (
              <button
                key={item.page}
                type="button"
                id={`nav-link-${item.page}`}
                onClick={() => handleNavClick(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#111214] dark:text-white font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white font-medium'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#111214] dark:bg-white rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Utility Controls & Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            id="header-search-trigger"
            onClick={onOpenSearch}
            aria-label="Search site (Press Cmd+K)"
            className="flex items-center justify-center min-h-[40px] min-w-[40px] text-neutral-500 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white rounded-lg hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60 transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            id="header-theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex items-center justify-center min-h-[40px] min-w-[40px] text-neutral-500 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white rounded-lg hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60 transition-colors"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            id="header-early-access-cta"
            onClick={() => handleNavClick('early-access')}
            className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-4 py-2 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 ml-1"
          >
            Early Access
          </button>

          <button
            type="button"
            id="header-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer-menu"
            className="md:hidden flex items-center justify-center min-h-[44px] min-w-[44px] text-neutral-700 dark:text-neutral-300 hover:text-[#111214] dark:hover:text-white rounded-lg hover:bg-neutral-200/50 dark:hover:bg-neutral-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-menu"
          className="md:hidden border-b border-neutral-200 dark:border-neutral-800 bg-[#F9F9F8] dark:bg-[#0B0C0E] px-4 py-5 space-y-6"
        >
          <div className="space-y-1">
            <div className="text-xs font-medium text-neutral-500 px-2 pb-1">
              Tatashi Market
            </div>
            {commercialNav.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNavClick(item.page)}
                  className={`w-full min-h-[44px] px-3 py-2 text-left rounded-lg text-sm flex items-center justify-between ${
                    isActive
                      ? 'bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium'
                      : 'text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1">
            <div className="text-xs font-medium text-neutral-500 px-2 pb-1">
              Founder &amp; Archive
            </div>
            {founderNav.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNavClick(item.page)}
                  className={`w-full min-h-[44px] px-3 py-2 text-left rounded-lg text-sm flex items-center justify-between ${
                    isActive
                      ? 'bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium'
                      : 'text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="min-h-[44px] px-3 py-2 text-sm font-medium border border-neutral-300 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="min-h-[44px] px-3 py-2 text-sm font-medium border border-neutral-300 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
