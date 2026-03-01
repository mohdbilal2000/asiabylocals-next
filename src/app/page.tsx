import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import CityCarousel from '@/components/home/CityCarousel';
import AttractionsSection from '@/components/home/AttractionsSection';
import ExplorationFooter from '@/components/home/ExplorationFooter';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import TrustBar from '@/components/home/TrustBar';

export const metadata: Metadata = {
  title: 'AsiaByLocals - Authentic Local Tours & Cultural Experiences Across Asia',
  description: 'Discover authentic local tours and cultural experiences across Asia. Book tours with verified local guides in India, Japan, Thailand, Vietnam, Indonesia, and more.',
  alternates: {
    canonical: 'https://www.asiabylocals.com/',
  },
  openGraph: {
    title: 'AsiaByLocals - Authentic Local Tours & Cultural Experiences Across Asia',
    description: 'Discover authentic local tours and cultural experiences across Asia. Book tours with verified local guides in India, Japan, Thailand, Vietnam, Indonesia, and more.',
    url: 'https://www.asiabylocals.com/',
    type: 'website',
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />

      <main className="flex-1">
        <CityCarousel />
        <AttractionsSection />
        <ExplorationFooter />
        <TestimonialsSection />
        <TrustBar />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "AsiaByLocals",
            "url": "https://www.asiabylocals.com/",
            "description": "Discover authentic local tours and cultural experiences across Asia.",
            "publisher": {
              "@type": "Organization",
              "name": "AsiaByLocals",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.asiabylocals.com/logo.png"
              }
            },
            "mainEntity": {
              "@type": "ItemList",
              "name": "Top Destinations",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Agra Tours", "url": "https://www.asiabylocals.com/india/agra" },
                { "@type": "ListItem", "position": 2, "name": "Delhi Tours", "url": "https://www.asiabylocals.com/india/delhi" },
                { "@type": "ListItem", "position": 3, "name": "Jaipur Tours", "url": "https://www.asiabylocals.com/india/jaipur" }
              ]
            }
          })
        }}
      />
    </>
  );
}
