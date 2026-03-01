'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  MapPin, Star, Clock, Users, Search, Heart, ChevronDown, ChevronUp,
  Calendar, ArrowLeft, Info, ChevronRight
} from 'lucide-react';
import { useWishlist } from '@/providers/WishlistContext';
import { CITY_LOCATIONS } from '@/lib/constants';

interface CityPageClientProps {
  country: string;
  city: string;
  countrySlug: string;
  citySlug: string;
  initialTours: any[];
}

function calculateRating(tourId: number | string): number {
  const id = typeof tourId === 'string' ? parseInt(tourId, 10) : tourId;
  const hash = ((id * 2654435761) >>> 0) % 100;
  return 4.0 + (hash / 100);
}

function getTourPrice(tour: any): number {
  let displayPrice = 0;

  if (tour.groupPricingTiers) {
    try {
      const tiers = typeof tour.groupPricingTiers === 'string'
        ? JSON.parse(tour.groupPricingTiers)
        : tour.groupPricingTiers;
      if (Array.isArray(tiers) && tiers.length > 0 && tiers[0]?.price) {
        displayPrice = parseFloat(tiers[0].price) || 0;
      }
    } catch { /* ignore */ }
  }

  if (displayPrice === 0 && tour.options && Array.isArray(tour.options)) {
    for (const opt of tour.options) {
      if (opt.groupPricingTiers) {
        try {
          const tiers = typeof opt.groupPricingTiers === 'string'
            ? JSON.parse(opt.groupPricingTiers)
            : opt.groupPricingTiers;
          if (Array.isArray(tiers) && tiers.length > 0 && tiers[0]?.price) {
            const price = parseFloat(tiers[0].price) || 0;
            if (price > 0) {
              displayPrice = displayPrice === 0 ? price : Math.min(displayPrice, price);
            }
          }
        } catch { /* ignore */ }
      }
    }
  }

  if (displayPrice === 0) {
    displayPrice = tour.pricePerPerson || 0;
  }

  return displayPrice;
}

function parseDuration(duration: string | undefined): string {
  if (!duration) return '';
  const match = duration.match(/(\d+)/);
  if (match) {
    const hours = parseInt(match[1]);
    if (hours >= 24) return `${Math.round(hours / 24)} day${Math.round(hours / 24) > 1 ? 's' : ''}`;
    return `${hours} hour${hours > 1 ? 's' : ''}`;
  }
  return duration;
}

export default function CityPageClient({
  country,
  city,
  countrySlug,
  citySlug,
  initialTours,
}: CityPageClientProps) {
  const router = useRouter();
  const { addToWishlist, isInWishlist } = useWishlist();
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const topAttractions = CITY_LOCATIONS[city] || [];

  const filteredTours = useMemo(() => {
    return initialTours.filter(tour => {
      const matchesCategory = filterCategory === 'all' || tour.category === filterCategory;
      const matchesSearch = searchQuery === '' ||
        tour.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.shortDescription?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.category?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [initialTours, filterCategory, searchQuery]);

  const sortedTours = useMemo(() => {
    const sorted = [...filteredTours];
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => (a.pricePerPerson || 0) - (b.pricePerPerson || 0));
        break;
      case 'price-high':
        sorted.sort((a, b) => (b.pricePerPerson || 0) - (a.pricePerPerson || 0));
        break;
      case 'rating':
        sorted.sort((a, b) => calculateRating(b.id) - calculateRating(a.id));
        break;
      default:
        sorted.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    }
    return sorted;
  }, [filteredTours, sortBy]);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    initialTours.forEach(t => { if (t.category) cats.add(t.category); });
    return Array.from(cats);
  }, [initialTours]);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="max-w-[1200px] mx-auto px-6 pt-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500 font-medium">
          <Link href="/" className="hover:text-[#10B981]">Home</Link>
          <ChevronRight size={14} />
          <Link href={`/${countrySlug}`} className="hover:text-[#10B981]">{country}</Link>
          <ChevronRight size={14} />
          <span className="text-[#001A33] font-semibold">{city}</span>
        </nav>
      </div>

      {/* Page Header */}
      <div className="max-w-[1200px] mx-auto px-6 pt-6 pb-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#001A33] font-semibold hover:text-[#10B981] transition-colors mb-4"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <h1 className="text-3xl md:text-4xl font-black text-[#001A33] mb-2">
          Guided Tours &amp; Things to Do in {city}
        </h1>
        <p className="text-gray-500 font-medium">
          {sortedTours.length} {sortedTours.length === 1 ? 'tour' : 'tours'} available
        </p>
      </div>

      {/* Filters Bar */}
      <div className="max-w-[1200px] mx-auto px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tours..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981] bg-white"
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          {categories.length > 0 && (
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981] bg-white"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Tour Cards Grid */}
      <div className="max-w-[1200px] mx-auto px-6 pb-12">
        {sortedTours.length === 0 ? (
          <div className="text-center py-16">
            <MapPin size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-semibold text-lg mb-2">No tours available yet</p>
            <p className="text-gray-400 text-sm">Check back soon for new tours in {city}.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedTours.map((tour) => {
              const tourSlug = tour.slug || tour.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
              const tourUrl = `/${countrySlug}/${citySlug}/${tourSlug}`;
              const rating = calculateRating(tour.id);
              const price = getTourPrice(tour);
              const currency = tour.currency === 'INR' ? '\u20B9' : '$';
              const duration = parseDuration(tour.duration);

              let imageUrl = '/favicon-96x96-v7.png';
              try {
                const images = typeof tour.images === 'string' ? JSON.parse(tour.images) : tour.images;
                if (Array.isArray(images) && images[0]) imageUrl = images[0];
              } catch { /* ignore */ }

              const inWishlist = isInWishlist(tour.id);

              return (
                <div key={tour.id} className="group relative">
                  <Link href={tourUrl} className="block">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3 bg-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imageUrl}
                        alt={tour.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {rating >= 4.5 && (
                        <div className="absolute top-3 left-3 bg-[#10B981] text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase">
                          Top Rated
                        </div>
                      )}
                    </div>
                  </Link>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addToWishlist(tour);
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10"
                  >
                    <Heart
                      size={18}
                      className={inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                    />
                  </button>

                  <Link href={tourUrl} className="block">
                    <h3 className="font-black text-[#001A33] text-[15px] leading-tight mb-2 line-clamp-2 group-hover:text-[#10B981] transition-colors">
                      {tour.title}
                    </h3>

                    {duration && (
                      <div className="flex items-center gap-1 text-gray-500 text-xs font-medium mb-2">
                        <Clock size={12} />
                        <span>{duration}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < Math.floor(rating) ? 'fill-[#FFB800] text-[#FFB800]' : 'text-gray-300'}
                        />
                      ))}
                      <span className="text-xs font-bold text-[#001A33] ml-1">{rating.toFixed(1)}</span>
                    </div>

                    {price > 0 && (
                      <div className="text-[#001A33] font-black text-sm">
                        From {currency}{price.toLocaleString()} <span className="font-medium text-gray-500 text-xs">per person</span>
                      </div>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Top Attractions Section */}
      {topAttractions.length > 0 && (
        <div className="max-w-[1200px] mx-auto px-6 py-12 border-t border-gray-100">
          <h2 className="text-2xl font-black text-[#001A33] mb-6">Top Attractions in {city}</h2>
          <div className="flex flex-wrap gap-3">
            {topAttractions.map((attraction: string, idx: number) => (
              <span key={idx} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm font-semibold text-[#001A33]">
                {attraction}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
