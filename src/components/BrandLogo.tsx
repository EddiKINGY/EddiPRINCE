import React from 'react';

interface BrandLogoProps {
  /**
   * 'mark' = Only the geometric EP monogram symbol
   * 'lockup' = Full lockup: EP mark + "eddiprince.com" wordmark
   * 'stacked' = Monogram stacked above "eddiprince.com"
   * 'text' = Only "eddiprince.com" wordmark (no SVG monogram)
   */
  variant?: 'mark' | 'lockup' | 'stacked' | 'text';
  /**
   * Custom height classes for the logo mark, e.g. 'h-6 sm:h-7', 'h-8'
   */
  className?: string;
  /**
   * Color override (defaults to currentColor so it adapts to dark/light mode seamlessly)
   */
  color?: string;
  /**
   * Optional accessible label (defaults to "EddiPRINCE")
   */
  ariaLabel?: string;
}

/**
 * Official geometric monogram "EP" for EddiPRINCE.com.
 * Reconstructed with mathematical precision from official brand assets.
 */
export const EpMonogramIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'h-7 w-auto',
  color = 'currentColor',
}) => {
  return (
    <svg
      viewBox="0 0 190 120"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* 1. Letter 'E' Top Bar (Detached Chevron Parallelogram) */}
      <polygon points="10,15 90,15 67,38 33,38" />

      {/* 2. Letter 'E' Body (Vertical stem + middle bar + bottom bar with chamfers) */}
      <polygon points="10,52 88,52 65,75 33,75 33,92 65,92 88,115 10,115" />

      {/* 3. Letter 'P' (Outer boundary with chamfers & inner counter) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M103,15 L167,15 L182,30 L182,57 L167,72 L126,72 L126,115 L103,115 L103,85 L126,62 L126,38 L103,15 Z M126,38 L159,38 L159,54 L126,54 Z"
      />
    </svg>
  );
};

/**
 * Official EddiPRINCE brand logo component.
 * Renders either the standalone EP geometric mark or the full "EP eddiprince.com" lockup.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'lockup',
  className = 'h-6 sm:h-7',
  color = 'currentColor',
  ariaLabel = 'EddiPRINCE',
}) => {
  if (variant === 'mark') {
    return (
      <span className="inline-flex items-center" aria-label={ariaLabel} role="img">
        <EpMonogramIcon className={className} color={color} />
      </span>
    );
  }

  if (variant === 'text') {
    return (
      <span
        className="font-sans-body font-bold text-lg sm:text-xl tracking-tight lowercase text-neutral-900 dark:text-neutral-100 select-none inline-block transition-colors"
        aria-label={ariaLabel}
      >
        eddiprince.com
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className="inline-flex flex-col items-start gap-1.5" aria-label={ariaLabel} role="img">
        <EpMonogramIcon className={className} color={color} />
        <span className="font-sans-body font-bold text-xs tracking-tight lowercase text-neutral-900 dark:text-neutral-100">
          eddiprince.com
        </span>
      </div>
    );
  }

  // Default: Horizontal lockup matching uploaded assets (IMG_20260926_220703 & 220816)
  return (
    <span
      className="inline-flex items-center gap-2 sm:gap-2.5 text-neutral-900 dark:text-neutral-100 transition-colors"
      aria-label={ariaLabel}
      role="img"
    >
      <EpMonogramIcon className={className} color={color} />
      <span className="font-sans-body font-bold text-lg sm:text-xl tracking-tight lowercase select-none">
        eddiprince.com
      </span>
    </span>
  );
};
