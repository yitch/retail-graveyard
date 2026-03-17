export type Category =
  | 'cafe'
  | 'restaurant'
  | 'fast_food'
  | 'bakery'
  | 'bar'
  | 'food_court'
  | 'grocery'
  | 'ghost_kitchen';

export type PrimaryCause =
  | 'covid'
  | 'high_rent'
  | 'competition'
  | 'mismanagement'
  | 'changing_tastes'
  | 'supply_chain'
  | 'scandal'
  | 'pivot'
  | 'regulatory'
  | 'overexpansion'
  | 'funding'
  | 'unknown';

export type PackageSize = 'small' | 'medium' | 'large' | 'family';
export type DataConfidence = 'high' | 'medium' | 'low';
export type SourceTier = 1 | 2 | 3 | 4 | 5;
export type TimelineEventType = 'birth' | 'growth' | 'peak' | 'decline' | 'death' | 'other';

export interface TimelineEvent {
  year: number;
  month?: number;
  event: string;
  type: TimelineEventType;
}

export interface BusinessLocation {
  name: string;
  address?: string;
  lat: number;
  lng: number;
  opened?: number;
  closed?: number;
}

export interface Source {
  publication_name: string;
  source_tier: SourceTier;
  is_sph: boolean;
  is_primary_source: boolean;
  title: string;
  author?: string;
  published_date?: string;
  url: string;
  archive_url?: string;
  excerpt?: string;
}

export interface Obituary {
  headline: string;
  subheadline?: string;
  narrative: string;
  narrative_short: string;
  timeline_events: TimelineEvent[];
  locations?: BusinessLocation[];
}

export interface Business {
  id: string;
  name: string;
  slug: string;
  category: Category;
  subcategory?: string;
  year_opened?: number;
  year_closed: number;
  month_closed?: number;
  peak_outlets?: number;
  last_known_outlets?: number;
  notable_locations?: string[];
  hq_area?: string;
  primary_cause: PrimaryCause;
  cause_detail?: string;
  death_summary: string;
  brand_primary_color: string;
  brand_secondary_color: string;
  brand_text_color: string;
  logo_url?: string;
  package_size: PackageSize;
  data_confidence: DataConfidence;
  obituary?: Obituary;
  sources?: Source[];
}

export const CATEGORY_LABELS: Record<Category, string> = {
  cafe: 'Cafes & Coffee Chains',
  restaurant: 'Restaurants & Dining',
  fast_food: 'Fast Food & QSR',
  bakery: 'Bakeries & Desserts',
  bar: 'Bars & Nightlife',
  food_court: 'Food Courts & Hawker Concepts',
  grocery: 'Grocery & Specialty Retail',
  ghost_kitchen: 'Ghost Kitchens & Cloud Concepts',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  cafe: '☕',
  restaurant: '🍽️',
  fast_food: '🍔',
  bakery: '🧁',
  bar: '🍸',
  food_court: '🏬',
  grocery: '🛒',
  ghost_kitchen: '👻',
};

export const CAUSE_LABELS: Record<PrimaryCause, string> = {
  covid: 'COVID-19',
  high_rent: 'High Rent',
  competition: 'Competition',
  mismanagement: 'Mismanagement',
  changing_tastes: 'Changing Tastes',
  supply_chain: 'Supply Chain',
  scandal: 'Scandal',
  pivot: 'Business Pivot',
  regulatory: 'Regulatory',
  overexpansion: 'Overexpansion',
  funding: 'Funding Issues',
  unknown: 'Unknown',
};

export interface YearlyStats {
  year: number;
  total_closures: number;
  by_category: Record<string, number>;
  by_cause: Record<string, number>;
  notable_closures: string[];
}

export const PACKAGE_DIMENSIONS: Record<PackageSize, { width: number; height: number }> = {
  small: { width: 120, height: 200 },
  medium: { width: 160, height: 240 },
  large: { width: 200, height: 280 },
  family: { width: 250, height: 320 },
};
