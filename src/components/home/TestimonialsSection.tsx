import Link from 'next/link';
import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Liz B.",
    text: "If you want to truly understand the history of the Taj Mahal in the context of how India developed, this tour with Shahnawaz will leave you loving Agra even more than you thought possible. We had a meaningful and memorable time.",
    tour: "Taj Mahal Sunrise Tour",
    link: "/india/agra/taj-mahal-sunrise-guided-tour"
  },
  {
    name: "Anthony L W.",
    text: "Best tour that we have EVER had! We covered so many things from city highlights to the cultural beginnings of the Mughal Empire. Talha told story after story of how Agra came to be and tied it all in with what we were experiencing present day.",
    tour: "Agra City Highlights Tour",
    link: "/india/agra/agra-city-highlights-tour"
  },
  {
    name: "Joe M.",
    text: "Great tour with fantastic guide... We were able to customize the tour to our interests, got an early start to beat the crowds. Overall a great day, full of unexpected discoveries. Danish is a wonderful guide, interesting and knowledgeable.",
    tour: "Taj Mahal Photography Tour",
    link: "/india/agra/taj-mahal-photography-tour"
  },
  {
    name: "Raghu N.",
    text: "The highlight of our trip to India for sure! Asif was so knowledgeable and personable - it felt like we were walking around with a longtime friend. In addition to his encyclopedic knowledge of Mughal history, he also had lots of useful tips.",
    tour: "Taj Mahal & Agra Fort Guided Tour",
    link: "/india/agra/taj-mahal-agra-fort-guided-tour"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-24 border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-3xl font-black text-[#001A33] mb-16 text-center">What travellers say</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] border border-gray-50 flex flex-col items-center text-center group hover:border-[#67C1B0]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[#67C1B0] mb-6 transform group-hover:scale-110 transition-transform duration-500">
                <Quote size={48} fill="currentColor" fillOpacity="0.1" />
              </div>

              <p className="text-gray-500 text-[14px] leading-relaxed italic mb-8 font-medium">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-[#FFB800] text-[#FFB800]" />
                ))}
              </div>

              <div className="mb-8">
                <span className="block font-black text-[#001A33] text-[15px]">{t.name}</span>
                <span className="text-[12px] text-gray-400 font-bold uppercase tracking-widest">Traveller</span>
              </div>

              <Link
                href={t.link}
                className="mt-auto text-[13px] font-black text-[#001A33] border-b-2 border-gray-200 hover:border-[#67C1B0] transition-colors pb-0.5"
              >
                {t.tour}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
