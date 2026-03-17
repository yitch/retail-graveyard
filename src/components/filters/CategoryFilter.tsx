'use client';

import { Category, CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/types';

const ALL_CATEGORIES: Category[] = [
  'cafe', 'restaurant', 'fast_food', 'bakery',
  'bar', 'food_court', 'grocery', 'ghost_kitchen',
];

interface CategoryFilterProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <select
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value || null)}
      className="px-3 py-2 rounded-lg text-sm bg-[#F5F0E0] border border-[#C4B998] text-[#4a3f30] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C41E3A] focus:ring-offset-1"
    >
      <option value="">All Categories</option>
      {ALL_CATEGORIES.map((cat) => (
        <option key={cat} value={cat}>
          {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
        </option>
      ))}
    </select>
  );
}
