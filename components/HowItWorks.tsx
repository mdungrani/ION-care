"use client";

import { useState } from "react";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Install the ION Care app",
      description: "Users can download and install the app from Playstore or the Apple App Store to get started instantly.",
      image: "/how_it_works_1.png"
    },
    {
      title: "Book an appointment with your doctor",
      description: "Simply select symptoms, doctors, and specialty and shortlist available doctors on your time as needed. Yeah! Appointment Booked.",
      image: "/how_it_works_2.png"
    },
    {
      title: "ION Care Team will reach your home",
      description: "We verify and confirm your appointment within a few minutes. Before 30 minutes of the appointment time our team will reach your home.",
      image: "/how_it_works_3.png"
    },
    {
      title: "Consultation & Treatment",
      description: "Our team will start your online consultation with our verified senior doctor. Our team and a senior doctor will write a prescription for you and will send you within the app.",
      image: "/how_it_works_4.png"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative z-10" id="how">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1100px]">
        
        {/* Standardized Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 flex flex-col items-center animate-fade-in-up">
          <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
            Seamless Process
            <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            How ION Care Works?
          </h3>
          <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed max-w-2xl">
            Experience world-class healthcare from the comfort of your home in four simple steps. We bring the hospital to you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Left Side: Real Custom Flat Illustration */}
          <div className="w-full flex justify-center order-2 lg:order-1 relative">
            <div className="w-full max-w-[450px] aspect-square relative rounded-3xl overflow-hidden bg-white">
              {steps.map((step, index) => (
                <img 
                  key={index}
                  src={step.image} 
                  alt={step.title}
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${activeStep === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side: Flat Accordion exactly matching screenshot */}
          <div className="flex flex-col gap-2 order-1 lg:order-2">
            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <div key={index} className="flex flex-col">
                  {/* Step Title / Accordion Header */}
                  <div 
                    onClick={() => setActiveStep(index)}
                    className={`
                      w-full cursor-pointer px-5 py-4 transition-all duration-300 rounded-[4px]
                      ${isActive 
                        ? 'bg-primary text-white shadow-md transform -translate-y-0.5' 
                        : 'bg-transparent text-primary border border-transparent hover:bg-gray-50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-[17px]">{index + 1}.</span>
                      <span className="font-bold text-[16px] md:text-[17px] tracking-tight">{step.title}</span>
                    </div>
                  </div>

                  {/* Accordion Content */}
                  <div className={`
                    overflow-hidden transition-all duration-500 ease-in-out pl-12 pr-4
                    ${isActive ? 'max-h-[500px] opacity-100 mt-4 mb-2' : 'max-h-0 opacity-0 mt-0 mb-0'}
                  `}>
                    <p className="text-gray-600 text-[15px] font-medium leading-relaxed">
                      {step.description}
                    </p>

                    {/* App Download Buttons carefully stacked for mobile */}
                    {index === 0 && (
                      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <a href="#" className="flex justify-center items-center gap-2 bg-[#1A1A1A] text-white px-5 py-2.5 rounded-[6px] text-[15px] font-bold hover:bg-[#333] transition-colors shadow-sm">
                          <svg viewBox="0 0 384 512" className="w-4 h-4 fill-white"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9w-" /></svg>
                          App Store
                        </a>
                        <a href="#" className="flex justify-center items-center gap-2 bg-transparent border-[1.5px] border-gray-300 text-gray-800 px-5 py-2.5 rounded-[6px] text-[15px] font-bold hover:bg-gray-50 transition-colors shadow-sm">
                          <svg viewBox="0 0 512 512" className="w-4 h-4 fill-gray-800"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" /></svg>
                          Google Play
                        </a>
                      </div>
                    )}
                  </div>
                  
                  {/* Subtle divider between items if inactive */}
                  {index < steps.length - 1 && !isActive && activeStep !== index + 1 && (
                    <div className="w-[calc(100%-2.5rem)] ml-auto h-[1px] bg-gray-100 my-1"></div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
