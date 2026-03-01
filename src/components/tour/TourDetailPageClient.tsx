'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Star, Clock, Heart, ChevronRight, ChevronLeft, ChevronDown, ChevronUp,
  MapPin, Check, X, Shield, CreditCard, ArrowLeft, Globe
} from 'lucide-react';
import { useWishlist } from '@/providers/WishlistContext';
import BookingForm from './BookingForm';

interface TourDetailPageClientProps {
  tour: any;
  country: string;
  city: string;
  countrySlug: string;
  citySlug: string;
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
        ? JSON.parse(tour.groupPricingTiers) : tour.groupPricingTiers;
      if (Array.isArray(tiers) && tiers.length > 0 && tiers[0]?.price) {
        displayPrice = parseFloat(tiers[0].price) || 0;
      }
    } catch { /* ignore */ }
  }
  if (displayPrice === 0 && tour.options?.length > 0) {
    for (const opt of tour.options) {
      if (opt.groupPricingTiers) {
        try {
          const tiers = typeof opt.groupPricingTiers === 'string'
            ? JSON.parse(opt.groupPricingTiers) : opt.groupPricingTiers;
          if (Array.isArray(tiers) && tiers.length > 0 && tiers[0]?.price) {
            const p = parseFloat(tiers[0].price) || 0;
            if (p > 0) displayPrice = displayPrice === 0 ? p : Math.min(displayPrice, p);
          }
        } catch { /* ignore */ }
      }
    }
  }
  if (displayPrice === 0) displayPrice = tour.pricePerPerson || 0;
  return displayPrice;
}

function calculateTotalPrice(tour: any, selectedOption: any, participants: number): number {
  const source = selectedOption || tour;
  let tiers: any[] = [];
  try {
    tiers = typeof source.groupPricingTiers === 'string'
      ? JSON.parse(source.groupPricingTiers) : source.groupPricingTiers || [];
  } catch { tiers = []; }

  if (Array.isArray(tiers) && tiers.length > 0) {
    let matchedTier = tiers[0];
    for (const tier of tiers) {
      const min = parseInt(tier.minPeople || tier.min || '1');
      const max = parseInt(tier.maxPeople || tier.max || '999');
      if (participants >= min && participants <= max) {
        matchedTier = tier;
        break;
      }
    }
    const tierPrice = parseFloat(matchedTier.price) || 0;
    return tierPrice * participants;
  }

  return (source.pricePerPerson || 0) * participants;
}

export default function TourDetailPageClient({
  tour,
  country,
  city,
  countrySlug,
  citySlug,
}: TourDetailPageClientProps) {
  const router = useRouter();
  const { addToWishlist, isInWishlist } = useWishlist();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [participants, setParticipants] = useState(1);
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isInitializingPayment, setIsInitializingPayment] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

  const images = useMemo(() => {
    try {
      const imgs = typeof tour.images === 'string' ? JSON.parse(tour.images) : tour.images;
      return Array.isArray(imgs) ? imgs : [];
    } catch { return []; }
  }, [tour.images]);

  const rating = calculateRating(tour.id);
  const basePrice = getTourPrice(tour);
  const currency = tour.currency === 'INR' ? '\u20B9' : '$';
  const totalPrice = calculateTotalPrice(tour, selectedOption, participants);
  const inWishlist = isInWishlist(tour.id);

  const included = tour.included?.split('\n').filter((s: string) => s.trim()) || [];
  const notIncluded = tour.notIncluded?.split('\n').filter((s: string) => s.trim()) || [];

  const itineraryItems = useMemo(() => {
    if (tour.itineraryItems) {
      try {
        return typeof tour.itineraryItems === 'string'
          ? JSON.parse(tour.itineraryItems) : tour.itineraryItems;
      } catch { return []; }
    }
    return [];
  }, [tour.itineraryItems]);

  const options = useMemo(() => {
    if (!tour.options || !Array.isArray(tour.options)) return [];
    return [...tour.options].sort((a: any, b: any) => (a.sortOrder || 0) - (b.sortOrder || 0));
  }, [tour.options]);

  const minDate = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }, []);

  const handleBookNow = () => {
    if (!selectedDate) {
      setBookingError('Please select a date');
      return;
    }
    setBookingError(null);
    setShowBookingForm(true);
  };

  // ====== CRITICAL: Razorpay Payment Flow ======
  const handleProceedToPayment = async (guestData: {
    fullName: string;
    email: string;
    phoneNumber: string;
  }) => {
    setIsInitializingPayment(true);
    setBookingError(null);

    try {
      // Step 1: Create booking
      const bookingRes = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tourId: tour.id,
          optionId: selectedOption?.id || undefined,
          bookingDate: selectedDate,
          numberOfGuests: participants,
          totalAmount: totalPrice,
          currency: tour.currency || 'INR',
          customerName: guestData.fullName,
          customerEmail: guestData.email,
          customerPhone: guestData.phoneNumber,
        }),
      });

      const bookingData = await bookingRes.json();
      if (!bookingData.bookingId && !bookingData.id) {
        throw new Error(bookingData.message || 'Failed to create booking');
      }
      const bookingId = bookingData.bookingId || bookingData.id;

      // Step 2: Create Razorpay order
      const paymentRes = await fetch(`${API_URL}/api/payments/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId,
          amount: totalPrice,
          currency: tour.currency || 'INR',
          description: `Booking for ${tour.title}`,
        }),
      });

      const paymentData = await paymentRes.json();
      if (!paymentData.success || !paymentData.order) {
        throw new Error(paymentData.message || 'Failed to create payment order');
      }

      // Step 3: Open Razorpay checkout modal
      setShowBookingForm(false);

      const razorpayOptions = {
        key: paymentData.razorpayKeyId,
        amount: paymentData.order.amount,
        currency: paymentData.order.currency || 'INR',
        name: 'AsiaByLocals',
        description: `Booking for ${tour.title}`,
        order_id: paymentData.order.id,
        handler: async function (response: any) {
          try {
            // Step 4: Verify payment on server
            const verifyRes = await fetch(`${API_URL}/api/verify-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                bookingId,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              router.push(`/booking/${bookingId}?status=success`);
            } else {
              router.push(`/booking/${bookingId}?status=failed`);
            }
          } catch {
            router.push(`/booking/${bookingId}?status=failed`);
          }
        },
        prefill: {
          name: guestData.fullName,
          email: guestData.email,
          contact: guestData.phoneNumber,
        },
        theme: { color: '#10B981' },
        modal: {
          escape: true,
          backdropclose: false,
          ondismiss: function () {
            fetch(`${API_URL}/api/bookings/${bookingId}/mark-payment-failed`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
            }).catch(() => {});
          },
        },
      };

      const rzp = new (window as any).Razorpay(razorpayOptions);
      rzp.open();
    } catch (error: any) {
      setBookingError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsInitializingPayment(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="max-w-[1200px] mx-auto px-6 pt-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500 font-medium overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#10B981]">Home</Link>
          <ChevronRight size={14} />
          <Link href={`/${countrySlug}`} className="hover:text-[#10B981]">{country}</Link>
          <ChevronRight size={14} />
          <Link href={`/${countrySlug}/${citySlug}`} className="hover:text-[#10B981]">{city}</Link>
          <ChevronRight size={14} />
          <span className="text-[#001A33] font-semibold truncate max-w-[200px] sm:max-w-md">{tour.title}</span>
        </nav>
      </div>

      {/* Back Button */}
      <div className="max-w-[1200px] mx-auto px-6 pt-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#001A33] font-semibold hover:text-[#10B981] transition-colors"
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      {/* Image Gallery */}
      {images.length > 0 && (
        <div className="max-w-[1200px] mx-auto px-6 pt-6">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] md:aspect-[2.5/1] bg-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[currentImageIndex]}
              alt={tour.title}
              className="w-full h-full object-cover"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImageIndex(i => i === 0 ? images.length - 1 : i - 1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setCurrentImageIndex(i => (i + 1) % images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      className={`w-2 h-2 rounded-full transition-colors ${i === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Content + Sidebar */}
      <div className="max-w-[1200px] mx-auto px-6 py-8 grid lg:grid-cols-3 gap-8">
        {/* Left Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Title & Rating */}
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-[#001A33] mb-3">{tour.title}</h1>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(rating) ? 'fill-[#FFB800] text-[#FFB800]' : 'text-gray-300'} />
                ))}
                <span className="text-sm font-bold ml-1">{rating.toFixed(1)}</span>
              </div>
              {tour.duration && (
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <Clock size={14} />
                  <span>{tour.duration}</span>
                </div>
              )}
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <MapPin size={14} />
                <span>{city}, {country}</span>
              </div>
              <button
                onClick={() => addToWishlist(tour)}
                className="flex items-center gap-1 text-sm font-semibold hover:text-red-500 transition-colors"
              >
                <Heart size={16} className={inWishlist ? 'fill-red-500 text-red-500' : ''} />
                {inWishlist ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          {/* Description */}
          {(tour.description || tour.fullDescription) && (
            <div>
              <h2 className="text-xl font-black text-[#001A33] mb-4">About This Tour</h2>
              <div className={`text-gray-600 font-medium leading-relaxed ${!showFullDescription ? 'line-clamp-6' : ''}`}>
                {(tour.fullDescription || tour.description || '').split('\n').map((p: string, i: number) => (
                  <p key={i} className="mb-3">{p}</p>
                ))}
              </div>
              {(tour.fullDescription || tour.description || '').length > 500 && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-[#10B981] font-bold text-sm mt-2 flex items-center gap-1"
                >
                  {showFullDescription ? 'Show less' : 'Read more'}
                  {showFullDescription ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              )}
            </div>
          )}

          {/* Itinerary */}
          {itineraryItems.length > 0 && (
            <div>
              <h2 className="text-xl font-black text-[#001A33] mb-4">Itinerary</h2>
              <div className="space-y-4">
                {itineraryItems.map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#10B981]/10 flex items-center justify-center text-[#10B981] font-bold text-xs">
                        {idx + 1}
                      </div>
                      {idx < itineraryItems.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gray-200 mt-2"></div>
                      )}
                    </div>
                    <div className="pb-4">
                      {item.time && <p className="text-xs text-gray-400 font-bold mb-1">{item.time}</p>}
                      <h4 className="font-black text-[#001A33] mb-1">{item.title}</h4>
                      {item.description && <p className="text-sm text-gray-500 font-medium">{item.description}</p>}
                      {item.duration && <p className="text-xs text-[#10B981] font-semibold mt-1">{item.duration}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Includes / Not Included */}
          <div className="grid md:grid-cols-2 gap-6">
            {included.length > 0 && (
              <div>
                <h2 className="text-xl font-black text-[#001A33] mb-4">What&apos;s Included</h2>
                <ul className="space-y-2">
                  {included.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 font-medium">
                      <Check size={16} className="text-[#10B981] mt-0.5 flex-shrink-0" />
                      {item.trim()}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {notIncluded.length > 0 && (
              <div>
                <h2 className="text-xl font-black text-[#001A33] mb-4">Not Included</h2>
                <ul className="space-y-2">
                  {notIncluded.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 font-medium">
                      <X size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                      {item.trim()}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Important Info */}
          {tour.meetingPoint && (
            <div className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-xl font-black text-[#001A33] mb-4">Important Information</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#10B981] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-[#001A33] text-sm">Meeting Point</p>
                    <p className="text-sm text-gray-500">{tour.meetingPoint}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield size={18} className="text-[#10B981] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-[#001A33] text-sm">Free Cancellation</p>
                    <p className="text-sm text-gray-500">Cancel up to 24 hours before for a full refund</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CreditCard size={18} className="text-[#10B981] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-[#001A33] text-sm">Secure Payment</p>
                    <p className="text-sm text-gray-500">All transactions are encrypted and secure via Razorpay</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - Booking */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
            {/* Price */}
            <div className="mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-[#001A33]">
                  {currency}{basePrice.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500 font-medium">per person</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className={i < Math.floor(rating) ? 'fill-[#FFB800] text-[#FFB800]' : 'text-gray-300'} />
                ))}
                <span className="text-xs font-bold ml-1">{rating.toFixed(1)}</span>
              </div>
            </div>

            {/* Tour Options */}
            {options.length > 1 && (
              <div className="mb-4">
                <label className="text-sm font-bold text-[#001A33] mb-2 block">Tour Option</label>
                <select
                  value={selectedOption?.id || ''}
                  onChange={(e) => {
                    const opt = options.find((o: any) => o.id?.toString() === e.target.value);
                    setSelectedOption(opt || null);
                  }}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981]"
                >
                  <option value="">Main Tour</option>
                  {options.map((opt: any) => (
                    <option key={opt.id} value={opt.id}>{opt.optionTitle || opt.title}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Date Picker */}
            <div className="mb-4">
              <label className="text-sm font-bold text-[#001A33] mb-2 block">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={minDate}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981]"
              />
            </div>

            {/* Participants */}
            <div className="mb-4">
              <label className="text-sm font-bold text-[#001A33] mb-2 block">Participants</label>
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setParticipants(Math.max(1, participants - 1))}
                  className="px-4 py-2 hover:bg-gray-50 text-lg font-bold"
                >
                  -
                </button>
                <span className="flex-1 text-center font-bold text-[#001A33]">{participants}</span>
                <button
                  onClick={() => setParticipants(participants + 1)}
                  className="px-4 py-2 hover:bg-gray-50 text-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-gray-200 pt-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">Total</span>
                <span className="text-xl font-black text-[#001A33]">
                  {currency}{totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Error */}
            {bookingError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm font-medium">
                {bookingError}
              </div>
            )}

            {/* Book Now */}
            <button
              onClick={handleBookNow}
              className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-black py-3 rounded-xl text-lg transition-colors shadow-lg shadow-green-100 active:scale-[0.98]"
            >
              Book Now
            </button>

            {/* Trust Badges */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                <Shield size={14} className="text-[#10B981]" />
                Free cancellation up to 24 hours before
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                <CreditCard size={14} className="text-[#10B981]" />
                Secure payment via Razorpay
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                <Globe size={14} className="text-[#10B981]" />
                Instant confirmation
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <BookingForm
          tourTitle={tour.title}
          bookingDate={selectedDate}
          guests={participants}
          totalAmount={totalPrice}
          currency={tour.currency || 'INR'}
          onSubmit={handleProceedToPayment}
          onClose={() => setShowBookingForm(false)}
          isSubmitting={isInitializingPayment}
        />
      )}
    </div>
  );
}
