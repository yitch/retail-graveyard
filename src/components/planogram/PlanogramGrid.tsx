'use client';

import { useMemo } from 'react';
import { Business } from '@/lib/types';
import Shelf from './Shelf';

interface PlanogramGridProps {
  businesses: Business[];
  onBusinessClick: (business: Business) => void;
  yearRange: [number, number];
  selectedCategory: string | null;
  searchQuery: string;
}

export default function PlanogramGrid({
  businesses,
  onBusinessClick,
  yearRange,
  selectedCategory,
  searchQuery,
}: PlanogramGridProps) {
  const filteredByYear = useMemo(() => {
    let filtered = businesses.filter(
      (b) => b.year_closed >= yearRange[0] && b.year_closed <= yearRange[1]
    );

    if (selectedCategory) {
      filtered = filtered.filter((b) => b.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.death_summary.toLowerCase().includes(q) ||
          (b.notable_locations && b.notable_locations.some((loc) => loc.toLowerCase().includes(q)))
      );
    }

    return filtered;
  }, [businesses, yearRange, selectedCategory, searchQuery]);

  const groupedByYear = useMemo(() => {
    const map = new Map<number, Business[]>();
    for (const b of filteredByYear) {
      if (!map.has(b.year_closed)) map.set(b.year_closed, []);
      map.get(b.year_closed)!.push(b);
    }
    // Sort descending (most recent first)
    return new Map([...map.entries()].sort((a, b) => b[0] - a[0]));
  }, [filteredByYear]);

  const years = Array.from(groupedByYear.keys());

  if (years.length === 0) {
    return (
      <div
        className="planogram-pegboard rounded-xl p-8"
        style={{
          backgroundColor: '#E8E0D0',
          backgroundImage: 'radial-gradient(circle, #C8C0B0 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div className="flex flex-col items-center justify-center py-24 text-[#6B6056]">
          <p className="text-lg italic">&ldquo;Nothing left. Just like this aisle.&rdquo;</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="planogram-pegboard rounded-xl p-4 space-y-6"
      style={{
        backgroundColor: '#E8E0D0',
        backgroundImage: 'radial-gradient(circle, #C8C0B0 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {years.map((year) => {
        const bizForYear = groupedByYear.get(year) || [];
        return (
          <Shelf
            key={year}
            year={year}
            businesses={bizForYear}
            onBusinessClick={onBusinessClick}
          />
        );
      })}
    </div>
  );
}
