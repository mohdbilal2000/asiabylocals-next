import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Verify Your Email',
};

export default function EmailVerificationWaitingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="text-[#10B981]" size={40} />
        </div>
        <h1 className="text-2xl font-black text-[#001A33] mb-3">Check Your Email</h1>
        <p className="text-gray-500 font-medium mb-8">
          We&apos;ve sent a verification link to your email address. Please click the link to verify your account and continue.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#10B981] hover:bg-[#059669] text-white font-black px-8 py-3 rounded-lg transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
