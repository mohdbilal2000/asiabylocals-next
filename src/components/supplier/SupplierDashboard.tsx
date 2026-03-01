'use client';

import { LogOut, ExternalLink } from 'lucide-react';

interface SupplierDashboardProps {
  supplier?: any;
  onLogout: () => void;
}

export default function SupplierDashboard({ onLogout }: SupplierDashboardProps) {
  const handleLogout = () => {
    localStorage.removeItem('supplier');
    onLogout();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#001A33] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#10B981] rounded-full flex items-center justify-center font-black text-sm">
            S
          </div>
          <span className="font-black text-lg">Supplier Dashboard</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors font-semibold text-sm"
        >
          <LogOut size={16} />
          Log Out
        </button>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12">
          <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ExternalLink size={28} className="text-[#10B981]" />
          </div>
          <h1 className="text-2xl font-black text-[#001A33] mb-4">
            Welcome to Your Supplier Dashboard
          </h1>
          <p className="text-gray-500 font-medium mb-8 max-w-md mx-auto">
            Manage your tours, view bookings, and update your profile through your account.
          </p>
          <p className="text-sm text-gray-400">
            Full dashboard coming soon on this platform.
          </p>
        </div>
      </div>
    </div>
  );
}
