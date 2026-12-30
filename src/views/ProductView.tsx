import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CommitmentType, PageRoute, PlanSlug } from '../types';
import { analytics } from '../services';
import { MarketGridArt } from '../components/MarketGridArt';

interface ProductViewProps {
  onNavigate: (
    page: PageRoute,
    options?: { plan?: PlanSlug; mode?: CommitmentType; ref?: string }
  ) => void;
  onOpenContact: () => void;
  onOpenLegal: (tab: 'terms' | 'privacy') => void;
}

const SPRING = { type: 'spring' as const, stiffness: 380, damping: 32 };

export const ProductView: React.FC<ProductViewProps> = ({ onNavigate }) => {
  const [aligned, setAligned] = useState(false);

  useEffect(() => {
    analytics.trackCommercialEvent('tatashi_view', { path: '/' });
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="flex-1 min-h-[74vh] flex flex-col items-center justify-center text-center py-10 sm:py-14 gap-9 sm:gap-11 px-2"
    >
      <h1 id="hero-heading" className="sr-only">
        Tatashi Market
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full"
      >
        <MarketGridArt
          aligned={aligned}
          onToggleAlign={() => setAligned((prev) => !prev)}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <motion.button
          type="button"
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING}
          onClick={() =>
            onNavigate('coming-soon', { plan: 'growth', mode: 'paid_reservation' })
          }
          className="group min-h-[62px] sm:min-h-[68px] px-12 sm:px-16 rounded-full bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-base sm:text-xl font-extrabold tracking-tight inline-flex items-center justify-center gap-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Reserve Access</span>
          <ArrowRight
            className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </motion.button>
      </motion.div>
    </section>
  );
};
