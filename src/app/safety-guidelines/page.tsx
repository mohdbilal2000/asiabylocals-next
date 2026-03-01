import { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import BackButton from '@/components/layout/BackButton';

export const metadata: Metadata = {
  title: 'Safety Guidelines',
  description:
    'Safety guidelines for travelers booking tours with AsiaByLocals. Learn about our safety measures, guide vetting process, and travel safety tips.',
};

export default function SafetyGuidelinesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <BackButton />

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <ShieldCheck className="text-[#10B981]" size={36} />
          <h1 className="text-3xl md:text-4xl font-bold text-[#001A33]">
            Safety Guidelines
          </h1>
        </div>

        <p className="text-gray-600 mb-10 text-lg">
          Your safety is our top priority. Please review these guidelines before
          and during your tour experience with AsiaByLocals.
        </p>

        {/* Before Your Tour */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            Before Your Tour
          </h2>
          <ul className="space-y-3">
            {[
              'Research your destination and understand local customs and laws',
              'Share your tour itinerary with a trusted friend or family member',
              'Keep digital and physical copies of important documents (passport, ID, insurance)',
              'Check travel advisories for your destination',
              'Ensure you have adequate travel insurance coverage',
              'Save emergency contact numbers for local authorities',
              'Inform your guide of any medical conditions or allergies',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#10B981] mt-1 flex-shrink-0">&#10003;</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* During Your Tour */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            During Your Tour
          </h2>
          <ul className="space-y-3">
            {[
              'Always stay with your guide in unfamiliar areas',
              'Keep your belongings secure and be aware of your surroundings',
              'Follow your guide\'s safety instructions at all times',
              'Stay hydrated and protect yourself from sun exposure',
              'Respect local customs, dress codes, and religious sites',
              'Avoid displaying expensive jewelry or large amounts of cash',
              'Use official transportation recommended by your guide',
              'Trust your instincts — if something feels unsafe, speak up immediately',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#10B981] mt-1 flex-shrink-0">&#10003;</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Health & Well-being */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            Health &amp; Well-being
          </h2>
          <ul className="space-y-3">
            {[
              'Carry any necessary medications with you at all times',
              'Drink bottled or purified water in areas where tap water is not safe',
              'Be cautious with street food — your guide can recommend safe options',
              'Apply sunscreen and insect repellent as needed',
              'Take breaks when needed — don\'t push beyond your physical limits',
              'Be aware of altitude sickness if visiting mountainous regions',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#10B981] mt-1 flex-shrink-0">&#10003;</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Emergency Procedures */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            Emergency Procedures
          </h2>
          <ul className="space-y-3">
            {[
              'Save local emergency numbers (police, ambulance, fire) on your phone',
              'Know the location of the nearest hospital or clinic',
              'Keep your country\'s embassy/consulate contact information handy',
              'In case of emergency, contact your guide and our support team immediately',
              'Follow evacuation procedures if advised by local authorities',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#10B981] mt-1 flex-shrink-0">&#10003;</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Our Guide Vetting Process */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            Our Guide Vetting Process
          </h2>
          <p className="text-gray-700 mb-4">
            AsiaByLocals takes guide quality and safety seriously. All guides on our
            platform undergo:
          </p>
          <ul className="space-y-3">
            {[
              'Identity verification and background checks',
              'Review of qualifications, certifications, and experience',
              'Ongoing performance monitoring through traveler reviews',
              'Regular safety training and compliance updates',
              'Verification of local licenses and permits where required',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#10B981] mt-1 flex-shrink-0">&#10003;</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Your Responsibilities */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            Your Responsibilities
          </h2>
          <ul className="space-y-3">
            {[
              'Provide accurate personal and health information when booking',
              'Follow all safety instructions given by your guide',
              'Respect local laws, customs, and regulations',
              'Maintain appropriate travel insurance for your trip',
              'Communicate any concerns or issues promptly to your guide or our team',
              'Behave responsibly and respectfully toward locals and fellow travelers',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-[#10B981] mt-1 flex-shrink-0">&#10003;</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* WhatsApp Support */}
        <div className="mt-12 p-6 bg-gray-50 rounded-xl border border-gray-200">
          <h3 className="text-xl font-bold text-[#001A33] mb-3">
            Need Assistance?
          </h3>
          <p className="text-gray-600 mb-4">
            If you have safety concerns or need immediate help, reach out to our
            support team via WhatsApp.
          </p>
          <a
            href="https://wa.me/6580288"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1ebe5d] transition-colors"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Chat with Us on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
