import { redirect } from 'next/navigation';

interface LegacyTourPageProps {
  params: Promise<{ id: string }>;
}

// Legacy route: /tour/:id → redirect to homepage (tours now use /country/city/slug)
export default async function LegacyTourPage({ params }: LegacyTourPageProps) {
  redirect('/');
}
