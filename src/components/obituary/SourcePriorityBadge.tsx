import { SourceTier } from '@/lib/types';

interface SourcePriorityBadgeProps {
  tier: SourceTier;
  is_sph?: boolean;
  is_primary?: boolean;
}

const TIER_CONFIG: Record<number, { stars: string; label: string; color: string }> = {
  1: { stars: '\u2605\u2605\u2605', label: 'SPH PRIMARY', color: '#C41E3A' },
  2: { stars: '\u2605\u2605\u2606', label: 'VERIFIED', color: '#2563EB' },
  3: { stars: '\u2605\u2606\u2606', label: 'DIGITAL', color: '#7C3AED' },
  4: { stars: '\u2606\u2606\u2606', label: 'OFFICIAL', color: '#059669' },
  5: { stars: '', label: 'COMMUNITY', color: '#6B7280' },
};

export default function SourcePriorityBadge({ tier, is_sph, is_primary }: SourcePriorityBadgeProps) {
  const config = TIER_CONFIG[tier] || TIER_CONFIG[5];

  // Override label for tier 1 SPH primary
  const label = tier === 1 && is_sph ? 'SPH PRIMARY' : config.label;

  return (
    <div className="flex items-center gap-1.5">
      {is_primary && (
        <span
          className="text-[9px] font-bold px-1.5 py-0.5 rounded"
          style={{ backgroundColor: '#C41E3A20', color: '#C41E3A' }}
        >
          PRIMARY SOURCE
        </span>
      )}
      <span
        className="text-[9px] font-medium px-1.5 py-0.5 rounded whitespace-nowrap"
        style={{ backgroundColor: config.color + '15', color: config.color }}
      >
        {config.stars && <span className="mr-0.5">{config.stars}</span>}
        {label}
      </span>
    </div>
  );
}
