import type { Metadata } from 'next';
import { Suspense } from 'react';
import BookingPageClient from '@/components/booking/BookingPageClient';

export const metadata: Metadata = {
  title: 'Booking Confirmation',
  description: 'Your booking confirmation details on AsiaByLocals.',
};

interface BookingPageProps {
  params: Promise<{ bookingId: string }>;
}

export default async function BookingPage({ params }: BookingPageProps) {
  const { bookingId } = await params;

  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#10B981] border-t-transparent rounded-full"></div>
      </div>
    }>
      <BookingPageClient bookingId={bookingId} />
    </Suspense>
  );
}
