'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin } from 'lucide-react';
import { ASIAN_CITIES_DATABASE } from '@/lib/citiesDatabase';

const heroImagesBase = [
  { url: '/kyoto-hero.jpg', city: 'Kyoto' },
  { url: '/tokyo-hero.jpg', city: 'Tokyo' },
  { url: '/agra-hero.jpg', city: 'Agra' },
  { url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=2000', city: 'Bangkok' },
  { url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=2000', city: 'Bali' },
  { url: '/dubai-hero.jpg', city: 'Dubai' },
  { url: '/yu-kato-hero.jpg', city: 'Asia' },
  { url: '/tianshu-liu-hero.jpg', city: 'Asia' },
  { url: '/rafa-prada-hero.jpg', city: 'Asia' },
  { url: '/soroush-zargarbashi-hero.jpg', city: 'Asia' }
];

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function HeroSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = useMemo(() => shuffleArray(heroImagesBase), []);

  const focusCities = useMemo(() => {
    return ASIAN_CITIES_DATABASE.map(city => ({
      name: city.name,
      country: city.country,
      slug: city.name.toLowerCase().replace(/\s+/g, '-')
    }));
  }, []);

  const filteredSuggestions = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    return focusCities
      .filter(city => city.name.toLowerCase().includes(query))
      .sort((a, b) => {
        const aStarts = a.name.toLowerCase().startsWith(query);
        const bStarts = b.name.toLowerCase().startsWith(query);
        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;
        return a.name.localeCompare(b.name);
      });
  }, [searchQuery, focusCities]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleSearch = (cityName?: string) => {
    const query = cityName || searchQuery.trim();
    if (!query) return;

    if (query.toLowerCase().includes('taj mahal')) {
      router.push('/india/agra/taj-mahal');
      return;
    }

    const matchedCity = focusCities.find(city =>
      city.name.toLowerCase() === query.toLowerCase()
    );

    if (matchedCity) {
      const countrySlug = matchedCity.country.toLowerCase().replace(/\s+/g, '-');
      router.push(`/${countrySlug}/${matchedCity.slug}`);
    } else {
      const fuzzyMatch = focusCities.find(city =>
        city.name.toLowerCase().includes(query.toLowerCase())
      );
      if (fuzzyMatch) {
        const countrySlug = fuzzyMatch.country.toLowerCase().replace(/\s+/g, '-');
        router.push(`/${countrySlug}/${fuzzyMatch.slug}`);
      }
    }
    setShowSuggestions(false);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {heroImages.map((hero, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={index}
          src={hero.url}
          alt={`${hero.city} - Authentic local tours and cultural experiences in ${hero.city}, Asia`}
          className={`absolute inset-0 w-full h-full object-cover object-center brightness-[0.7] transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100 z-0' : 'opacity-0 z-0'}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="absolute inset-0 hero-overlay z-10"></div>

      <div className="relative z-10 w-full max-w-[800px] px-1 md:px-6 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-6 sm:mb-8 md:mb-10 tracking-tight leading-tight">
          Discover Authentic Local Tours & Cultural Experiences Across Asia
        </h1>

        <div className="bg-white p-1 md:p-2 rounded-full shadow-2xl flex flex-row flex-nowrap items-stretch gap-1 md:gap-2 relative w-full max-w-[600px] mx-auto">
          <div className="flex-1 flex items-center gap-1 md:gap-4 px-2 md:px-6 py-2 md:py-3 min-w-0 relative">
            <Search size={16} className="text-gray-400 shrink-0 md:w-5 md:h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(e.target.value.length > 0);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch();
              }}
              onFocus={() => setShowSuggestions(searchQuery.length > 0)}
              placeholder="Search cities or tours..."
              className="flex-1 outline-none border-none ring-0 focus:ring-0 focus:border-none bg-transparent text-[#001A33] font-bold text-sm sm:text-base md:text-lg placeholder:text-gray-400 placeholder:font-medium min-w-0"
            />

            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                {filteredSuggestions.slice(0, 10).map((city) => (
                  <button
                    key={city.slug}
                    onClick={() => handleSearch(city.name)}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 min-h-[44px]"
                  >
                    <MapPin size={18} className="text-[#10B981] flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="font-black text-[#001A33] text-sm sm:text-base truncate">{city.name}</div>
                      <div className="text-xs sm:text-sm text-gray-500 font-semibold truncate">{city.country}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => handleSearch()}
            className="bg-[#10B981] hover:bg-[#059669] text-white font-black px-4 sm:px-6 md:px-8 lg:px-12 py-2.5 sm:py-3 md:py-4 rounded-full text-sm sm:text-base md:text-lg transition-all shadow-lg active:scale-95 shrink-0 whitespace-nowrap min-h-[44px] flex items-center justify-center"
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
