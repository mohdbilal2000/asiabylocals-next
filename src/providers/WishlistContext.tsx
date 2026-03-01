'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface WishlistContextType {
  wishlist: any[];
  addToWishlist: (tour: any) => void;
  removeFromWishlist: (tourId: string | number) => void;
  isInWishlist: (tourId: string | number) => boolean;
  showWishlistModal: boolean;
  setShowWishlistModal: (show: boolean) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [showWishlistModal, setShowWishlistModal] = useState(false);
  const [pendingTour, setPendingTour] = useState<any>(null);
  const { user, setShowTouristLogin } = useAuth();

  // Load wishlist from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wishlist');
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Persist wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add pending tour after login
  useEffect(() => {
    if (user && user.type === 'tourist' && pendingTour) {
      setWishlist(prev => {
        const exists = prev.some(t => t.id === pendingTour.id);
        if (exists) return prev;
        return [...prev, pendingTour];
      });
      setPendingTour(null);
    }
  }, [user, pendingTour]);

  const addToWishlist = useCallback((tour: any) => {
    if (!user || user.type !== 'tourist') {
      setPendingTour(tour);
      setShowTouristLogin(true);
      return;
    }
    setWishlist(prev => {
      const exists = prev.some(t => t.id === tour.id);
      if (exists) return prev;
      return [...prev, tour];
    });
  }, [user, setShowTouristLogin]);

  const removeFromWishlist = useCallback((tourId: string | number) => {
    setWishlist(prev => prev.filter(t => t.id !== tourId));
  }, []);

  const isInWishlist = useCallback((tourId: string | number) => {
    return wishlist.some(t => t.id === tourId);
  }, [wishlist]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        showWishlistModal,
        setShowWishlistModal,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
