'use client';

import { Business, CATEGORY_ICONS, CATEGORY_LABELS } from '@/lib/types';
import { getContrastColor } from '@/lib/utils';
import ExpiryStamp from './ExpiryStamp';

interface PackageProps {
  business: Business;
  onClick: () => void;
}

const SIZE_CLASSES: Record<string, string> = {
  small: 'w-[120px] h-[200px]',
  medium: 'w-[160px] h-[240px]',
  large: 'w-[200px] h-[280px]',
  family: 'w-[250px] h-[320px]',
};

function getTextScale(size: string) {
  switch (size) {
    case 'small':
      return { icon: 'text-lg', name: 'text-[10px]', label: 'text-[8px]', detail: 'text-[7px]', summary: 'text-[7px]', lifespan: 'text-[9px]' };
    case 'medium':
      return { icon: 'text-2xl', name: 'text-xs', label: 'text-[9px]', detail: 'text-[8px]', summary: 'text-[8px]', lifespan: 'text-[10px]' };
    case 'large':
      return { icon: 'text-3xl', name: 'text-sm', label: 'text-[10px]', detail: 'text-[9px]', summary: 'text-[9px]', lifespan: 'text-[11px]' };
    case 'family':
      return { icon: 'text-4xl', name: 'text-base', label: 'text-[11px]', detail: 'text-[10px]', summary: 'text-[10px]', lifespan: 'text-xs' };
    default:
      return { icon: 'text-2xl', name: 'text-xs', label: 'text-[9px]', detail: 'text-[8px]', summary: 'text-[8px]', lifespan: 'text-[10px]' };
  }
}

export default function Package({ business, onClick }: PackageProps) {
  const textColor = business.brand_text_color || getContrastColor(business.brand_primary_color);
  const ts = getTextScale(business.package_size);

  return (
    <button
      onClick={onClick}
      className={`
        ${SIZE_CLASSES[business.package_size]}
        relative flex-shrink-0 rounded-lg cursor-pointer
        transition-all duration-300 ease-out
        hover:-translate-y-1.5 hover:z-10
        focus:outline-none focus:ring-2 focus:ring-[#C41E3A] focus:ring-offset-2 focus:ring-offset-[#E8E0D0]
        overflow-hidden
      `}
      style={{
        backgroundColor: business.brand_primary_color,
        color: textColor,
        filter: 'saturate(0.7) brightness(0.95)',
        boxShadow: '2px 3px 6px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.1)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.filter = 'saturate(1) brightness(1)';
        e.currentTarget.style.boxShadow = '4px 6px 16px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.filter = 'saturate(0.7) brightness(0.95)';
        e.currentTarget.style.boxShadow = '2px 3px 6px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.1)';
      }}
      aria-label={`${business.name}, ${CATEGORY_LABELS[business.category]}, closed in ${business.year_closed}`}
    >
      {/* Top section */}
      <div className="flex flex-col items-center justify-center p-2" style={{ height: '42%' }}>
        <span className={`${ts.icon} mb-1`} aria-hidden="true">
          {CATEGORY_ICONS[business.category]}
        </span>
        <span
          className={`${ts.name} font-black text-center leading-tight uppercase tracking-tight`}
          style={{ fontFamily: '"Arial Narrow", "Helvetica Neue", sans-serif' }}
        >
          {business.name}
        </span>
        <span className={`${ts.label} opacity-60 uppercase tracking-wider mt-0.5`}>
          {CATEGORY_LABELS[business.category]}
        </span>
      </div>

      {/* Divider */}
      <div className="mx-2 border-t border-current opacity-20" />

      {/* Bottom section */}
      <div className="flex flex-col justify-between p-2" style={{ height: '54%' }}>
        <div className="space-y-0.5">
          {business.peak_outlets && (
            <p className={`${ts.detail} opacity-60`}>
              {business.peak_outlets} outlet{business.peak_outlets > 1 ? 's' : ''} at peak
            </p>
          )}
          <p className={`${ts.lifespan} font-bold`}>
            {business.year_opened ? `${business.year_opened}` : '?'} &rarr; {business.year_closed}
          </p>
        </div>

        <p
          className={`${ts.summary} italic leading-tight opacity-80 line-clamp-2`}
          title={business.death_summary}
        >
          &ldquo;{business.death_summary}&rdquo;
        </p>

        {business.notable_locations && business.notable_locations.length > 0 && (
          <p className={`${ts.detail} opacity-50 truncate`}>
            &#9642; {business.notable_locations[0]}
          </p>
        )}
      </div>

      {/* Expired stamp */}
      <ExpiryStamp className="bottom-8 right-1" />
    </button>
  );
}
