import { Business, Category, PrimaryCause, YearlyStats } from './types';
import { seedBusinesses } from '../data/seed';

const businesses: Business[] = seedBusinesses;

export interface BusinessFilters {
  yearRange?: [number, number];
  categories?: Category[];
  search?: string;
  cause?: PrimaryCause;
}

export async function getBusinesses(filters?: BusinessFilters): Promise<Business[]> {
  let result = [...businesses];

  if (filters?.yearRange) {
    const [start, end] = filters.yearRange;
    result = result.filter((b) => b.year_closed >= start && b.year_closed <= end);
  }

  if (filters?.categories && filters.categories.length > 0) {
    result = result.filter((b) => filters.categories!.includes(b.category));
  }

  if (filters?.cause) {
    result = result.filter((b) => b.primary_cause === filters.cause);
  }

  if (filters?.search) {
    const query = filters.search.toLowerCase();
    result = result.filter(
      (b) =>
        b.name.toLowerCase().includes(query) ||
        b.category.toLowerCase().includes(query) ||
        b.death_summary.toLowerCase().includes(query) ||
        b.notable_locations?.some((l) => l.toLowerCase().includes(query))
    );
  }

  return result;
}

export async function getBusinessBySlug(slug: string): Promise<Business | undefined> {
  return businesses.find((b) => b.slug === slug);
}

export async function getBusinessesByYear(year: number): Promise<Business[]> {
  return businesses.filter((b) => b.year_closed === year);
}

export async function getRelatedBusinesses(
  business: Business,
  limit = 8
): Promise<{ sameCategory: Business[]; sameYear: Business[] }> {
  const sameCategory = businesses
    .filter((b) => b.category === business.category && b.slug !== business.slug)
    .slice(0, limit);

  const sameYear = businesses
    .filter((b) => b.year_closed === business.year_closed && b.slug !== business.slug)
    .slice(0, limit);

  return { sameCategory, sameYear };
}

export async function getStats(): Promise<{
  totalClosures: number;
  worstYear: { year: number; count: number };
  topCategory: { category: Category; count: number };
  topCause: { cause: PrimaryCause; count: number };
  yearlyStats: YearlyStats[];
}> {
  const totalClosures = businesses.length;

  // Count by year
  const yearCounts = new Map<number, number>();
  businesses.forEach((b) => {
    yearCounts.set(b.year_closed, (yearCounts.get(b.year_closed) || 0) + 1);
  });
  const worstYearEntry = [...yearCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const worstYear = { year: worstYearEntry[0], count: worstYearEntry[1] };

  // Count by category
  const catCounts = new Map<Category, number>();
  businesses.forEach((b) => {
    catCounts.set(b.category, (catCounts.get(b.category) || 0) + 1);
  });
  const topCatEntry = [...catCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topCategory = { category: topCatEntry[0], count: topCatEntry[1] };

  // Count by cause
  const causeCounts = new Map<PrimaryCause, number>();
  businesses.forEach((b) => {
    causeCounts.set(b.primary_cause, (causeCounts.get(b.primary_cause) || 0) + 1);
  });
  const topCauseEntry = [...causeCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topCause = { cause: topCauseEntry[0], count: topCauseEntry[1] };

  // Yearly stats
  const years = [...new Set(businesses.map((b) => b.year_closed))].sort();
  const yearlyStats: YearlyStats[] = years.map((year) => {
    const yearBusinesses = businesses.filter((b) => b.year_closed === year);
    const byCat: Record<string, number> = {};
    const byCause: Record<string, number> = {};
    yearBusinesses.forEach((b) => {
      byCat[b.category] = (byCat[b.category] || 0) + 1;
      byCause[b.primary_cause] = (byCause[b.primary_cause] || 0) + 1;
    });
    return {
      year,
      total_closures: yearBusinesses.length,
      by_category: byCat as Record<Category, number>,
      by_cause: byCause as Record<PrimaryCause, number>,
      notable_closures: yearBusinesses
        .filter((b) => b.package_size === 'family' || b.package_size === 'large')
        .map((b) => b.name),
    };
  });

  return { totalClosures, worstYear, topCategory, topCause, yearlyStats };
}

export async function getAllYears(): Promise<number[]> {
  return [...new Set(businesses.map((b) => b.year_closed))].sort((a, b) => b - a);
}

export async function getAllCategories(): Promise<Category[]> {
  return [...new Set(businesses.map((b) => b.category))].sort();
}

export async function searchBusinesses(query: string): Promise<Business[]> {
  return getBusinesses({ search: query });
}
