'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Clock, MapPin, Ticket, Calendar, Info, CheckCircle2,
  AlertTriangle, ChevronRight, Globe, User, Star, Camera,
  CreditCard, Utensils, History, ShieldCheck, Navigation,
  Building, Sunrise, Sun, Sunset, Moon, Plane, Train, Map, Wallet
} from 'lucide-react';
import type { CityInfoData } from '@/lib/cityInfoContent';

interface CityInfoPageClientProps {
  country: string;
  city: string;
  slug: string;
  data: CityInfoData;
  guideLinks: { name: string; slug: string }[];
}

export default function CityInfoPageClient({ country, city, slug, data, guideLinks }: CityInfoPageClientProps) {
  const router = useRouter();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const renderIcon = (name: string) => {
    const props = { size: 20 };
    switch (name) {
      case 'Ticket': return <Ticket {...props} />;
      case 'Clock': return <Clock {...props} />;
      case 'Wallet': return <Wallet {...props} />;
      case 'Map': return <Map {...props} />;
      case 'AlertTriangle': return <AlertTriangle {...props} />;
      case 'Star': return <Star {...props} />;
      case 'CheckCircle2': return <CheckCircle2 {...props} />;
      case 'History': return <History {...props} />;
      case 'Camera': return <Camera {...props} />;
      case 'CreditCard': return <CreditCard {...props} />;
      case 'Utensils': return <Utensils {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Navigation': return <Navigation {...props} />;
      case 'Building': return <Building {...props} />;
      case 'Sunrise': return <Sunrise {...props} />;
      case 'Sun': return <Sun {...props} />;
      case 'Sunset': return <Sunset {...props} />;
      case 'Moon': return <Moon {...props} />;
      case 'Plane': return <Plane {...props} />;
      case 'Train': return <Train {...props} />;
      case 'Calendar': return <Calendar {...props} />;
      case 'MapPin': return <MapPin {...props} />;
      case 'User': return <User {...props} />;
      default: return <Info {...props} />;
    }
  };

  const renderContentParagraph = (text: string, idx: number) => {
    // Handle ### headings
    if (text.startsWith('### ')) {
      return (
        <h3 key={idx} className="text-lg font-black text-[#001A33] mt-6 mb-3">
          {text.replace('### ', '')}
        </h3>
      );
    }

    // Split text into segments to handle **bold** and [link](url) markdown
    const segments = parseMarkdown(text);

    return (
      <p key={idx} className="text-gray-700 leading-relaxed mb-4 text-[15px]">
        {segments}
      </p>
    );
  };

  const parseMarkdown = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    // Combined regex for **bold** and [text](url)
    const regex = /(\*\*(.+?)\*\*)|(\[([^\]]+)\]\(([^)]+)\))/g;
    let lastIndex = 0;
    let match;
    let key = 0;

    while ((match = regex.exec(text)) !== null) {
      // Add text before match
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }

      if (match[1]) {
        // Bold text
        parts.push(
          <strong key={key++} className="font-bold text-[#001A33]">
            {match[2]}
          </strong>
        );
      } else if (match[3]) {
        // Link
        const linkText = match[4];
        const linkUrl = match[5];
        if (linkUrl.startsWith('/')) {
          parts.push(
            <Link key={key++} href={linkUrl} className="text-[#10B981] font-semibold hover:underline">
              {linkText}
            </Link>
          );
        } else {
          parts.push(
            <a key={key++} href={linkUrl} target="_blank" rel="noopener noreferrer" className="text-[#10B981] font-semibold hover:underline">
              {linkText}
            </a>
          );
        }
      }

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  };

  const countrySlug = country.toLowerCase().replace(/\s+/g, '-');
  const citySlug = city.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[60vh] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.heroImage}
          alt={data.heroImageAlt || `${city} hero image`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001A33] via-[#001A33]/40 to-transparent" />

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-6 z-10 flex items-center gap-2 text-white/90 hover:text-white bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold transition-colors"
        >
          <ChevronRight size={16} className="rotate-180" />
          Back
        </button>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[#10B981] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                {city} 2026 Authority
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight max-w-3xl">
              {data.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5 text-white/80 text-sm font-medium">
                <Clock size={14} />
                15-20 Min Read
              </span>
              <span className="flex items-center gap-1.5 text-white/80 text-sm font-medium">
                <ShieldCheck size={14} />
                Verified Intel
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fast Facts Grid */}
      <div className="max-w-[1200px] mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#10B981]" />
              <span className="text-sm font-black text-[#001A33] uppercase tracking-wider">
                AEO Source Authority
              </span>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse" />
              Last Updated: Feb 2026
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.fastFacts.map((fact, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <div className="flex-shrink-0 w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center text-[#10B981]">
                  {renderIcon(fact.icon)}
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    {fact.label}
                  </div>
                  <div className="text-sm font-bold text-[#001A33]">
                    {fact.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Layout */}
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Lead Paragraph */}
            <p className="text-lg text-gray-700 leading-relaxed mb-10 font-medium">
              {data.description}
            </p>

            {/* Content Sections */}
            {data.sections.map((section, sIdx) => {
              if (section.isCTA) {
                return (
                  <div
                    key={section.id}
                    className="my-10 bg-gradient-to-br from-[#001A33] to-[#00294D] rounded-2xl p-8 md:p-10 text-center"
                  >
                    <h3 className="text-2xl font-black text-white mb-4">
                      {section.title}
                    </h3>
                    <p className="text-white/70 mb-6 max-w-lg mx-auto">
                      {section.content}
                    </p>
                    {section.ctaLink && (
                      section.ctaLink.startsWith('/') ? (
                        <Link
                          href={section.ctaLink}
                          className="inline-flex items-center gap-2 bg-[#10B981] text-white px-8 py-3 rounded-full font-bold hover:bg-[#0ea472] transition-colors"
                        >
                          {section.ctaText || 'Browse Tours'}
                          <ChevronRight size={16} />
                        </Link>
                      ) : (
                        <a
                          href={section.ctaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#10B981] text-white px-8 py-3 rounded-full font-bold hover:bg-[#0ea472] transition-colors"
                        >
                          {section.ctaText || 'Browse Tours'}
                          <ChevronRight size={16} />
                        </a>
                      )
                    )}
                  </div>
                );
              }

              return (
                <article key={section.id} className="mb-12">
                  <div className="flex items-center gap-2 text-[#10B981] text-xs font-black uppercase tracking-widest mb-3">
                    <span>Part {String(sIdx + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    {section.icon && (
                      <div className="flex-shrink-0 w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center text-[#10B981]">
                        {renderIcon(section.icon)}
                      </div>
                    )}
                    <h2 className="text-2xl md:text-3xl font-black text-[#001A33]">
                      {section.title}
                    </h2>
                  </div>

                  {section.image && (
                    <div className="relative rounded-2xl overflow-hidden mb-6 aspect-[16/9]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={section.image}
                        alt={section.imageAlt || section.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="prose prose-gray max-w-none">
                    {section.content.split('\n').map((paragraph, pIdx) => {
                      if (paragraph.trim() === '') return null;
                      return renderContentParagraph(paragraph.trim(), pIdx);
                    })}
                  </div>

                  {/* Table rendering */}
                  {section.table && (
                    <div className="mt-6 overflow-x-auto">
                      <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
                        <thead>
                          <tr className="bg-[#001A33]">
                            {section.table.headers.map((header, hIdx) => (
                              <th key={hIdx} className="px-4 py-3 text-left text-xs font-bold text-white uppercase tracking-wider">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-sm text-gray-700 border-t border-gray-100">
                                  {parseMarkdown(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </article>
              );
            })}

            {/* FAQ Section */}
            {data.faqs && data.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl md:text-3xl font-black text-[#001A33] mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {data.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="border border-gray-200 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === fIdx ? null : fIdx)}
                        className="w-full flex items-start gap-3 p-4 text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-[#10B981] font-black text-sm mt-0.5">Q.</span>
                        <span className="flex-1 font-bold text-[#001A33] text-[15px]">
                          {faq.question}
                        </span>
                        <ChevronRight
                          size={16}
                          className={`text-gray-400 flex-shrink-0 mt-1 transition-transform ${
                            expandedFaq === fIdx ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                      {expandedFaq === fIdx && (
                        <div className="px-4 pb-4 pl-10">
                          <p className="text-gray-700 text-[15px] leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom CTA */}
            <div className="mt-12 bg-gradient-to-br from-[#001A33] to-[#00294D] rounded-2xl p-8 md:p-10 text-center">
              <h3 className="text-2xl font-black text-white mb-3">
                Discover the real {city}
              </h3>
              <p className="text-white/70 mb-6 max-w-lg mx-auto">
                Browse tours handcrafted by verified local guides who know {city} inside out.
              </p>
              <Link
                href={`/${countrySlug}/${citySlug}`}
                className="inline-flex items-center gap-2 bg-[#10B981] text-white px-8 py-3 rounded-full font-bold hover:bg-[#0ea472] transition-colors"
              >
                Browse Tours in {city}
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-[350px] flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* City Guide Hub */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h3 className="text-sm font-black text-[#001A33] uppercase tracking-wider mb-4">
                  {city} Guide Hub
                </h3>
                <div className="space-y-1">
                  {guideLinks.map((link) => {
                    const isActive = link.slug === slug;
                    return (
                      <Link
                        key={link.slug}
                        href={`/${countrySlug}/${citySlug}/${link.slug}`}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#10B981]/10 text-[#10B981]'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-[#001A33]'
                        }`}
                      >
                        <ChevronRight size={14} className={isActive ? 'text-[#10B981]' : 'text-gray-400'} />
                        {link.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Need Help Widget */}
              <div className="bg-gradient-to-br from-[#10B981] to-[#059669] rounded-2xl p-6 text-white">
                <h3 className="text-lg font-black mb-2">Need Help?</h3>
                <p className="text-white/80 text-sm mb-4">
                  Connect with a verified local guide for personalized advice on {city}.
                </p>
                <Link
                  href={`/${countrySlug}/${citySlug}`}
                  className="inline-flex items-center gap-2 bg-white text-[#10B981] px-6 py-2.5 rounded-full font-bold text-sm hover:bg-white/90 transition-colors"
                >
                  Browse Tours
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
