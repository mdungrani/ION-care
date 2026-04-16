"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface ContactFormProps {
  sourceContext?: string;
  onSuccess?: () => void;
}

export default function ContactForm({ sourceContext = "General Inquiry", onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    description: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Please tell us how we can help";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === "phone") {
      const numbersOnly = value.replace(/\D/g, "");
      
      if (numbersOnly.length !== value.length) {
        setErrors(prev => ({ ...prev, phone: "Please enter digits only" }));
      } else if (numbersOnly.length > 10) {
        setErrors(prev => ({ ...prev, phone: "Phone number cannot exceed 10 digits" }));
        return;
      } else if (errors.phone) {
        setErrors(prev => ({ ...prev, phone: "" }));
      }
      
      setFormData(prev => ({ ...prev, phone: numbersOnly }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (!value.trim()) return;

    const newErrors = { ...errors };
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (name === "phone" && value.replace(/\D/g, "").length !== 10) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }
    if (name === "description" && value.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      await fetch("https://formsubmit.co/ajax/manzisakariya@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
            message: formData.description,
            _subject: `ION care new appointment - ${formData.firstName} ${formData.lastName} [${sourceContext}]`,
            _template: "table",
            source: sourceContext 
        })
      });
      
      setIsSubmitting(false);
      setShowToast(true);

      if (onSuccess) {
          onSuccess();
      }

      // Automatically hide the notification and clear form after 5 seconds
      setTimeout(() => {
        setShowToast(false);
        setFormData({ firstName: "", lastName: "", email: "", phone: "", description: "" });
      }, 5000);

    } catch (error) {
      console.error("Error sending message:", error);
      setIsSubmitting(false);
      alert("There was an error sending your message. Please try again or call us.");
    }
  };

  return (
    <div className="relative w-full">
      {/* Toast Notification */}
      <div className={`fixed top-24 right-4 md:right-8 z-50 transition-all duration-500 ease-out transform ${showToast ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}>
        <div className="bg-white border-l-4 border-green-500 shadow-2xl rounded-r-xl p-4 md:p-6 flex items-start gap-4 max-w-sm">
          <div className="bg-green-50 rounded-full p-1 shrink-0">
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          </div>
          <div>
            <h4 className="text-gray-900 font-bold text-lg leading-none mb-2">Message Sent Successfully!</h4>
            <p className="text-sm text-gray-600 font-medium leading-snug">
              Thank you for reaching out to ION Care. We have received your information and will contact you shortly.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="w-full relative">
            <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-5 py-4 bg-gray-50 border ${errors.firstName ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-primary focus:border-primary'} rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all font-medium text-gray-900 placeholder-gray-400 shadow-sm`}
              placeholder="e.g. John"
            />
            {errors.firstName && <p className="text-red-500 text-xs font-bold mt-2 absolute -bottom-5 left-1 animate-slide-down-fade">{errors.firstName}</p>}
          </div>

          <div className="w-full relative">
            <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-5 py-4 bg-gray-50 border ${errors.lastName ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-primary focus:border-primary'} rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all font-medium text-gray-900 placeholder-gray-400 shadow-sm`}
              placeholder="e.g. Doe"
            />
            {errors.lastName && <p className="text-red-500 text-xs font-bold mt-2 absolute -bottom-5 left-1 animate-slide-down-fade">{errors.lastName}</p>}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 mt-1">
          <div className="w-full relative">
            <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-5 py-4 bg-gray-50 border ${errors.email ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-primary focus:border-primary'} rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all font-medium text-gray-900 placeholder-gray-400 shadow-sm`}
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-red-500 text-xs font-bold mt-2 absolute -bottom-5 left-1 animate-slide-down-fade">{errors.email}</p>}
          </div>

          <div className="w-full relative">
            <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-5 py-4 bg-gray-50 border ${errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-primary focus:border-primary'} rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all font-medium text-gray-900 placeholder-gray-400 shadow-sm`}
              placeholder="(555) 000-0000"
            />
            {errors.phone && <p className="text-red-500 text-xs font-bold mt-2 absolute -bottom-5 left-1 animate-slide-down-fade">{errors.phone}</p>}
          </div>
        </div>

        <div className="w-full relative mt-1">
          <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-2">How can we help you?</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-5 py-4 bg-gray-50 border ${errors.description ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-primary focus:border-primary'} rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all font-medium resize-none text-gray-900 placeholder-gray-400 shadow-sm`}
            placeholder="Briefly describe your symptoms, location, or reason for inquiry..."
          ></textarea>
          {errors.description && <p className="text-red-500 text-xs font-bold mt-2 absolute -bottom-5 left-1 animate-slide-down-fade">{errors.description}</p>}
        </div>

        <div className="mt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-white font-bold text-lg py-4.5 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-xl hover:shadow-primary/30 flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-[spin_0.8s_linear_infinite]"></div>
                Sending Message...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center font-medium mt-1">
          By submitting this form, you agree to our privacy policy regarding electronic health information.
        </p>
      </form>
    </div>
  );
}
