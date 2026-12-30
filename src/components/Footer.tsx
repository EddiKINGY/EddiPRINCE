import React from 'react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenContact: () => void;
  onOpenLegal: (tab: 'terms' | 'privacy') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  onOpenLegal,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col items-center justify-center gap-3 text-center text-xs font-semibold text-zinc-400 dark:text-zinc-500 print:hidden">
      <div className="flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => onOpenLegal('terms')}
          className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
        >
          Terms
        </button>
        <button
          type="button"
          onClick={() => onOpenLegal('privacy')}
          className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
        >
          Privacy
        </button>
        <button
          type="button"
          onClick={onOpenContact}
          className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
        >
          Contact
        </button>
      </div>
      <p>© {year} EddiPRINCE · David Abbah Innocent</p>
    </footer>
  );
};
