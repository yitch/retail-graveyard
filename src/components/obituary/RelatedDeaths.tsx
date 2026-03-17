'use client';

import { Business, CATEGORY_ICONS } from '@/lib/types';
import { getContrastColor } from '@/lib/utils';
import Link from 'next/link';

interface RelatedDeathsProps {
  businesses: Business[];
  currentSlug: string;
}

export default function RelatedDeaths({ businesses, currentSlug }: RelatedDeathsProps) {
  const sameCategory = businesses.filter((b) => b.slug !== currentSlug);
  const currentBiz = businesses.find((b) => b.slug === currentSlug);

  // Split into same category and same year groups
  const sameCatGroup = currentBiz
    ? sameCategory.filter((b) => b.category === currentBiz.category).slice(0, 8)
    : [];
  const sameYearGroup = currentBiz
    ? sameCategory.filter((b) => b.year_closed === currentBiz.year_closed).slice(0, 8)
    : [];

  if (sameCatGroup.length === 0 && sameYearGroup.length === 0) return null;

  return (
    <div className="space-y-6">
      <h2
        className="text-lg font-bold text-[#E8E0D0] uppercase tracking-wider"
        style={{ fontFamily: '"Oswald", system-ui, sans-serif' }}
      >
        Buried in the Same Aisle
      </h2>

      {sameCatGroup.length > 0 && (
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#6B6056] mb-3">Same Category</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 shelf-scroll">
            {sameCatGroup.map((biz) => (
              <MiniPackageCard key={biz.slug} business={biz} />
            ))}
          </div>
        </div>
      )}

      {sameYearGroup.length > 0 && (
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#6B6056] mb-3">
            Closed the Same Year
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2 shelf-scroll">
            {sameYearGroup.map((biz) => (
              <MiniPackageCard key={biz.slug} business={biz} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MiniPackageCard({ business }: { business: Business }) {
  return (
    <Link href={`/obituary/${business.slug}`} className="flex-shrink-0 w-24 group">
      <div
        className="w-24 h-32 rounded overflow-hidden relative transition-transform group-hover:-translate-y-1"
        style={{
          boxShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          filter: 'saturate(0.6) brightness(0.9)',
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-1/2 flex items-center justify-center"
          style={{ backgroundColor: business.brand_primary_color }}
        >
          <span className="text-lg">{CATEGORY_ICONS[business.category]}</span>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 flex items-center justify-center p-1"
          style={{ backgroundColor: business.brand_secondary_color }}
        >
          <span
            className="text-[9px] text-center leading-tight font-bold"
            style={{ color: getContrastColor(business.brand_secondary_color) }}
          >
            {business.name}
          </span>
        </div>
      </div>
      <p className="text-[9px] text-[#6B6056] mt-1 truncate text-center">
        {CATEGORY_ICONS[business.category]} {business.year_closed}
      </p>
    </Link>
  );
}
