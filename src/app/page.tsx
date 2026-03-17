'use client';

import { useState, useEffect } from 'react';
import { Business, Category } from '@/lib/types';
import { getBusinesses, getStats } from '@/lib/data';
import PlanogramGrid from '@/components/planogram/PlanogramGrid';
import PackageModal from '@/components/planogram/PackageModal';
import CategoryFilter from '@/components/filters/CategoryFilter';
import YearSlider from '@/components/filters/YearSlider';
import SearchBar from '@/components/filters/SearchBar';

const MIN_YEAR = 2015;
const MAX_YEAR = 2025;

export default function HomePage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [yearRange, setYearRange] = useState<[number, number]>([MIN_YEAR, MAX_YEAR]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState<{
    totalClosures: number;
    worstYear: { year: number; count: number };
    topCategory: { category: Category; count: number };
    topCause: { cause: string; count: number };
  } | null>(null);

  useEffect(() => {
    getBusinesses().then(setBusinesses);
    getStats().then(setStats);
  }, []);

  // Listen for modal open events from related business clicks
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as Business;
      setSelectedBusiness(detail);
    };
    window.addEventListener('open-package-modal', handler);
    return () => window.removeEventListener('open-package-modal', handler);
  }, []);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-6">
      {/* Filter bar */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <YearSlider
              min={MIN_YEAR}
              max={MAX_YEAR}
              value={yearRange}
              onChange={setYearRange}
            />
          </div>
          <CategoryFilter
            value={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
        />
      </div>

      {/* Planogram grid */}
      <PlanogramGrid
        businesses={businesses}
        onBusinessClick={setSelectedBusiness}
        yearRange={yearRange}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
      />

      {/* Stats bar */}
      {stats && (
        <div className="mt-8 pt-6 border-t border-[#2a2520]">
          <div className="flex flex-wrap justify-center gap-6 text-center">
            <StatItem label="Total Closures" value={stats.totalClosures.toString()} />
            <StatItem label="Worst Year" value={`${stats.worstYear.year} (${stats.worstYear.count})`} />
            <StatItem label="Most Affected" value={stats.topCategory.category.replace('_', ' ')} />
            <StatItem label="Top Cause" value={stats.topCause.cause.replace('_', ' ')} />
          </div>
        </div>
      )}

      {/* Package modal */}
      <PackageModal
        business={selectedBusiness}
        onClose={() => setSelectedBusiness(null)}
        allBusinesses={businesses}
      />
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p
        className="text-lg md:text-xl font-bold text-[#E8E0D0] capitalize"
        style={{ fontFamily: '"Oswald", system-ui, sans-serif' }}
      >
        {value}
      </p>
      <p className="text-[10px] uppercase tracking-wider text-[#6B6056]">{label}</p>
    </div>
  );
}
