"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactCTA() {
  return (
    <section className="py-32 bg-gray-50 relative z-10" id="contact">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
            Get In Touch
            <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            We&apos;re here to help.
          </h3>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row max-w-6xl mx-auto">

          {/* Left Side: Contact Info Panel */}
          <div className="lg:w-2/5 bg-primary-dark text-white p-10 md:p-14 relative overflow-hidden flex flex-col justify-between">
            {/* Background Decorations */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            <div className="relative z-10 mb-12 lg:mb-0">
              <h4 className="text-3xl font-extrabold mb-4 tracking-tight">Contact Information</h4>
              <p className="text-gray-300 text-lg font-medium leading-relaxed mb-12">
                Have questions about our home doctor services or need to schedule an appointment? Our dedicated team is ready to assist you.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 group-hover:bg-accent transition-colors shadow-sm">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Call Us 24/7</p>
                    <p className="text-lg font-bold text-white leading-tight">+91 90993 79937</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 group-hover:bg-accent transition-colors shadow-sm">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Email Us</p>
                    <p className="text-lg text-white leading-tight">care@ionhealthcare.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 group-hover:bg-accent transition-colors shadow-sm">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Location</p>
                    <p className="text-lg text-white leading-relaxed">
                      159, Raj Victoria, New Pal Lake Rd, opp. Raj Arcade, near Galaxy circle, <br />Adajan Gam, Surat, Gujarat 394510, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:w-3/5 p-10 md:p-14 bg-white relative">
            <ContactForm sourceContext="Homepage Footer Contact Section" />
          </div>

        </div>
      </div>
    </section>
  );
}
