'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Globe, User, ChevronRight, X } from 'lucide-react';
import { CITIES } from '@/lib/constants';
import { getCityUrl } from '@/lib/cityUrls';
import { useAuth } from '@/providers/AuthContext';

const INSPIRATION_CITIES = [
  { name: 'Tokyo', image: '/tokyo-hero.jpg' },
  { name: 'Kyoto', image: '/kyoto-hero.jpg' },
  { name: 'Osaka', image: '/osaka-hero.jpg' },
  { name: 'Bangkok', image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=200' },
  { name: 'Dubai', image: '/dubai-hero.jpg' },
  { name: 'Singapore', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=200' },
  { name: 'Seoul', image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&q=80&w=200' },
  { name: 'Hong Kong', image: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&q=80&w=200' },
  { name: 'Kuala Lumpur', image: '/kuala-lumpur-hero.jpg' },
  { name: 'Taipei', image: '/taipei-hero.jpg' },
  { name: 'Bali', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=200' },
  { name: 'Agra', image: '/agra-hero.jpg' },
  { name: 'Mumbai', image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&q=80&w=200' },
  { name: 'Delhi', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=200' },
  { name: 'Hanoi', image: '/hanoi-hero.jpg' },
  { name: 'Ho Chi Minh City', image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&q=80&w=200' },
  { name: 'Chiang Mai', image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=200' },
  { name: 'Phuket', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&q=80&w=200' },
  { name: 'Kathmandu', image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=200' },
];

export default function Header() {
  const router = useRouter();
  const { setShowProfileModal } = useAuth();
  const [showMobilePlacesDropdown, setShowMobilePlacesDropdown] = useState(false);
  const [showMobileInspirationDropdown, setShowMobileInspirationDropdown] = useState(false);

  return (
    <>
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="w-full h-24 sm:h-28 md:h-32 flex items-center justify-between px-3 sm:px-4 md:px-6">
          <div className="flex items-center gap-3 h-full">
            {/* Logo */}
            <Link href="/" className="cursor-pointer">
              <img
                src="/logo.png"
                alt="Asia By Locals"
                className="w-auto object-contain"
                style={{ height: '120px', maxHeight: '120px' }}
              />
            </Link>

            {/* Nav Links - Desktop */}
            <nav className="hidden lg:flex items-center gap-6 text-[14px] font-semibold text-[#001A33]">
              {/* Places to see dropdown */}
              <div className="relative flex items-center gap-1 cursor-pointer hover:text-[#10B981] group/places">
                Places to see <ChevronRight size={14} className="rotate-90 group-hover/places:rotate-[270deg] transition-transform duration-150" />
                <div className="absolute top-full left-0 pt-2 z-50 opacity-0 -translate-y-2 pointer-events-none group-hover/places:opacity-100 group-hover/places:translate-y-0 group-hover/places:pointer-events-auto transition-[opacity,transform] duration-100 ease-out">
                  <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-4 xl:p-5 w-[90vw] max-w-[800px] max-h-[70vh] overflow-y-auto no-scrollbar">
                    <div className="grid grid-cols-3 gap-1">
                      {CITIES.map((city) => {
                        const url = getCityUrl(city.name, city.id);
                        return (
                          <div key={city.id}>
                            <Link
                              href={url}
                              className="flex items-center gap-3 hover:bg-[#10B981]/10 p-2 rounded-lg group/item"
                            >
                              <img
                                src={city.image}
                                alt={`${city.name} tours and cultural experiences`}
                                className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="font-bold text-[#001A33] text-sm group-hover/item:text-[#10B981]">{city.name} Tours</div>
                                <div className="text-gray-400 text-xs">{city.localAngle}</div>
                              </div>
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Trip inspiration dropdown */}
              <div className="relative flex items-center gap-1 cursor-pointer hover:text-[#10B981] group/inspiration">
                Trip inspiration <ChevronRight size={14} className="rotate-90 group-hover/inspiration:rotate-[270deg] transition-transform duration-150" />
                <div className="absolute top-full left-0 pt-2 z-50 opacity-0 -translate-y-2 pointer-events-none group-hover/inspiration:opacity-100 group-hover/inspiration:translate-y-0 group-hover/inspiration:pointer-events-auto transition-[opacity,transform] duration-100 ease-out">
                  <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-4 w-[90vw] max-w-[750px]">
                    <div className="flex gap-6">
                      <div className="flex-shrink-0 w-[140px]">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></div>
                          <h3 className="font-bold text-[#001A33] text-sm">City guides</h3>
                        </div>
                        <p className="text-gray-500 text-xs mb-4">Explore all</p>
                      </div>
                      <div className="flex-1 grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto no-scrollbar">
                        {INSPIRATION_CITIES.map((city, idx) => (
                          <div key={idx} className="flex flex-col items-center gap-1.5 cursor-pointer p-1.5 rounded-lg hover:bg-[#10B981]/10 group/guide">
                            <img src={city.image} alt={city.name} className="w-12 h-12 rounded-full object-cover" />
                            <div className="font-semibold text-[#001A33] text-[10px] text-center leading-tight group-hover/guide:text-[#10B981]">{city.name} Travel Guide</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-200">
                      <div className="flex items-center gap-2 text-[#001A33] font-semibold cursor-pointer hover:text-[#10B981] text-xs underline">
                        Explore all <ChevronRight size={14} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 text-[13px] font-semibold text-[#001A33]">
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5">
              <button className="flex flex-col items-center gap-0.5 sm:gap-1 hover:text-[#10B981] p-1.5 sm:p-2 min-w-[44px] min-h-[44px] justify-center">
                <Globe size={18} className="sm:w-5 sm:h-5" />
                <span className="hidden lg:block text-[11px]">EN/USD</span>
              </button>
              <button
                onClick={() => setShowProfileModal(true)}
                className="flex flex-col items-center gap-0.5 sm:gap-1 hover:text-[#10B981] p-1.5 sm:p-2 min-w-[44px] min-h-[44px] justify-center"
              >
                <User size={18} className="sm:w-5 sm:h-5" />
                <span className="hidden lg:block text-[11px]">Profile</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Bar */}
      <div className="lg:hidden sticky top-[72px] sm:top-[82px] md:top-[92px] z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 px-3 sm:px-4 pt-3 pb-2">
          <button
            onClick={() => {
              setShowMobilePlacesDropdown(!showMobilePlacesDropdown);
              setShowMobileInspirationDropdown(false);
            }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              showMobilePlacesDropdown ? 'bg-[#10B981] text-white' : 'bg-gray-100 text-[#001A33] hover:bg-gray-200'
            }`}
          >
            <span>Places to see</span>
            <ChevronRight size={14} className={`transition-transform ${showMobilePlacesDropdown ? 'rotate-90' : 'rotate-0'}`} />
          </button>

          <button
            onClick={() => {
              setShowMobileInspirationDropdown(!showMobileInspirationDropdown);
              setShowMobilePlacesDropdown(false);
            }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              showMobileInspirationDropdown ? 'bg-[#10B981] text-white' : 'bg-gray-100 text-[#001A33] hover:bg-gray-200'
            }`}
          >
            <span>Trip inspiration</span>
            <ChevronRight size={14} className={`transition-transform ${showMobileInspirationDropdown ? 'rotate-90' : 'rotate-0'}`} />
          </button>
        </div>

        {/* City Chips Row - Hidden on small mobile */}
        <div className="hidden md:block px-3 sm:px-4 pb-3 overflow-x-auto scroll-smooth scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
          <div className="flex items-center gap-2 min-w-max">
            {CITIES.slice(0, 12).map((city) => {
              const url = getCityUrl(city.name, city.id);
              return (
                <Link
                  key={city.id}
                  href={url}
                  className="flex-shrink-0 px-4 py-1.5 rounded-full border border-gray-200 bg-white text-[#001A33] text-sm font-medium hover:border-[#10B981] hover:text-[#10B981] active:scale-95 transition-all whitespace-nowrap"
                >
                  {city.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Places Dropdown */}
        {showMobilePlacesDropdown && (
          <>
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 top-[72px] sm:top-[82px] md:top-[92px]" onClick={() => setShowMobilePlacesDropdown(false)} />
            <div className="absolute left-0 right-0 bg-white z-50 shadow-xl max-h-[60vh] overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-2">
                {CITIES.map((city) => {
                  const url = getCityUrl(city.name, city.id);
                  return (
                    <Link
                      key={city.id}
                      href={url}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-[#10B981]/10"
                      onClick={() => setShowMobilePlacesDropdown(false)}
                    >
                      <img src={city.image} alt={city.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                      <div>
                        <div className="font-bold text-[#001A33] text-xs">{city.name}</div>
                        <div className="text-gray-400 text-[10px]">{city.localAngle}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Mobile Inspiration Dropdown */}
        {showMobileInspirationDropdown && (
          <>
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 top-[72px] sm:top-[82px] md:top-[92px]" onClick={() => setShowMobileInspirationDropdown(false)} />
            <div className="absolute left-0 right-0 bg-white z-50 shadow-xl max-h-[60vh] overflow-y-auto p-4">
              <div className="grid grid-cols-3 gap-3">
                {INSPIRATION_CITIES.map((city, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5 cursor-pointer p-1.5 rounded-lg hover:bg-[#10B981]/10">
                    <img src={city.image} alt={city.name} className="w-12 h-12 rounded-full object-cover" />
                    <div className="font-semibold text-[#001A33] text-[10px] text-center leading-tight">{city.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
