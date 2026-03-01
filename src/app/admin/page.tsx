'use client';

import { useState, useEffect } from 'react';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const admin = localStorage.getItem('admin');
    if (admin) {
      const parsed = JSON.parse(admin);
      if (parsed.authenticated) setIsLoggedIn(true);
    }
  }, []);

  if (!isLoggedIn) {
    return <AdminLogin onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return <AdminDashboard onLogout={() => {
    localStorage.removeItem('admin');
    setIsLoggedIn(false);
  }} />;
}
