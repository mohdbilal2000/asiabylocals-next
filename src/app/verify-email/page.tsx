'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  // Extract token - handle email client tracking modifications
  const rawToken = searchParams.get('token') || '';
  const token = rawToken.split('?')[0].split('&')[0];

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token found. Please check the link in your email.');
      return;
    }

    const verifyEmail = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/suppliers/verify-email?token=${encodeURIComponent(token)}`
        );
        const data = await res.json();

        if (data.success) {
          setStatus('success');
          setMessage(data.message || 'Email verified successfully!');

          // Store verification state
          if (data.supplier) {
            localStorage.setItem('emailVerified', 'true');
            localStorage.setItem('verifiedSupplierId', String(data.supplier.id));
          }

          // Redirect after delay
          setTimeout(() => {
            if (data.redirectUrl) {
              router.replace(data.redirectUrl);
            } else {
              router.replace('/supplier?verified=true');
            }
          }, 2000);
        } else {
          setStatus('error');
          setMessage(data.message || data.error || 'Verification failed. Please try again.');
        }
      } catch {
        setStatus('error');
        setMessage('Network error. Please check your connection and try again.');
      }
    };

    verifyEmail();
  }, [token, API_URL, router]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {status === 'loading' && (
          <>
            <Loader2 className="w-16 h-16 text-[#10B981] animate-spin mx-auto mb-6" />
            <h1 className="text-2xl font-black text-[#001A33] mb-3">Verifying Your Email</h1>
            <p className="text-gray-500 font-medium">Please wait while we verify your email address...</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-20 h-20 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-[#10B981]" />
            </div>
            <h1 className="text-2xl font-black text-[#001A33] mb-3">Email Verified!</h1>
            <p className="text-gray-500 font-medium mb-6">{message}</p>
            <p className="text-sm text-gray-400">Redirecting you back to complete your registration...</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-2xl font-black text-[#001A33] mb-3">Verification Failed</h1>
            <p className="text-gray-500 font-medium mb-8">{message}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/supplier"
                className="bg-[#10B981] hover:bg-[#059669] text-white font-black px-8 py-3 rounded-lg transition-colors"
              >
                Back to Supplier Page
              </Link>
              <Link
                href="/support"
                className="border-2 border-gray-200 text-[#001A33] hover:border-[#10B981] font-black px-8 py-3 rounded-lg transition-colors"
              >
                Get Help
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-12 h-12 text-[#10B981] animate-spin" />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
