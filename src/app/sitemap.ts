import type { MetadataRoute } from 'next';
import { ASIAN_CITIES_DATABASE } from '@/lib/citiesDatabase';
import { COUNTRIES } from '@/lib/locations';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.asiabylocals.com';

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/about-us`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/support`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/safety-guidelines`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/supplier`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ];

  // City pages from database
  const cityPages: MetadataRoute.Sitemap = ASIAN_CITIES_DATABASE.map(city => {
    const countrySlug = city.country.toLowerCase().replace(/\s+/g, '-');
    const citySlug = city.name.toLowerCase().replace(/\s+/g, '-');
    return {
      url: `${baseUrl}/${countrySlug}/${citySlug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    };
  });

  // Country pages
  const countryPages: MetadataRoute.Sitemap = COUNTRIES.map(c => ({
    url: `${baseUrl}/${c.name.toLowerCase().replace(/\s+/g, '-')}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...countryPages, ...cityPages];
}
