'use client';

import { ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { WishlistProvider } from './WishlistContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <WishlistProvider>
        {children}
      </WishlistProvider>
    </AuthProvider>
  );
}
