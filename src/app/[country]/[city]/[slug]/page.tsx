import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServerApiUrl, slugToTitle } from '@/lib/api';
import { isInfoPageSlug } from '@/lib/slugs';
import { getCityInfoContent, CITY_GUIDE_LINKS } from '@/lib/cityInfoContent';
import TourDetailPageClient from '@/components/tour/TourDetailPageClient';
import CityInfoPageClient from '@/components/city/CityInfoPageClient';

export const revalidate = 300;

interface SlugPageProps {
  params: Promise<{ country: string; city: string; slug: string }>;
}

async function fetchTourBySlug(slug: string) {
  const baseUrl = getServerApiUrl();
  try {
    const res = await fetch(
      `${baseUrl}/api/public/tours/by-slug/${encodeURIComponent(slug)}`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error('Error fetching tour by slug:', error);
    return null;
  }
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { country, city, slug } = await params;
  const cityName = slugToTitle(city);
  const countryName = slugToTitle(country);

  // For info pages, use content data for metadata
  if (isInfoPageSlug(city, slug)) {
    const infoData = getCityInfoContent(slug);
    const title = infoData?.title || slugToTitle(slug);
    const description = infoData?.description || `Explore ${slugToTitle(slug)} in ${cityName}, ${countryName}. Complete travel guide with local expert insights.`;
    const noIndex = !['Agra', 'Delhi', 'Jaipur'].includes(cityName);
    return {
      title: `${title} | AsiaByLocals Official Guide`,
      description,
      alternates: {
        canonical: `https://www.asiabylocals.com/${country}/${city}/${slug}`,
      },
      openGraph: {
        title: `${title} | AsiaByLocals Official Guide`,
        description,
        url: `https://www.asiabylocals.com/${country}/${city}/${slug}`,
        type: 'article',
        images: infoData?.heroImage ? [{ url: infoData.heroImage, alt: title }] : undefined,
        siteName: 'AsiaByLocals',
        locale: 'en_US',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | AsiaByLocals`,
        description,
        images: infoData?.heroImage ? [infoData.heroImage] : undefined,
        site: '@asiabylocals',
      },
      ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    };
  }

  // For tour pages, try to fetch the tour for metadata
  const tour = await fetchTourBySlug(slug);
  if (tour) {
    return {
      title: `${tour.title} | ${cityName} Tours - AsiaByLocals`,
      description: tour.description || tour.shortDescription || `Book ${tour.title} in ${cityName} with a verified local guide.`,
      alternates: {
        canonical: `https://www.asiabylocals.com/${country}/${city}/${slug}`,
      },
      openGraph: {
        title: `${tour.title} | AsiaByLocals`,
        description: tour.description || `Book this tour in ${cityName} with a local guide.`,
        url: `https://www.asiabylocals.com/${country}/${city}/${slug}`,
        type: 'website',
      },
    };
  }

  return {
    title: `${slugToTitle(slug)} | ${cityName} - AsiaByLocals`,
  };
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { country, city, slug } = await params;
  const countryName = slugToTitle(country);
  const cityName = slugToTitle(city);

  // Check if this is a city info page (authority content)
  if (isInfoPageSlug(city, slug)) {
    const infoData = getCityInfoContent(slug);
    if (!infoData) {
      notFound();
    }

    const cityLower = cityName.toLowerCase() as keyof typeof CITY_GUIDE_LINKS;
    const guideLinks = CITY_GUIDE_LINKS[cityLower] || [];

    const breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.asiabylocals.com" },
        { "@type": "ListItem", "position": 2, "name": countryName, "item": `https://www.asiabylocals.com/${country}` },
        { "@type": "ListItem", "position": 3, "name": cityName, "item": `https://www.asiabylocals.com/${country}/${city}` },
        { "@type": "ListItem", "position": 4, "name": infoData.title, "item": `https://www.asiabylocals.com/${country}/${city}/${slug}` }
      ]
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        {infoData.jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(infoData.jsonLd) }}
          />
        )}
        <CityInfoPageClient
          country={country}
          city={cityName}
          slug={slug}
          data={infoData}
          guideLinks={guideLinks}
        />
      </>
    );
  }

  // Fetch tour by slug
  const tour = await fetchTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.asiabylocals.com" },
      { "@type": "ListItem", "position": 2, "name": countryName, "item": `https://www.asiabylocals.com/${country}` },
      { "@type": "ListItem", "position": 3, "name": cityName, "item": `https://www.asiabylocals.com/${country}/${city}` },
      { "@type": "ListItem", "position": 4, "name": tour.title, "item": `https://www.asiabylocals.com/${country}/${city}/${slug}` }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <TourDetailPageClient
        tour={tour}
        country={countryName}
        city={cityName}
        countrySlug={country}
        citySlug={city}
      />
    </>
  );
}
