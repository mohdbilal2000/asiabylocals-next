import { redirect } from 'next/navigation';

interface LegacyBookingPageProps {
  params: Promise<{ bookingId: string }>;
}

// Legacy route: /booking-confirmation/:id → redirect to new /booking/:id
export default async function LegacyBookingPage({ params }: LegacyBookingPageProps) {
  const { bookingId } = await params;
  redirect(`/booking/${bookingId}`);
}
