import { Metadata } from 'next';
import BackButton from '@/components/layout/BackButton';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions for using the AsiaByLocals platform. Read about our terms of service, booking policies, cancellations, and more.',
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <BackButton />

        <h1 className="text-3xl md:text-4xl font-bold text-[#001A33] mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-gray-500 mb-10">
          Last updated: January 1, 2025
        </p>

        <p className="text-gray-700 mb-8 text-lg">
          Welcome to AsiaByLocals. By accessing or using our platform, you agree to
          be bound by these Terms and Conditions. Please read them carefully before
          using our services.
        </p>

        {/* 1. Acceptance of Terms */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="text-gray-700">
            By accessing, browsing, or using the AsiaByLocals platform (website and
            mobile applications), you acknowledge that you have read, understood,
            and agree to be bound by these Terms and Conditions, our Privacy Policy,
            and any additional guidelines or rules applicable to specific services.
            If you do not agree to these terms, please do not use our platform.
          </p>
        </section>

        {/* 2. Definitions */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            2. Definitions
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <strong>&quot;Platform&quot;</strong> refers to the AsiaByLocals
              website, mobile applications, and all related services.
            </li>
            <li>
              <strong>&quot;User&quot;</strong> refers to any person who accesses or
              uses the Platform, including travelers and guides.
            </li>
            <li>
              <strong>&quot;Traveler&quot;</strong> refers to users who book tours or
              experiences through the Platform.
            </li>
            <li>
              <strong>&quot;Guide&quot;</strong> or{' '}
              <strong>&quot;Supplier&quot;</strong> refers to individuals or
              businesses who offer tours and experiences on the Platform.
            </li>
            <li>
              <strong>&quot;Booking&quot;</strong> refers to a confirmed reservation
              for a tour or experience.
            </li>
            <li>
              <strong>&quot;Content&quot;</strong> refers to text, images, reviews,
              and other materials posted on the Platform.
            </li>
          </ul>
        </section>

        {/* 3. Use of the Platform */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            3. Use of the Platform
          </h2>
          <p className="text-gray-700 mb-4">
            You agree to use the Platform only for lawful purposes. You must not:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Use the Platform in any way that violates applicable laws or regulations</li>
            <li>Impersonate any person or entity or misrepresent your affiliation</li>
            <li>Attempt to gain unauthorized access to any part of the Platform</li>
            <li>Transmit viruses, malware, or other harmful code</li>
            <li>Use automated systems to scrape or extract data from the Platform</li>
            <li>Interfere with or disrupt the Platform or servers</li>
            <li>Post false, misleading, or fraudulent content</li>
          </ul>
        </section>

        {/* 4. Bookings and Payments */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            4. Bookings and Payments
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              All bookings are subject to availability and confirmation by the
              guide/supplier.
            </li>
            <li>
              Prices are displayed in the currency indicated and may be subject to
              taxes and fees.
            </li>
            <li>
              Payment must be made at the time of booking through our secure payment
              system.
            </li>
            <li>
              AsiaByLocals acts as an intermediary between travelers and guides. We
              facilitate the booking but the tour is provided by the guide.
            </li>
            <li>
              We reserve the right to refuse or cancel bookings at our discretion.
            </li>
            <li>
              Exchange rate fluctuations are not the responsibility of AsiaByLocals.
            </li>
          </ul>
        </section>

        {/* 5. Cancellations and Refunds */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            5. Cancellations and Refunds
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Cancellation policies vary by tour and are specified on each tour
              listing.
            </li>
            <li>
              Free cancellation is generally available up to 24-48 hours before the
              tour start time, unless otherwise stated.
            </li>
            <li>
              Refunds are processed to the original payment method and may take 5-10
              business days.
            </li>
            <li>
              No-shows or late cancellations may not be eligible for a refund.
            </li>
            <li>
              If a guide cancels a tour, travelers will receive a full refund or the
              option to rebook.
            </li>
            <li>
              Force majeure events (natural disasters, pandemics, political unrest)
              may affect cancellation and refund policies.
            </li>
          </ul>
        </section>

        {/* 6. User Conduct */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            6. User Conduct
          </h2>
          <p className="text-gray-700 mb-4">
            All users are expected to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Treat guides, travelers, and staff with respect and courtesy</li>
            <li>Provide accurate and truthful information in profiles and bookings</li>
            <li>Comply with local laws and customs during tours</li>
            <li>Not engage in harassment, discrimination, or abusive behavior</li>
            <li>Not engage in illegal activities during tours</li>
            <li>Respect the intellectual property rights of others</li>
          </ul>
        </section>

        {/* 7. Limitation of Liability */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            7. Limitation of Liability
          </h2>
          <p className="text-gray-700 mb-4">
            AsiaByLocals is a platform that connects travelers with local guides. To
            the maximum extent permitted by law:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              We are not liable for the actions, omissions, or negligence of guides
              or travelers.
            </li>
            <li>
              We do not guarantee the quality, safety, or legality of tours offered
              on the Platform.
            </li>
            <li>
              Our total liability to you shall not exceed the amount paid for the
              specific booking in question.
            </li>
            <li>
              We are not liable for indirect, incidental, special, or consequential
              damages.
            </li>
            <li>
              We recommend that all travelers obtain appropriate travel insurance.
            </li>
          </ul>
        </section>

        {/* 8. Intellectual Property */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            8. Intellectual Property
          </h2>
          <p className="text-gray-700">
            All content on the AsiaByLocals platform, including but not limited to
            text, graphics, logos, images, audio, video, and software, is the
            property of AsiaByLocals or its content suppliers and is protected by
            international copyright, trademark, and other intellectual property
            laws. You may not reproduce, distribute, modify, or create derivative
            works without our express written permission.
          </p>
        </section>

        {/* 9. Reviews and Content */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            9. Reviews and User Content
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Users may post reviews, photos, and other content related to their
              experiences.
            </li>
            <li>
              By posting content, you grant AsiaByLocals a non-exclusive, worldwide,
              royalty-free license to use, display, and distribute your content.
            </li>
            <li>
              Reviews must be honest, accurate, and based on genuine experiences.
            </li>
            <li>
              We reserve the right to remove content that violates our guidelines or
              is deemed inappropriate.
            </li>
            <li>
              Fake reviews, incentivized reviews, or reviews intended to manipulate
              ratings are prohibited.
            </li>
          </ul>
        </section>

        {/* 10. Dispute Resolution */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            10. Dispute Resolution
          </h2>
          <p className="text-gray-700 mb-4">
            In the event of a dispute:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Users should first attempt to resolve issues directly with the other
              party.
            </li>
            <li>
              If unresolved, users may contact AsiaByLocals support for mediation
              assistance.
            </li>
            <li>
              Any legal disputes shall be governed by the laws of Singapore and
              subject to the exclusive jurisdiction of the courts of Singapore.
            </li>
            <li>
              We encourage amicable resolution and will work to mediate disputes in
              good faith.
            </li>
          </ul>
        </section>

        {/* 11. Modifications to Terms */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            11. Modifications to Terms
          </h2>
          <p className="text-gray-700">
            AsiaByLocals reserves the right to modify these Terms and Conditions at
            any time. Changes will be effective immediately upon posting on the
            Platform. We will make reasonable efforts to notify users of significant
            changes. Your continued use of the Platform after modifications
            constitutes acceptance of the updated terms.
          </p>
        </section>

        {/* 12. Termination */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            12. Termination
          </h2>
          <p className="text-gray-700">
            We may suspend or terminate your account and access to the Platform at
            any time, with or without cause and with or without notice. Reasons for
            termination may include violation of these terms, fraudulent activity,
            abuse of the Platform, or extended inactivity. Upon termination, your
            right to use the Platform ceases immediately.
          </p>
        </section>

        {/* 13. Contact Us */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            13. Contact Us
          </h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about these Terms and Conditions, please
            contact us:
          </p>
          <ul className="text-gray-700 space-y-2">
            <li>
              <strong>Email:</strong>{' '}
              <a
                href="mailto:support@asiabylocals.com"
                className="text-[#10B981] hover:underline"
              >
                support@asiabylocals.com
              </a>
            </li>
            <li>
              <strong>Website:</strong>{' '}
              <a
                href="https://www.asiabylocals.com"
                className="text-[#10B981] hover:underline"
              >
                www.asiabylocals.com
              </a>
            </li>
          </ul>
        </section>

        {/* WhatsApp Support */}
        <div className="mt-12 p-6 bg-gray-50 rounded-xl border border-gray-200">
          <h3 className="text-xl font-bold text-[#001A33] mb-3">
            Have Questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Reach out to our team via WhatsApp for any questions about our terms.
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
