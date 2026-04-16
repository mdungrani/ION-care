import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <h3 className="text-white text-xl font-bold mb-4">ION Care</h3>
            <p className="text-sm leading-relaxed mb-4">
              Providing compassionate, comprehensive, and advanced home healthcare services to the community.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#why" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/#doctors" className="hover:text-white transition-colors">Doctors</Link></li>
              <li><Link href="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/general-illness" className="hover:text-white transition-colors">General Illness</Link></li>
              <li><Link href="/services/health-checkups" className="hover:text-white transition-colors">Health Checkups</Link></li>
              <li><Link href="/services/physiotherapy" className="hover:text-white transition-colors">Physiotherapy</Link></li>
              <li><Link href="/services/maternity-baby-support" className="hover:text-white transition-colors">Maternity Support</Link></li>
              <li><Link href="/services/garbha-sanskar" className="hover:text-white transition-colors">Garbha Sanskar</Link></li>
              <li><Link href="/services/elderly-care" className="hover:text-white transition-colors">Elderly Care</Link></li>
              <li><Link href="/services/diet-nutrition" className="hover:text-white transition-colors">Diet & Nutrition</Link></li>
              <li><Link href="/services/nursing-care" className="hover:text-white transition-colors">Nursing Care</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li>ION care</li>
              <li>Helpline: +91 90993 79937</li>
              <li>Email: support@ioncare.in</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} ION Care. All rights reserved.</p>
          <div className="mt-4 md:mt-0 max-w-xl text-xs text-gray-500 text-center md:text-right">
            Disclaimer: The information provided on this site is not a substitute for professional medical advice. Always seek the advice of your physician.
          </div>
        </div>
      </div>
    </footer>
  );
}
