'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CITIES } from '@/lib/constants';
import { getCityUrl } from '@/lib/cityUrls';

export default function CityCarousel() {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const checkScroll = () => {
      const scrollContainer = document.getElementById('cities-scroll');
      if (scrollContainer) {
        const scrollLeft = scrollContainer.scrollLeft;
        const scrollWidth = scrollContainer.scrollWidth;
        const clientWidth = scrollContainer.clientWidth;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
      }
    };

    checkScroll();
    const scrollContainer = document.getElementById('cities-scroll');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', checkScroll);
      window.addEventListener('resize', checkScroll);
      return () => {
        scrollContainer.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, []);

  return (
    <section className="max-w-[1400px] mx-auto pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 md:pb-16">
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[28px] font-black text-[#001A33] mb-6 sm:mb-8 px-4 sm:px-6 lg:px-8">
        Things to do wherever you&apos;re going
      </h2>
      <div className="relative px-4 sm:px-6 lg:px-8">
        {canScrollLeft && (
          <button
            onClick={() => {
              const scrollContainer = document.getElementById('cities-scroll');
              if (scrollContainer) {
                const cardWidth = window.innerWidth < 640 ? 170 : 200;
                const gap = window.innerWidth < 640 ? 16 : 20;
                const newPosition = Math.max(0, scrollContainer.scrollLeft - ((cardWidth + gap) * 3));
                scrollContainer.scrollTo({ left: newPosition, behavior: 'smooth' });
              }
            }}
            className="hidden lg:flex absolute left-4 top-[40%] -translate-y-1/2 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md hover:bg-white transition-all border border-gray-100 items-center justify-center"
          >
            <ChevronLeft className="text-gray-400" size={20} />
          </button>
        )}

        <div className="relative overflow-hidden">
          <div
            id="cities-scroll"
            className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-4 scroll-smooth snap-x snap-mandatory"
            onScroll={(e) => {
              const container = e.currentTarget;
              setCanScrollLeft(container.scrollLeft > 10);
              setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth - 10);
            }}
          >
            {CITIES.map((city) => {
              const url = getCityUrl(city.name, city.id);
              return (
                <Link
                  key={city.id}
                  href={url}
                  className="flex-shrink-0 w-[170px] sm:w-[200px] md:w-[200px] lg:w-[calc((100%-100px)/6)] xl:w-[calc((100%-120px)/6)] group snap-start"
                >
                  <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden mb-2 sm:mb-3 shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-gray-100">
                    <div className="relative w-full h-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={city.image}
                        alt={`${city.name} tours and cultural experiences - Book local guides in ${city.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                        <h3 className="text-white font-black text-lg sm:text-xl md:text-lg mb-1 drop-shadow-xl leading-tight">{city.name}</h3>
                        <p className="text-white/95 text-xs sm:text-sm md:text-[11px] font-semibold drop-shadow-md leading-snug">{city.localAngle}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {canScrollRight && (
          <button
            onClick={() => {
              const scrollContainer = document.getElementById('cities-scroll');
              if (scrollContainer) {
                const cardWidth = window.innerWidth < 640 ? 280 : 200;
                const gap = window.innerWidth < 640 ? 16 : 20;
                const newPosition = scrollContainer.scrollLeft + ((cardWidth + gap) * 3);
                scrollContainer.scrollTo({ left: newPosition, behavior: 'smooth' });
              }
            }}
            className="hidden lg:flex absolute right-4 top-[40%] -translate-y-1/2 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md hover:bg-white transition-all border border-gray-100 items-center justify-center"
          >
            <ChevronRight className="text-gray-400" size={20} />
          </button>
        )}
      </div>
    </section>
  );
}
