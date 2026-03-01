import type { Metadata } from 'next';
import { Suspense } from 'react';
import PaymentCallbackClient from '@/components/booking/PaymentCallbackClient';

export const metadata: Metadata = {
  title: 'Payment Processing',
  description: 'Processing your payment on AsiaByLocals.',
};

export default function PaymentCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#10B981] border-t-transparent rounded-full"></div>
      </div>
    }>
      <PaymentCallbackClient />
    </Suspense>
  );
}
