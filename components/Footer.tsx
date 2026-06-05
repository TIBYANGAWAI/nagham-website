'use client';

import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black/40 border-t border-cyan-500/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Company</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              NAGHAM AL BULBUL WEB DESIGN LLC is your trusted partner for premium web design and development solutions in Dubai, UAE.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Web Design</li>
              <li className="text-gray-400 text-sm">Website Development</li>
              <li className="text-gray-400 text-sm">E-Commerce Solutions</li>
              <li className="text-gray-400 text-sm">SEO Optimization</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="tel:+971503686433"
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  +971 50 368 6433
                </a>
              </li>
              <li>
                <a
                  href="mailto:nadesign227@gmail.com"
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm break-all"
                >
                  nadesign227@gmail.com
                </a>
              </li>
              <li className="text-gray-400 text-sm">Dubai, UAE</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cyan-500/10 pt-8">
          <p className="text-center text-gray-400 text-sm">
            © {currentYear} NAGHAM AL BULBUL WEB DESIGN LLC. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
