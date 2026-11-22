import React from 'react';
import { EvidenceLevel } from '../types';
import { getEvidenceMeta } from '../data/evidenceModel';

interface EvidenceBadgeProps {
  level: EvidenceLevel;
  className?: string;
  showTooltip?: boolean;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({
  level,
  className = '',
  showTooltip = true,
}) => {
  const meta = getEvidenceMeta(level);

  return (
    <span
      title={showTooltip ? meta.description : undefined}
      className={`text-xs font-medium text-neutral-600 dark:text-neutral-400 whitespace-nowrap ${className}`}
    >
      {meta.shortLabel}
    </span>
  );
};
