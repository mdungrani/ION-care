"use client";

import Image from "next/image";
import { ArrowRight, Video, Calendar, ArrowUpRight, Star, Shield, Clock } from "lucide-react";
import { useModal } from "./providers/ModalProvider";

export default function Hero() {
  const { openModal } = useModal();
  return (
    <div className="relative pt-16 pb-16 md:pt-24 md:pb-24 z-10 w-full overflow-hidden">
      {/* Fixed Background Image for Parallax Effect */}
      <div className="fixed top-0 left-0 w-full h-[100vh] z-0 bg-primary-dark overflow-hidden pointer-events-none">
        <Image
          src="/hospital_hero.png"
          alt="Modern Hospital Facade"
          fill
          className="object-cover opacity-60"
          priority
        />
        {/* Advanced gradient overlay for stunning contrast */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark via-primary-dark/80 to-transparent mix-blend-multiply" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Text & Primary Actions */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col animate-fade-in-up">

            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md w-max mb-6 shadow-sm">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white text-xs font-bold tracking-wide uppercase">Compassionate patient care</span>
            </div>

            <h1 className="text-[2.5rem] leading-[1.1] sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 drop-shadow-xl">
              Better Medicine.<br />
              <span className="text-accent-light">Better You.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 font-medium mb-10 max-w-xl leading-relaxed drop-shadow-md">
              World-class healthcare, closer to home. We are dedicated to providing exceptional, deeply personalized care for you and your family.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 animate-slide-up-fade" style={{ animationDelay: '0.4s' }}>
              <button onClick={() => openModal("Book Home Visit")} className="bg-accent hover:bg-teal-600 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-[0_0_40px_rgba(15,118,110,0.4)] flex items-center justify-center gap-2 hover:-translate-y-1 group">
                Book Home Visit <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => openModal("Consult Online")} className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-6 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 hover:-translate-y-1">
                <Video className="w-5 h-5 opacity-80" /> Consult Online
              </button>


            </div>
          </div>

          {/* Right Column: Stunning Glassmorphism Quick Action Card */}
          <div className="lg:col-span-5 xl:col-span-4 xl:col-start-9 animate-fade-in-up animation-delay-200">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden group">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-accent/30 rounded-full blur-3xl group-hover:bg-accent/40 transition-colors"></div>

              <div className="relative z-10 text-center">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">Virtual Care Fast</h3>
                <p className="text-gray-200 mb-8 font-medium">Download the ION Care app to manage records, see test results, and book your next visit instantly.</p>

                <div className="flex flex-col gap-3">
                  <a href="#" className="flex items-center justify-center gap-3 bg-white text-gray-900 px-6 py-3.5 rounded-xl hover:bg-gray-50 transition-all font-bold group">
                    <svg viewBox="0 0 384 512" className="w-5 h-5" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9w-" /></svg>
                    App Store
                  </a>
                  <a href="#" className="flex items-center justify-center gap-3 bg-transparent border border-white/30 text-white px-6 py-3.5 rounded-xl hover:bg-white/10 transition-all font-bold">
                    <svg viewBox="0 0 512 512" className="w-5 h-5" fill="currentColor"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" /></svg>
                    Google Play
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Hero Bottom Info Bar (like key facts) */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10 md:mt-14 animate-fade-in-up animation-delay-400">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-around items-center gap-8 shadow-xl">

          <div className="flex items-center gap-4 text-white">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-accent-light" />
            </div>
            <div>
              <div className="font-bold text-lg">Expert Medical Team</div>
              <div className="text-gray-300 text-sm">Board-certified specialists</div>
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-white/20"></div>

          <div className="flex items-center gap-4 text-white">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-blue-200" />
            </div>
            <div>
              <div className="font-bold text-lg">24/7 Availability</div>
              <div className="text-gray-300 text-sm">Emergency & trauma care</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
