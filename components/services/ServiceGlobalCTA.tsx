"use client";

import { useModal } from "@/components/providers/ModalProvider";

export default function ServiceGlobalCTA({ title }: { title?: string }) {
  const { openModal } = useModal();

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6">
      <button
        onClick={() => openModal(title ? `${title} Booking` : 'General Service Booking')}
        className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-primary-dark transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1 text-lg"
      >
        Book Appointment instantly
      </button>
      <a
        href="tel:+919099379937"
        className="w-full sm:w-auto bg-white border-[2px] border-gray-200 text-gray-700 px-10 py-4 rounded-full font-bold hover:bg-gray-50 transition-colors text-lg inline-flex items-center justify-center gap-2"
      >
        Call Clinic
      </a>
    </div>
  );
}
