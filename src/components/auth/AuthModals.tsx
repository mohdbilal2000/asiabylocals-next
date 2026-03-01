'use client';

import { useAuth } from '@/providers/AuthContext';
import { useWishlist } from '@/providers/WishlistContext';
import TouristLogin from './TouristLogin';
import TouristSignup from './TouristSignup';
import WishlistModal from './WishlistModal';

export default function AuthModals() {
  const {
    user,
    login,
    showTouristLogin,
    setShowTouristLogin,
    showTouristSignup,
    setShowTouristSignup,
  } = useAuth();

  const { showWishlistModal, setShowWishlistModal } = useWishlist();

  const handleLoginSuccess = (userData: any) => {
    login({ ...userData, type: 'tourist' });
    setShowTouristLogin(false);
  };

  const handleSignupSuccess = (userData: any) => {
    login({ ...userData, type: 'tourist' });
    setShowTouristSignup(false);
  };

  return (
    <>
      {showTouristLogin && (
        <TouristLogin
          onClose={() => setShowTouristLogin(false)}
          onLoginSuccess={handleLoginSuccess}
          onSwitchToSignup={() => {
            setShowTouristLogin(false);
            setShowTouristSignup(true);
          }}
        />
      )}

      {showTouristSignup && (
        <TouristSignup
          onClose={() => setShowTouristSignup(false)}
          onSignupSuccess={handleSignupSuccess}
          onSwitchToLogin={() => {
            setShowTouristSignup(false);
            setShowTouristLogin(true);
          }}
        />
      )}

      {showWishlistModal && (
        <WishlistModal onClose={() => setShowWishlistModal(false)} />
      )}
    </>
  );
}
