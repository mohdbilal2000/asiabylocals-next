import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow images from external sources used in tour listings and city pages
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.cloudinary.com',
        pathname: '/**',
      },
    ],
  },

  // Suppress the turbopack workspace root warning
  turbopack: {
    root: __dirname,
  },

  // Headers for security and SEO
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },

  // Redirects for SEO continuity (preserve old SPA routes)
  async redirects() {
    return [
      // Ensure www → non-www or vice versa is handled at DNS/Vercel level
      // These are app-level redirects for any old bookmarked URLs
    ];
  },
};

export default nextConfig;
