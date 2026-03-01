import type { Metadata } from 'next';
import { Suspense } from 'react';
import SupplierPageClient from '@/components/supplier/SupplierPageClient';

export const metadata: Metadata = {
  title: 'Become a Supplier',
  description: 'Join AsiaByLocals as a local guide or tour supplier. List your activities for free, reach global travelers, and start earning. Registration takes under 30 minutes.',
  openGraph: {
    title: 'Become a Supplier - AsiaByLocals',
    description: 'Join AsiaByLocals as a local guide or tour supplier. List your activities for free and start earning.',
  },
};

export default function SupplierPage() {
  return (
    <Suspense>
      <SupplierPageClient />
    </Suspense>
  );
}
