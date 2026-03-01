import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <MapPin className="text-[#10B981]" size={40} />
        </div>
        <h1 className="text-4xl font-black text-[#001A33] mb-3">404</h1>
        <h2 className="text-xl font-bold text-[#001A33] mb-4">Page Not Found</h2>
        <p className="text-gray-500 font-medium mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-[#10B981] hover:bg-[#059669] text-white font-black px-8 py-3 rounded-lg transition-colors text-center"
          >
            Explore Tours
          </Link>
          <Link
            href="/support"
            className="border-2 border-gray-200 text-[#001A33] hover:border-[#10B981] font-black px-8 py-3 rounded-lg transition-colors text-center"
          >
            Get Help
          </Link>
        </div>
      </div>
    </div>
  );
}
