"use client";

import { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Users, PhoneCall } from 'lucide-react';
import { useModal } from './providers/ModalProvider';
import { useScrollSpy } from '@/hooks/useScrollSpy';

export default function Header() {
  const { openModal } = useModal();
  const pathname = usePathname();
  const isHome = pathname === '/';

  // Memoize the IDs to prevent re-renders, and use the custom scroll spy hook
  const sectionIds = useMemo(() => ["about", "services", "why", "doctors", "how", "faq", "contact"], []);
  const activeSection = useScrollSpy(sectionIds, 80); // 80px offset for the sticky header

  const getHref = (id: string) => isHome ? `#${id}` : `/#${id}`;

  // Helper function to determine if a link is active
  const getLinkClasses = (id: string) => {
    const isActive = activeSection === id;
    return `transition-colors ${isActive
      ? "text-primary border-b-2 border-primary pb-1"
      : "hover:text-primary pb-[6px]" // pb-[6px] matches the space taken by border-b-2 + pb-1 to avoid layout shift
      }`;
  };

  return (
    <div className="sticky top-0 z-50 w-full flex flex-col shadow-sm">
      {/* Top Subheader / Utility Bar */}
      <div className="bg-primary text-white text-[11px] sm:text-xs py-2 px-4 relative z-50 font-bold tracking-widest uppercase">
        <div className="container mx-auto flex justify-between items-center max-w-7xl">
          <div className="hidden sm:block text-white/80">
            Mon-Sat 9AM - 8PM <span className="mx-2">|</span> Emergency 24/7
          </div>
          <div className="flex items-center gap-4 sm:gap-6 justify-center sm:justify-end w-full sm:w-auto">
            <a href="tel:+919099379937" className="flex items-center gap-1.5 hover:text-accent-light transition-colors">
              <PhoneCall className="w-3 h-3" /> +91 90993 79937
            </a>
            {/* <span className="text-white/30 hidden sm:inline">|</span>
            <Link href={getHref("contact")} className="hover:text-accent-light transition-colors hidden sm:inline">
              Patient Portal
            </Link>
            <span className="text-white/30 hidden md:inline">|</span>
            <Link href={getHref("contact")} className="hover:text-accent-light transition-colors hidden md:inline">
              Careers
            </Link> */}
          </div>
        </div>
      </div>

      <header className="w-full bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300 relative z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between max-w-7xl">

          {/* Logo Area */}
          <Link href="/" className="flex items-center group">
            <div className="text-white bg-primary rounded-xl p-2 flex items-center justify-center transform group-hover:scale-105 transition-transform shadow-md shadow-primary/20">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" fill="white" stroke="none" />
                <path d="M12 8.5v3M10.5 10h3" stroke="#574497" strokeWidth="1.5" />
              </svg>
            </div>
            <span className="ml-3 text-2xl font-black tracking-tight text-gray-900">ION Care</span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-base font-semibold text-gray-600">
            <Link href={getHref("about")} className={getLinkClasses("about")}>About</Link>
            <Link href={getHref("services")} className={getLinkClasses("services")}>Services</Link>
            <Link href={getHref("why")} className={getLinkClasses("why")}>Why ION Care?</Link>
            <Link href={getHref("doctors")} className={getLinkClasses("doctors")}>Team</Link>
            <Link href={getHref("how")} className={getLinkClasses("how")}>How we work?</Link>
            <Link href={getHref("faq")} className={getLinkClasses("faq")}>FAQs</Link>
            <Link href={getHref("contact")} className={getLinkClasses("contact")}>Contact</Link>
          </nav>

          {/* CTA */}
          <div className="flex items-center lg:border-l border-gray-200 pl-4 sm:pl-0 lg:pl-6 ml-auto sm:ml-0 lg:ml-2 shrink-0">
            <button onClick={() => openModal("Collaboration & Partnership")} className="bg-gray-900 text-white px-4 md:px-6 py-2 md:py-3 rounded-full font-bold flex items-center gap-2 hover:bg-primary transition-all transform hover:-translate-y-0.5 shadow-lg hover:shadow-primary/30 text-[12px] sm:text-sm whitespace-nowrap">
              <Users className="w-4 h-4 hidden sm:block" /> Collaborate<span className="hidden sm:inline">with us</span>
            </button>
          </div>

        </div>
      </header>
    </div>
  );
}
