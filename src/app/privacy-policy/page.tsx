import { Metadata } from 'next';
import BackButton from '@/components/layout/BackButton';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'AsiaByLocals Privacy Policy. Learn how we collect, use, and protect your personal information when you use our platform.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <BackButton />

        <h1 className="text-3xl md:text-4xl font-bold text-[#001A33] mb-4">
          Privacy Policy
        </h1>
        <p className="text-gray-500 mb-10">
          Last updated: January 1, 2025
        </p>

        <p className="text-gray-700 mb-8 text-lg">
          At AsiaByLocals, we are committed to protecting your privacy and ensuring
          the security of your personal information. This Privacy Policy explains
          how we collect, use, disclose, and safeguard your information when you
          use our platform.
        </p>

        {/* 1. Information We Collect */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            1. Information We Collect
          </h2>
          <h3 className="text-lg font-semibold text-[#001A33] mb-2">
            Personal Information
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Name, email address, and phone number</li>
            <li>Billing and payment information</li>
            <li>Profile photo and biographical information</li>
            <li>Passport or identification details (when required for bookings)</li>
            <li>Travel preferences and special requirements</li>
          </ul>
          <h3 className="text-lg font-semibold text-[#001A33] mb-2">
            Automatically Collected Information
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>IP address and device information</li>
            <li>Browser type and operating system</li>
            <li>Pages visited and time spent on our platform</li>
            <li>Referring website addresses</li>
            <li>Location data (with your consent)</li>
          </ul>
        </section>

        {/* 2. How We Use Your Information */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Process and manage your tour bookings</li>
            <li>Communicate with you about your reservations and account</li>
            <li>Provide customer support and respond to inquiries</li>
            <li>Personalize your experience and provide tailored recommendations</li>
            <li>Process payments and prevent fraudulent transactions</li>
            <li>Send promotional communications (with your consent)</li>
            <li>Improve our platform, services, and user experience</li>
            <li>Comply with legal obligations and enforce our terms</li>
          </ul>
        </section>

        {/* 3. Sharing Your Information */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            3. Sharing Your Information
          </h2>
          <p className="text-gray-700 mb-4">
            We may share your information with:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <strong>Tour Guides and Suppliers:</strong> To facilitate your
              bookings and provide services
            </li>
            <li>
              <strong>Payment Processors:</strong> To securely process your
              transactions
            </li>
            <li>
              <strong>Service Providers:</strong> Third-party services that help us
              operate our platform (hosting, analytics, email)
            </li>
            <li>
              <strong>Legal Authorities:</strong> When required by law or to protect
              our rights and safety
            </li>
          </ul>
          <p className="text-gray-700 mt-4">
            We do not sell your personal information to third parties.
          </p>
        </section>

        {/* 4. Data Security */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            4. Data Security
          </h2>
          <p className="text-gray-700">
            We implement industry-standard security measures to protect your
            personal information, including encryption, secure servers, and access
            controls. However, no method of transmission over the internet is 100%
            secure, and we cannot guarantee absolute security.
          </p>
        </section>

        {/* 5. Cookies and Tracking */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            5. Cookies and Tracking Technologies
          </h2>
          <p className="text-gray-700 mb-4">
            We use cookies and similar tracking technologies to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Remember your preferences and settings</li>
            <li>Analyze platform usage and performance</li>
            <li>Provide personalized content and advertisements</li>
            <li>Ensure platform security</li>
          </ul>
          <p className="text-gray-700 mt-4">
            You can manage cookie preferences through your browser settings.
          </p>
        </section>

        {/* 6. Your Rights */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            6. Your Rights
          </h2>
          <p className="text-gray-700 mb-4">
            Depending on your jurisdiction, you may have the right to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Object to or restrict processing of your data</li>
            <li>Data portability — receive your data in a structured format</li>
            <li>Withdraw consent for data processing</li>
          </ul>
          <p className="text-gray-700 mt-4">
            To exercise these rights, please contact us using the information below.
          </p>
        </section>

        {/* 7. Data Retention */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            7. Data Retention
          </h2>
          <p className="text-gray-700">
            We retain your personal information for as long as necessary to fulfill
            the purposes outlined in this policy, unless a longer retention period
            is required by law. When data is no longer needed, we securely delete or
            anonymize it.
          </p>
        </section>

        {/* 8. International Data Transfers */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            8. International Data Transfers
          </h2>
          <p className="text-gray-700">
            Your information may be transferred to and processed in countries other
            than your own. We ensure appropriate safeguards are in place to protect
            your data in accordance with applicable data protection laws.
          </p>
        </section>

        {/* 9. Children's Privacy */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            9. Children&apos;s Privacy
          </h2>
          <p className="text-gray-700">
            Our platform is not intended for children under 16. We do not knowingly
            collect personal information from children. If you believe we have
            collected information from a child, please contact us immediately.
          </p>
        </section>

        {/* 10. Changes to This Policy */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            10. Changes to This Policy
          </h2>
          <p className="text-gray-700">
            We may update this Privacy Policy from time to time. We will notify you
            of significant changes by posting the updated policy on our platform and
            updating the &quot;Last updated&quot; date. Your continued use of the
            platform after changes constitutes acceptance of the updated policy.
          </p>
        </section>

        {/* 11. Contact Us */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#001A33] mb-4">
            11. Contact Us
          </h2>
          <p className="text-gray-700 mb-4">
            If you have any questions or concerns about this Privacy Policy or our
            data practices, please contact us:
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
            Have Privacy Questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Reach out to our team via WhatsApp for any privacy-related concerns.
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
