"use client";

import { useModal } from "./providers/ModalProvider";
import ContactForm from "./ContactForm";
import { X } from "lucide-react";
import { useEffect } from "react";

export default function BookingModal() {
  const { isOpen, serviceContext, closeModal } = useModal();

  // Prevent scrolling on the body when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" 
        onClick={closeModal}
        aria-hidden="true"
      />
      
      {/* Modal Dialog */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar animate-fade-in-up">
        
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-5 flex justify-between items-center z-10">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
              {serviceContext.includes("Appointment") || serviceContext.includes("Checkup") 
                ? serviceContext 
                : `Book Consultation: ${serviceContext}`}
            </h3>
            <p className="text-sm font-medium text-gray-500 mt-1">Please provide your details below.</p>
          </div>
          
          <button 
            onClick={closeModal}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body containing the shared form */}
        <div className="p-6 sm:p-8">
            <ContactForm 
                sourceContext={serviceContext} 
                onSuccess={() => setTimeout(() => closeModal(), 3000)} 
            />
        </div>

      </div>
    </div>
  );
}
