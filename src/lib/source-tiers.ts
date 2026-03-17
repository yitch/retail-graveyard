export interface Publication {
  name: string;
  domain: string;
  type?: string;
  priority: number;
  search_prefix?: string;
  icon: string;
}

export interface SourceTierConfig {
  tier: number;
  label: string;
  badge_color: string;
  publications: Publication[];
}

export const SOURCE_TIERS: Record<string, SourceTierConfig> = {
  tier1_sph: {
    tier: 1,
    label: 'SPH Primary Source',
    badge_color: '#C41E3A',
    publications: [
      { name: 'The Straits Times', domain: 'straitstimes.com', type: 'broadsheet', priority: 1, search_prefix: 'site:straitstimes.com', icon: '\uD83D\uDCF0' },
      { name: 'The Business Times', domain: 'businesstimes.com.sg', type: 'financial', priority: 2, search_prefix: 'site:businesstimes.com.sg', icon: '\uD83D\uDCCA' },
      { name: 'The New Paper', domain: 'tnp.straitstimes.com', type: 'tabloid', priority: 3, search_prefix: 'site:tnp.straitstimes.com', icon: '\uD83D\uDCDC' },
      { name: 'Lianhe Zaobao', domain: 'zaobao.com.sg', type: 'chinese_daily', priority: 4, search_prefix: 'site:zaobao.com.sg', icon: '\uD83D\uDCF0' },
      { name: 'Berita Harian', domain: 'beritaharian.sg', type: 'malay_daily', priority: 5, search_prefix: 'site:beritaharian.sg', icon: '\uD83D\uDCF0' },
      { name: 'Tamil Murasu', domain: 'tamilmurasu.com.sg', type: 'tamil_daily', priority: 6, search_prefix: 'site:tamilmurasu.com.sg', icon: '\uD83D\uDCF0' },
    ],
  },
  tier2_mediacorp: {
    tier: 2,
    label: 'Verified Source',
    badge_color: '#2563EB',
    publications: [
      { name: 'CNA (Channel NewsAsia)', domain: 'channelnewsasia.com', priority: 1, icon: '\uD83D\uDCFA' },
      { name: 'TODAY', domain: 'todayonline.com', priority: 2, icon: '\uD83D\uDCF0' },
      { name: 'CNA Luxury', domain: 'cnaluxury.channelnewsasia.com', priority: 3, icon: '\uD83D\uDCFA' },
    ],
  },
  tier3_digital: {
    tier: 3,
    label: 'Digital Source',
    badge_color: '#7C3AED',
    publications: [
      { name: 'Mothership.sg', domain: 'mothership.sg', priority: 1, icon: '\uD83C\uDF10' },
      { name: 'Vulcan Post', domain: 'vulcanpost.com', priority: 2, icon: '\uD83C\uDF10' },
      { name: 'RICE Media', domain: 'ricemedia.co', priority: 3, icon: '\uD83C\uDF10' },
      { name: 'AsiaOne', domain: 'asiaone.com', priority: 4, icon: '\uD83C\uDF10' },
      { name: 'Timeout Singapore', domain: 'timeout.com/singapore', priority: 5, icon: '\uD83C\uDF10' },
      { name: 'The Smart Local', domain: 'thesmartlocal.com', priority: 6, icon: '\uD83C\uDF10' },
      { name: 'Seth Lui', domain: 'sethlui.com', priority: 7, icon: '\uD83C\uDF74' },
      { name: 'Miss Tam Chiak', domain: 'misstamchiak.com', priority: 8, icon: '\uD83C\uDF74' },
      { name: 'DanielFoodDiary', domain: 'danielfooddiary.com', priority: 9, icon: '\uD83C\uDF74' },
      { name: 'Eatbook', domain: 'eatbook.sg', priority: 10, icon: '\uD83C\uDF74' },
      { name: 'HungryGoWhere', domain: 'hungrygowhere.com', priority: 11, icon: '\uD83C\uDF74' },
    ],
  },
  tier4_official: {
    tier: 4,
    label: 'Official Record',
    badge_color: '#059669',
    publications: [
      { name: 'ACRA BizFile', domain: 'bizfile.gov.sg', priority: 1, icon: '\uD83D\uDCCB' },
      { name: 'data.gov.sg', domain: 'data.gov.sg', priority: 2, icon: '\uD83D\uDCCB' },
      { name: 'SFA (Singapore Food Agency)', domain: 'sfa.gov.sg', priority: 3, icon: '\uD83D\uDCCB' },
    ],
  },
  tier5_social: {
    tier: 5,
    label: 'Community Source',
    badge_color: '#6B7280',
    publications: [
      { name: 'Reddit r/singapore', domain: 'reddit.com/r/singapore', priority: 1, icon: '\uD83D\uDCAC' },
      { name: 'HardwareZone Forums', domain: 'hardwarezone.com.sg', priority: 2, icon: '\uD83D\uDCAC' },
      { name: 'Google Reviews', domain: 'google.com/maps', priority: 3, icon: '\u2B50' },
      { name: 'Facebook', domain: 'facebook.com', priority: 4, icon: '\uD83D\uDCAC' },
      { name: 'Instagram', domain: 'instagram.com', priority: 5, icon: '\uD83D\uDCF7' },
    ],
  },
};

export function getTierConfig(tier: number): SourceTierConfig | undefined {
  return Object.values(SOURCE_TIERS).find((t) => t.tier === tier);
}

export function getTierLabel(tier: number): string {
  const config = getTierConfig(tier);
  return config?.label ?? 'Unknown Source';
}

export function getTierBadgeColor(tier: number): string {
  const config = getTierConfig(tier);
  return config?.badge_color ?? '#6B7280';
}

export function getTierStars(tier: number): string {
  switch (tier) {
    case 1: return '\u2605\u2605\u2605';
    case 2: return '\u2605\u2605\u2606';
    case 3: return '\u2605\u2606\u2606';
    case 4: return '\u2606\u2606\u2606';
    case 5: return '';
    default: return '';
  }
}
