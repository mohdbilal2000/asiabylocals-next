import { ATTRACTIONS } from '@/lib/constants';

export default function AttractionsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-16">
      <h2 className="text-2xl md:text-[28px] font-black text-[#001A33] mb-8">
        Attractions you can&apos;t miss
      </h2>
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
        {ATTRACTIONS.map((attr) => (
          <div key={attr.id} className="group flex-shrink-0 w-72 md:w-[380px] h-48 rounded-2xl overflow-hidden relative cursor-pointer shadow-sm hover:shadow-lg transition-all">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={attr.image} alt={`${attr.title} - Top attraction in ${attr.location} - Book tours and experiences`} className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <h4 className="text-white font-black text-xl leading-tight mb-1">{attr.title}</h4>
              <p className="text-green-400 text-[11px] font-black uppercase tracking-widest italic mb-2">
                {attr.whyLocal}
              </p>
              <p className="text-white/70 text-[12px] font-bold uppercase">{attr.experts} verified local experts</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
