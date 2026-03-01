import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { AppProviders } from '@/providers/AppProviders';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AuthModals from '@/components/auth/AuthModals';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.asiabylocals.com'),
  title: {
    default: 'AsiaByLocals - Authentic Local Tours & Cultural Experiences Across Asia | Expert Local Guides',
    template: '%s | AsiaByLocals',
  },
  description: 'Discover authentic local tours and cultural experiences across Asia. Book tours with verified local guides in India, Japan, Thailand, Vietnam, Indonesia, and more. Expert-led cultural experiences, food tours, heritage walks, and immersive travel adventures.',
  keywords: 'Asia tours, local guides Asia, cultural experiences Asia, authentic travel Asia, India tours, Japan tours, Thailand tours, Vietnam tours, Indonesia tours',
  authors: [{ name: 'AsiaByLocals' }],
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    type: 'website',
    siteName: 'AsiaByLocals',
    locale: 'en_US',
    url: 'https://www.asiabylocals.com/',
    title: 'AsiaByLocals - Authentic Local Tours & Cultural Experiences Across Asia',
    description: 'Discover authentic local tours and cultural experiences across Asia. Book tours with verified local guides in India, Japan, Thailand, Vietnam, Indonesia, and more.',
    images: [
      {
        url: '/favicon-96x96-v7.png',
        width: 1200,
        height: 630,
        alt: 'AsiaByLocals - Authentic Travel Experiences in Asia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@asiabylocals',
    creator: '@asiabylocals',
    title: 'AsiaByLocals - Authentic Local Tours & Cultural Experiences Across Asia',
    description: 'Discover authentic local tours and cultural experiences across Asia. Book tours with verified local guides in India, Japan, Thailand, Vietnam, Indonesia, and more.',
    images: ['/favicon-96x96-v7.png'],
  },
  icons: {
    icon: [
      { url: '/favicon-96x96-v7.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-v7.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon-v7.ico',
    apple: '/apple-touch-icon-v7.png',
  },
  manifest: '/site.webmanifest?v=7',
  other: {
    'theme-color': '#10B981',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'apple-mobile-web-app-title': 'AsiaByLocals',
    'geo.region': 'AS',
    'geo.placename': 'Asia',
  },
};

// TravelAgency JSON-LD structured data
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'AsiaByLocals',
  description: 'Authentic local tours and cultural experiences across Asia. Book tours with verified local guides in India, Japan, Thailand, Vietnam, Indonesia, Singapore, Malaysia, Philippines, Cambodia, Myanmar, Sri Lanka, Nepal, and Bangladesh.',
  url: 'https://www.asiabylocals.com',
  logo: 'https://www.asiabylocals.com/logo.png',
  address: { '@type': 'PostalAddress', addressCountry: 'SG' },
  areaServed: [
    'India', 'Japan', 'Thailand', 'Vietnam', 'Indonesia', 'Singapore',
    'Malaysia', 'Philippines', 'Cambodia', 'Myanmar', 'Sri Lanka', 'Nepal', 'Bangladesh',
  ].map(name => ({ '@type': 'Country', name })),
  sameAs: [
    'https://www.facebook.com/asiabylocals',
    'https://www.instagram.com/asiabylocals',
    'https://twitter.com/asiabylocals',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${plusJakarta.variable} font-[family-name:var(--font-plus-jakarta)] antialiased`}>
        {/* Razorpay checkout script */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
        <AppProviders>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <AuthModals />
        </AppProviders>
      </body>
    </html>
  );
}
