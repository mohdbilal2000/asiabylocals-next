'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ExploreItem {
  name: string;
  count: string;
  image: string;
}

interface ExplorationData {
  [key: string]: ExploreItem[];
}

const EXPLORATION_DATA: ExplorationData = {
  attractions: [
    { name: "Taj Mahal, India", count: "112 tours", image: "/taj-mahal-new.jpg" },
    { name: "Wat Arun, Bangkok", count: "45 tours", image: "/wat-arun-new.jpg" },
    { name: "Phuket Marine Park", count: "62 tours", image: "/phuket-marine-park-new.jpg" },
    { name: "Amber Fort, India", count: "42 tours", image: "/amber-fort-new.jpg" },
    { name: "Hawa Mahal, India", count: "28 tours", image: "/hawa-mahal-new.jpg" },
    { name: "Red Fort, India", count: "35 tours", image: "/red-fort-new.jpg" },
    { name: "Qutub Minar, India", count: "22 tours", image: "/qutub-minar-new.jpg" },
    { name: "City Palace, Jaipur", count: "18 tours", image: "/city-palace-new.jpg" },
    { name: "Agra Fort, India", count: "65 tours", image: "/agra-fort-new.jpg" },
    { name: "Humayun's Tomb, India", count: "15 tours", image: "/humayun-tomb-new.jpg" },
    { name: "Jama Masjid, Delhi", count: "12 tours", image: "/jama-masjid-new.jpg" },
    { name: "Fatehpur Sikri, Agra", count: "24 tours", image: "/fatehpur-sikri-new.jpg" }
  ],
  destinations: [
    { name: "Agra, India", count: "145 tours", image: "/agra-hero.jpg" },
    { name: "Delhi, India", count: "156 tours", image: "/delhi-home.jpg" },
    { name: "Jaipur, India", count: "89 tours", image: "/jaipur-hero.jpg" },
    { name: "Phuket, Thailand", count: "124 tours", image: "/phuket-hero.jpg" },
    { name: "Kyoto, Japan", count: "98 tours", image: "/kyoto-hero.jpg" },
    { name: "Bangkok, Thailand", count: "210 tours", image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&q=80&w=400" }
  ],
  countries: [
    { name: "India", count: "512 tours", image: "/delhi-home.jpg" },
    { name: "Japan", count: "342 tours", image: "/japan-pagoda.jpg" },
    { name: "Thailand", count: "421 tours", image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=400" },
    { name: "Vietnam", count: "289 tours", image: "/hanoi-hero.jpg" }
  ],
  categories: [
    { name: "Heritage Walks", count: "1,245 tours", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=400" },
    { name: "Street Food Safaris", count: "2,150 tours", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400" },
    { name: "Sacred Temples", count: "560 tours", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=400" },
    { name: "Historical Walks", count: "670 tours", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=400" }
  ]
};

export default function ExplorationFooter() {
  const [activeTab, setActiveTab] = useState<string>('attractions');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const timer = setTimeout(checkScroll, 100);
    window.addEventListener('resize', checkScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkScroll);
    };
  }, [activeTab]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const tabs = [
    { id: 'attractions', label: 'Top attractions in Asia' },
    { id: 'destinations', label: 'Top destinations' },
    { id: 'countries', label: 'Top countries to visit' },
    { id: 'categories', label: 'Top attraction categories' }
  ];

  const getHref = (item: ExploreItem): string => {
    if (activeTab === 'countries') {
      return `/${item.name.toLowerCase().replace(/\s+/g, '-')}`;
    } else if (activeTab === 'destinations') {
      const [city, country] = item.name.split(', ');
      if (city && country) {
        return `/${country.toLowerCase().replace(/\s+/g, '-')}/${city.toLowerCase().replace(/\s+/g, '-')}`;
      }
    } else if (activeTab === 'attractions') {
      if (item.name.includes('Taj Mahal')) return "/india/agra/taj-mahal";
      if (item.name.includes('Agra Fort')) return "/india/agra/agra-fort";
      if (item.name.includes('Fatehpur Sikri')) return "/india/agra/fatehpur-sikri";
    }
    return "#";
  };

  return (
    <section className="max-w-[1200px] mx-auto px-6 py-12 border-t border-gray-100">
      <div className="flex gap-8 border-b border-gray-100 mb-8 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-4 text-[14px] font-bold transition-all whitespace-nowrap border-b-2 outline-none ${activeTab === tab.id
              ? 'text-[#0071EB] border-[#0071EB]'
              : 'text-gray-400 border-transparent hover:text-[#001A33]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="relative group/scroll">
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md hover:bg-white transition-all border border-gray-100 items-center justify-center -ml-5"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} className="text-gray-400" />
          </button>
        )}

        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md hover:bg-white transition-all border border-gray-100 items-center justify-center -mr-5"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-8 no-scrollbar -mx-6 px-6 scroll-smooth snap-x snap-proximity"
        >
          {EXPLORATION_DATA[activeTab]?.map((item, idx) => {
            const href = getHref(item);
            return (
              <Link
                key={`${activeTab}-${idx}`}
                href={href}
                className="relative flex-shrink-0 w-72 h-64 rounded-3xl overflow-hidden transition-all duration-700 bg-black group"
              >
                <div className="absolute inset-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h6 className="text-white text-[18px] font-thin tracking-tight leading-tight group-hover:font-normal transition-all duration-500">
                    {item.name.split(',')[0]}
                  </h6>
                  <span className="text-white/60 text-[10px] font-medium tracking-[0.1em] uppercase mt-1 block group-hover:text-white transition-colors">
                    {item.count}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
