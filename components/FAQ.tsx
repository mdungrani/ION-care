"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How to book an appointment?",
    answer: "First you need to download our ION Care patient app. After login, you can select particular symptoms, specialities, or doctors and book an appointment slot as you need."
  },
  {
    question: "What is the support contact details?",
    answer: "Have questions about your health? Find answers to all your health queries on support@ioncare.in or +91 90993 79937."
  },
  {
    question: "What services do we offer?",
    answer: "Our main services are general illness, health check-ups, physiotherapy, maternity & baby support, garbha sanskar, elderly care, diet & nutrition, nursing care etc."
  },
  {
    question: "How will our team reach your home?",
    answer: "After booking your appointment, our team will call you to confirm, and our team will reach your home 30 minutes before the scheduled appointment time on that date."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gray-50 relative z-10" id="faq">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 animate-fade-in-up">
           <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center justify-center gap-3">
             <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
             Help & FAQ
             <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
           </h2>
           <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
             Common Questions
           </h3>
           <p className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
             Everything you need to know about our seamless home healthcare services. Can&apos;t find the answer? Reach out to our support team.
           </p>
        </div>

        {/* Accordion Container */}
        <div className="flex flex-col gap-4 animate-fade-in-up animation-delay-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index}
                className={`bg-white border rounded-[1.5rem] overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'border-primary/30 shadow-[0_15px_40px_rgba(87,68,151,0.08)] scale-[1.01] z-10 relative' : 'border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-md'}`}
              >
                <button
                  className="w-full text-left px-6 py-6 md:px-8 md:py-7 flex items-center justify-between gap-4 focus:outline-none group"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className={`font-bold text-lg md:text-xl transition-colors duration-300 pr-8 ${isOpen ? 'text-primary' : 'text-gray-900 group-hover:text-primary'}`}>
                    {faq.question}
                  </span>
                  
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-primary text-white shadow-md' : 'bg-gray-50 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>

                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-6 pt-0 md:px-8 md:pb-8 md:pt-0">
                    <p className="text-gray-600 font-medium leading-relaxed text-base md:text-lg border-t border-gray-50 pt-6">
                       {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
