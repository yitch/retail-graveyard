import { Business, Category, CATEGORY_ICONS, Source } from './types';

export function getBusinessesByYear(businesses: Business[]): Map<number, Business[]> {
  const map = new Map<number, Business[]>();
  for (const b of businesses) {
    const year = b.year_closed;
    if (!map.has(year)) map.set(year, []);
    map.get(year)!.push(b);
  }
  return new Map([...map.entries()].sort((a, b) => b[0] - a[0]));
}

export function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1a1a1a' : '#ffffff';
}

export function getLifespan(business: Business): string {
  if (business.year_opened) {
    return `${business.year_opened} → ${business.year_closed}`;
  }
  return `? → ${business.year_closed}`;
}

export function getAge(business: Business): number | null {
  if (!business.year_opened) return null;
  return business.year_closed - business.year_opened;
}

export function getBusinessAge(yearOpened: number | undefined, yearClosed: number): string {
  if (!yearOpened) return 'Unknown';
  const age = yearClosed - yearOpened;
  return `${age} year${age !== 1 ? 's' : ''}`;
}

export function getCategoryIcon(category: Category): string {
  return CATEGORY_ICONS[category] || '?';
}

export function sortSourcesByTier(sources?: Source[]): Source[] {
  if (!sources || sources.length === 0) return [];
  return [...sources].sort((a, b) => {
    if (a.is_primary_source && !b.is_primary_source) return -1;
    if (!a.is_primary_source && b.is_primary_source) return 1;
    return a.source_tier - b.source_tier;
  });
}
