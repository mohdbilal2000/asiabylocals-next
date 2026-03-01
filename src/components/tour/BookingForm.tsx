'use client';

import { useState } from 'react';
import { X, User, Mail, Phone, Loader2 } from 'lucide-react';

interface BookingFormProps {
  tourTitle: string;
  bookingDate: string;
  guests: number;
  totalAmount: number;
  currency: string;
  onSubmit: (data: { fullName: string; email: string; phoneNumber: string }) => void;
  onClose: () => void;
  isSubmitting: boolean;
}

export default function BookingForm({
  tourTitle,
  bookingDate,
  guests,
  totalAmount,
  currency,
  onSubmit,
  onClose,
  isSubmitting,
}: BookingFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const currencySymbol = currency === 'INR' ? '\u20B9' : '$';

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email address';
    if (!phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ fullName: fullName.trim(), email: email.trim(), phoneNumber: phoneNumber.trim() });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-black text-[#001A33]">Complete Your Booking</h2>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Booking Summary */}
        <div className="px-6 pt-4 pb-2">
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <h3 className="font-bold text-[#001A33] text-sm mb-2">{tourTitle}</h3>
            <div className="grid grid-cols-3 gap-2 text-xs text-gray-500 font-medium">
              <div>
                <span className="block text-gray-400">Date</span>
                <span className="text-[#001A33] font-bold">
                  {new Date(bookingDate).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <div>
                <span className="block text-gray-400">Guests</span>
                <span className="text-[#001A33] font-bold">{guests}</span>
              </div>
              <div>
                <span className="block text-gray-400">Total</span>
                <span className="text-[#10B981] font-black">{currencySymbol}{totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
          <div>
            <label className="text-sm font-bold text-[#001A33] mb-1 block">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981] ${errors.fullName ? 'border-red-400' : 'border-gray-200'}`}
                disabled={isSubmitting}
              />
            </div>
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label className="text-sm font-bold text-[#001A33] mb-1 block">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981] ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                disabled={isSubmitting}
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="text-sm font-bold text-[#001A33] mb-1 block">Phone Number</label>
            <div className="relative">
              <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter your phone number"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg text-sm font-medium focus:outline-none focus:border-[#10B981] ${errors.phoneNumber ? 'border-red-400' : 'border-gray-200'}`}
                disabled={isSubmitting}
              />
            </div>
            {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-black py-3 rounded-xl text-base transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Processing...
              </>
            ) : (
              `Pay ${currencySymbol}${totalAmount.toLocaleString()}`
            )}
          </button>

          <p className="text-xs text-gray-400 text-center font-medium">
            You will be redirected to Razorpay for secure payment processing.
          </p>
        </form>
      </div>
    </div>
  );
}
