'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, XCircle, Clock, Calendar, Users, MapPin, CreditCard } from 'lucide-react';

interface BookingPageClientProps {
  bookingId: string;
}

export default function BookingPageClient({ bookingId }: BookingPageClientProps) {
  const searchParams = useSearchParams();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const status = searchParams.get('status');
  const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await fetch(`${API_URL}/api/bookings/${bookingId}/confirmation`);
        if (!res.ok) throw new Error('Failed to fetch booking');
        const data = await res.json();
        setBooking(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load booking details');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId, API_URL]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-[#10B981] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500 font-semibold">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <XCircle size={64} className="mx-auto text-red-400 mb-4" />
          <h1 className="text-2xl font-black text-[#001A33] mb-2">Unable to Load Booking</h1>
          <p className="text-gray-500 font-medium mb-6">{error}</p>
          <Link href="/" className="bg-[#10B981] hover:bg-[#059669] text-white font-black px-6 py-3 rounded-lg transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isSuccess = status === 'success' || booking?.paymentStatus === 'paid';
  const isFailed = status === 'failed' || booking?.paymentStatus === 'failed';

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-6">
        {/* Status Banner */}
        <div className={`rounded-2xl p-8 text-center mb-8 ${isSuccess ? 'bg-green-50 border-2 border-green-200' : isFailed ? 'bg-red-50 border-2 border-red-200' : 'bg-yellow-50 border-2 border-yellow-200'}`}>
          {isSuccess ? (
            <>
              <CheckCircle size={64} className="mx-auto text-[#10B981] mb-4" />
              <h1 className="text-2xl font-black text-[#001A33] mb-2">Booking Confirmed!</h1>
              <p className="text-gray-600 font-medium">
                Your booking has been confirmed. You&apos;ll receive a confirmation email shortly.
              </p>
            </>
          ) : isFailed ? (
            <>
              <XCircle size={64} className="mx-auto text-red-400 mb-4" />
              <h1 className="text-2xl font-black text-[#001A33] mb-2">Payment Failed</h1>
              <p className="text-gray-600 font-medium">
                Your payment could not be processed. Please try again or contact support.
              </p>
            </>
          ) : (
            <>
              <Clock size={64} className="mx-auto text-yellow-500 mb-4" />
              <h1 className="text-2xl font-black text-[#001A33] mb-2">Booking Pending</h1>
              <p className="text-gray-600 font-medium">
                Your booking is being processed. Please wait for confirmation.
              </p>
            </>
          )}
        </div>

        {/* Booking Details */}
        {booking && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-black text-[#001A33] mb-4">Booking Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500 font-medium">Booking ID</span>
                <span className="text-sm font-bold text-[#001A33]">#{bookingId}</span>
              </div>
              {booking.tourTitle && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-500 font-medium">Tour</span>
                  <span className="text-sm font-bold text-[#001A33]">{booking.tourTitle}</span>
                </div>
              )}
              {booking.bookingDate && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-500 font-medium flex items-center gap-1">
                    <Calendar size={14} /> Date
                  </span>
                  <span className="text-sm font-bold text-[#001A33]">
                    {new Date(booking.bookingDate).toLocaleDateString('en-US', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </span>
                </div>
              )}
              {booking.numberOfGuests && (
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-500 font-medium flex items-center gap-1">
                    <Users size={14} /> Guests
                  </span>
                  <span className="text-sm font-bold text-[#001A33]">{booking.numberOfGuests}</span>
                </div>
              )}
              {booking.totalAmount && (
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-500 font-medium flex items-center gap-1">
                    <CreditCard size={14} /> Total Paid
                  </span>
                  <span className="text-lg font-black text-[#10B981]">
                    {booking.currency === 'INR' ? '\u20B9' : '$'}{booking.totalAmount?.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-[#10B981] hover:bg-[#059669] text-white font-black px-8 py-3 rounded-lg text-center transition-colors"
          >
            Explore More Tours
          </Link>
          <a
            href="https://wa.me/918449538716"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-[#10B981] text-[#10B981] hover:bg-[#10B981] hover:text-white font-black px-8 py-3 rounded-lg text-center transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
