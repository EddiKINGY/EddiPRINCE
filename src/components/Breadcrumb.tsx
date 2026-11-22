import React from 'react';
import { PageRoute } from '../types';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  page?: PageRoute;
  itemId?: string;
  active?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (page: PageRoute, itemId?: string) => void;
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onNavigate, className = '' }) => {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center text-xs text-neutral-500 dark:text-neutral-400 ${className}`}>
      <ol className="flex items-center flex-wrap gap-1.5 list-none p-0 m-0">
        <li>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-neutral-500 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
          >
            Home
          </button>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1 || item.active;
          if (item.label === 'Home' && index === 0) return null;
          return (
            <li key={index} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 text-neutral-300 dark:text-neutral-700 shrink-0" aria-hidden="true" />
              {isLast || !item.page ? (
                <span
                  className="font-medium text-[#111214] dark:text-neutral-100 truncate max-w-[200px] sm:max-w-[340px]"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate(item.page!, item.itemId)}
                  className="text-neutral-500 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
