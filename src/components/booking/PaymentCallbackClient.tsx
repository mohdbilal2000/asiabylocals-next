'use client';

import { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function PaymentCallbackClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

  useEffect(() => {
    const razorpayPaymentId = searchParams.get('razorpay_payment_id');
    const razorpayOrderId = searchParams.get('razorpay_order_id');
    const razorpaySignature = searchParams.get('razorpay_signature');

    if (razorpayPaymentId && razorpayOrderId && razorpaySignature) {
      // Verify payment
      fetch(`${API_URL}/api/verify-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_payment_id: razorpayPaymentId,
          razorpay_order_id: razorpayOrderId,
          razorpay_signature: razorpaySignature,
        }),
      })
        .then(res => res.json())
        .then(data => {
          if (data.success && data.bookingId) {
            router.replace(`/booking/${data.bookingId}?status=success`);
          } else {
            router.replace(`/booking/${data.bookingId || '0'}?status=failed`);
          }
        })
        .catch(() => {
          router.replace('/');
        });
    } else {
      // No payment params, redirect home
      router.replace('/');
    }
  }, [searchParams, router, API_URL]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#10B981] border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-gray-500 font-semibold">Verifying your payment...</p>
        <p className="text-gray-400 text-sm mt-2">Please do not close this page.</p>
      </div>
    </div>
  );
}
