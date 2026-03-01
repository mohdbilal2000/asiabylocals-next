const CITY_MAP: Record<string, { country: string; city: string }> = {
  'agra': { country: 'india', city: 'agra' },
  'delhi': { country: 'india', city: 'delhi' },
  'jaipur': { country: 'india', city: 'jaipur' },
  'jodhpur': { country: 'india', city: 'jodhpur' },
  'bikaner': { country: 'india', city: 'bikaner' },
  'mathura': { country: 'india', city: 'mathura' },
  'varanasi': { country: 'india', city: 'varanasi' },
  'khajuraho': { country: 'india', city: 'khajuraho' },
  'gwalior': { country: 'india', city: 'gwalior' },
  'mumbai': { country: 'india', city: 'mumbai' },
  'aurangabad': { country: 'india', city: 'aurangabad' },
  'goa': { country: 'india', city: 'goa' },
  'mysore': { country: 'india', city: 'mysore' },
  'bengaluru': { country: 'india', city: 'bengaluru' },
  'udaipur': { country: 'india', city: 'udaipur' },
  'amritsar': { country: 'india', city: 'amritsar' },
  'rishikesh': { country: 'india', city: 'rishikesh' },
  'jaisalmer': { country: 'india', city: 'jaisalmer' },
  'leh-ladakh': { country: 'india', city: 'leh-ladakh' },
  'tokyo': { country: 'japan', city: 'tokyo' },
  'kyoto': { country: 'japan', city: 'kyoto' },
  'osaka': { country: 'japan', city: 'osaka' },
  'bali': { country: 'indonesia', city: 'ubud' },
  'yogyakarta': { country: 'indonesia', city: 'yogyakarta' },
  'bangkok': { country: 'thailand', city: 'bangkok' },
  'phuket': { country: 'thailand', city: 'phuket' },
  'chiang-mai': { country: 'thailand', city: 'chiang-mai' },
  'hanoi': { country: 'vietnam', city: 'hanoi' },
  'ho-chi-minh-city': { country: 'vietnam', city: 'ho-chi-minh-city' },
  'beijing': { country: 'china', city: 'beijing' },
  'shanghai': { country: 'china', city: 'shanghai' },
  'manila': { country: 'philippines', city: 'manila' },
  'cebu': { country: 'philippines', city: 'cebu' },
  'siem-reap': { country: 'cambodia', city: 'siem-reap' },
  'kathmandu': { country: 'nepal', city: 'kathmandu' },
  'yangon': { country: 'myanmar', city: 'yangon' },
  'colombo': { country: 'sri-lanka', city: 'colombo' },
  'penang': { country: 'malaysia', city: 'penang' },
  'kuala-lumpur': { country: 'malaysia', city: 'kuala-lumpur' },
  'busan': { country: 'south-korea', city: 'busan' },
  'seoul': { country: 'south-korea', city: 'seoul' },
  'dubai': { country: 'uae', city: 'dubai' },
  'singapore': { country: 'singapore', city: 'singapore' },
  'hongkong': { country: 'hong-kong', city: 'hong-kong' },
  'taipei': { country: 'taiwan', city: 'taipei' },
};

export function getCityUrl(cityName: string, cityId: string): string {
  const mapping = CITY_MAP[cityId.toLowerCase()];
  if (mapping) {
    return `/${mapping.country}/${mapping.city}`;
  }
  // Fallback: use city name as slug
  const citySlug = cityName.toLowerCase().replace(/\s+/g, '-');
  return `/india/${citySlug}`;
}
