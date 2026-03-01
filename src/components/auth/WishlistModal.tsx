'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X, Heart, MapPin, ExternalLink, Trash2 } from 'lucide-react';
import { useWishlist } from '@/providers/WishlistContext';
import { getCityUrl } from '@/lib/cityUrls';

interface WishlistModalProps {
  onClose: () => void;
}

function getTourPrice(tour: any): number {
  let displayPrice = 0;
  if (tour.groupPricingTiers) {
    try {
      const tiers =
        typeof tour.groupPricingTiers === 'string'
          ? JSON.parse(tour.groupPricingTiers)
          : tour.groupPricingTiers;
      if (Array.isArray(tiers) && tiers.length > 0 && tiers[0]?.price) {
        displayPrice = parseFloat(tiers[0].price) || 0;
      }
    } catch {
      /* ignore */
    }
  }
  if (displayPrice === 0 && tour.options?.length > 0) {
    for (const opt of tour.options) {
      if (opt.groupPricingTiers) {
        try {
          const tiers =
            typeof opt.groupPricingTiers === 'string'
              ? JSON.parse(opt.groupPricingTiers)
              : opt.groupPricingTiers;
          if (Array.isArray(tiers) && tiers.length > 0 && tiers[0]?.price) {
            displayPrice = parseFloat(tiers[0].price) || 0;
            break;
          }
        } catch {
          /* ignore */
        }
      }
    }
  }
  if (displayPrice === 0) displayPrice = tour.pricePerPerson || 0;
  return displayPrice;
}

function getTourImage(tour: any): string {
  try {
    const images =
      typeof tour.images === 'string' ? JSON.parse(tour.images) : tour.images;
    if (Array.isArray(images) && images[0]) return images[0];
  } catch {
    /* ignore */
  }
  return '/favicon-96x96-v7.png';
}

function getTourUrl(tour: any): string {
  const citySlug = (tour.citySlug || tour.city || '')
    .toLowerCase()
    .replace(/\s+/g, '-');
  const countrySlug = (tour.countrySlug || tour.country || '')
    .toLowerCase()
    .replace(/\s+/g, '-');
  const tourSlug =
    tour.slug ||
    tour.title
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  if (countrySlug && citySlug && tourSlug) {
    return `/${countrySlug}/${citySlug}/${tourSlug}`;
  }

  // Fallback using getCityUrl if we have city info
  if (tour.city) {
    const cityBase = getCityUrl(tour.city, citySlug || tour.city);
    return tourSlug ? `${cityBase}/${tourSlug}` : cityBase;
  }

  return `/`;
}

export default function WishlistModal({ onClose }: WishlistModalProps) {
  const { wishlist, removeFromWishlist } = useWishlist();

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-2">
            <Heart size={22} className="text-[#10B981]" />
            <h2 className="text-xl font-black text-[#001A33]">My Wishlist</h2>
            {wishlist.length > 0 && (
              <span className="bg-[#10B981] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {wishlist.length}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close wishlist"
          >
            <X size={24} className="text-[#001A33]" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {wishlist.length === 0 ? (
            <div className="text-center py-12">
              <Heart
                size={48}
                className="mx-auto text-gray-300 mb-4"
              />
              <p className="text-lg font-bold text-[#001A33] mb-2">
                Your wishlist is empty
              </p>
              <p className="text-sm text-gray-500 font-medium">
                Save tours you love by tapping the heart icon while browsing.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlist.map((tour) => {
                const imageUrl = getTourImage(tour);
                const price = getTourPrice(tour);
                const currency = tour.currency === 'INR' ? '\u20B9' : '$';
                const tourUrl = getTourUrl(tour);
                const cityName = tour.city || '';

                return (
                  <div
                    key={tour.id}
                    className="flex gap-4 p-3 rounded-xl border border-gray-100 hover:border-[#10B981]/30 hover:shadow-sm transition-all bg-white"
                  >
                    {/* Thumbnail */}
                    <Link href={tourUrl} className="flex-shrink-0">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageUrl}
                          alt={tour.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link href={tourUrl}>
                        <h3 className="font-bold text-[#001A33] text-sm leading-tight line-clamp-2 hover:text-[#10B981] transition-colors">
                          {tour.title}
                        </h3>
                      </Link>

                      {cityName && (
                        <div className="flex items-center gap-1 text-gray-500 text-xs font-medium mt-1">
                          <MapPin size={12} />
                          <span>{cityName}</span>
                        </div>
                      )}

                      {price > 0 && (
                        <div className="text-[#001A33] font-black text-sm mt-1">
                          {currency}
                          {price.toLocaleString()}
                          <span className="font-medium text-gray-500 text-xs ml-1">
                            per person
                          </span>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center gap-3 mt-2">
                        <Link
                          href={tourUrl}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981] hover:text-[#059669] transition-colors"
                        >
                          <ExternalLink size={12} />
                          View Tour
                        </Link>

                        <button
                          onClick={() => removeFromWishlist(tour.id)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-red-500 transition-colors"
                          aria-label={`Remove ${tour.title} from wishlist`}
                        >
                          <Trash2 size={12} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {wishlist.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 rounded-b-2xl">
            <p className="text-xs text-gray-500 font-medium text-center">
              {wishlist.length} {wishlist.length === 1 ? 'tour' : 'tours'} saved
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
