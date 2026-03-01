'use client';

interface TourCreationFormProps {
  supplierId: string;
  supplierEmail?: string;
  supplierPhone?: string;
  supplierWhatsApp?: string;
  tour?: any;
  onClose: () => void;
  onSuccess: () => void;
  onProfileRequired?: () => void;
}

export default function TourCreationForm({ onClose }: TourCreationFormProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
        <h2 className="text-xl font-black text-[#001A33] mb-4">Tour Creation</h2>
        <p className="text-gray-500 mb-6">Full tour creation form coming soon.</p>
        <button
          onClick={onClose}
          className="bg-[#10B981] text-white font-black px-6 py-2 rounded-lg hover:bg-[#059669] transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
