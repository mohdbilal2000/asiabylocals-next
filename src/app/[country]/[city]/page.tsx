import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServerApiUrl, slugToTitle } from '@/lib/api';
import CityPageClient from '@/components/city/CityPageClient';

export const revalidate = 300;

interface CityPageProps {
  params: Promise<{ country: string; city: string }>;
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { country, city } = await params;
  const cityName = slugToTitle(city);
  const countryName = slugToTitle(country);

  return {
    title: `${cityName} Tours & Things to Do | Guided Experiences by Locals`,
    description: `Discover the best tours in ${cityName}, ${countryName} with licensed local guides. Book authentic local experiences, heritage walks, food tours & cultural adventures.`,
    alternates: {
      canonical: `https://www.asiabylocals.com/${country}/${city}`,
    },
    openGraph: {
      title: `${cityName} Tours & Things to Do | AsiaByLocals`,
      description: `Discover the best tours in ${cityName} with licensed local guides.`,
      url: `https://www.asiabylocals.com/${country}/${city}`,
      type: 'website',
    },
  };
}

async function fetchTours(country: string, city: string) {
  const baseUrl = getServerApiUrl();
  const countryName = slugToTitle(country);
  const cityName = slugToTitle(city);

  try {
    const res = await fetch(
      `${baseUrl}/api/public/tours?country=${encodeURIComponent(countryName)}&city=${encodeURIComponent(cityName)}&status=approved`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.tours || [];
  } catch (error) {
    console.error('Error fetching tours:', error);
    return [];
  }
}

export default async function CityPage({ params }: CityPageProps) {
  const { country, city } = await params;
  const countryName = slugToTitle(country);
  const cityName = slugToTitle(city);
  const tours = await fetchTours(country, city);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.asiabylocals.com" },
      { "@type": "ListItem", "position": 2, "name": countryName, "item": `https://www.asiabylocals.com/${country}` },
      { "@type": "ListItem", "position": 3, "name": cityName, "item": `https://www.asiabylocals.com/${country}/${city}` }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CityPageClient
        country={countryName}
        city={cityName}
        countrySlug={country}
        citySlug={city}
        initialTours={tours}
      />
    </>
  );
}
