import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { CommitmentType, PageRoute, PlanSlug } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (
    page: PageRoute,
    options?: { plan?: PlanSlug; mode?: CommitmentType; ref?: string }
  ) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenContact: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'product', label: 'Product' },
  { id: 'coming-soon', label: 'Coming Soon' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  isDarkMode,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const handleNavClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#09090B]/85 backdrop-blur-md print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('product')}
          className="text-sm sm:text-base font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          eddiprince.com
        </button>

        <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-zinc-950 dark:text-zinc-50'
                    : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-zinc-950 dark:bg-zinc-50"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-9 w-9 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="sm:hidden h-9 w-9 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-900 dark:text-zinc-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="sm:hidden overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B]"
          >
            <div className="px-4 py-4 flex flex-col items-center gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(item.id)}
                    className={`py-1.5 text-sm font-bold cursor-pointer ${
                      isActive
                        ? 'text-zinc-950 dark:text-zinc-50 underline underline-offset-4 decoration-2'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
