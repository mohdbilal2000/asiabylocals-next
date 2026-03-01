import { ShieldCheck, Award, MapPin } from 'lucide-react';

export default function TrustBar() {
  return (
    <section className="bg-gray-50 py-20 border-y border-gray-100">
      <div className="max-w-[1000px] mx-auto px-6 text-center">
        <h2 className="text-3xl font-black text-[#001A33] mb-4">Curated, not crowded.</h2>
        <p className="text-gray-500 font-medium mb-12 max-w-xl mx-auto">
          We vet every local host to ensure your experience is safe, ethical, and culturally profound.
        </p>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#10B981]/10 text-[#10B981] rounded-full flex items-center justify-center mb-4">
              <ShieldCheck size={32} />
            </div>
            <h4 className="font-black text-lg mb-2">100% Verified</h4>
            <p className="text-sm text-gray-500">Every guide is personally interviewed and verified on-ground.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#10B981]/10 text-[#10B981] rounded-full flex items-center justify-center mb-4">
              <Award size={32} />
            </div>
            <h4 className="font-black text-lg mb-2">Quality First</h4>
            <p className="text-sm text-gray-500">We prioritize storytelling and depth over mass-market tourism.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#10B981]/10 text-[#10B981] rounded-full flex items-center justify-center mb-4">
              <MapPin size={32} />
            </div>
            <h4 className="font-black text-lg mb-2">Direct Impact</h4>
            <p className="text-sm text-gray-500">Payments go directly to local communities, ensuring fair wages.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
