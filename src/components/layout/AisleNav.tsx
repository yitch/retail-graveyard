'use client';

import { Category, CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/types';

interface AisleNavProps {
  selectedCategories: Category[];
  onToggleCategory: (category: Category) => void;
}

const ALL_CATEGORIES: Category[] = [
  'cafe', 'restaurant', 'fast_food', 'bakery',
  'bar', 'food_court', 'grocery', 'ghost_kitchen',
];

export default function AisleNav({ selectedCategories, onToggleCategory }: AisleNavProps) {
  return (
    <nav className="flex flex-wrap gap-2 justify-center" role="navigation" aria-label="Category filter">
      {ALL_CATEGORIES.map((cat) => {
        const isSelected = selectedCategories.length === 0 || selectedCategories.includes(cat);
        return (
          <button
            key={cat}
            onClick={() => onToggleCategory(cat)}
            className={`
              px-3 py-1.5 rounded-full text-xs font-medium transition-all
              border
              ${isSelected
                ? 'bg-[#2a2520] border-[#5a4a3a] text-[#E8E0D0]'
                : 'bg-transparent border-[#3a3530] text-[#6B6056] opacity-50 hover:opacity-75'
              }
            `}
            aria-pressed={isSelected}
          >
            <span className="mr-1">{CATEGORY_ICONS[cat]}</span>
            {CATEGORY_LABELS[cat]}
          </button>
        );
      })}
    </nav>
  );
}
