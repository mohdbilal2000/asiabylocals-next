'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center gap-2 text-[#001A33] font-semibold hover:text-[#10B981] transition-colors mb-8"
    >
      <ArrowLeft size={18} />
      Back
    </button>
  );
}
