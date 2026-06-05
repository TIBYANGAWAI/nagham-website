'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <a
      href="https://wa.me/971503686433?text=Hello%20NAGHAM%20AL%20BULBUL%20WEB%20DESIGN"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 glow-effect"
      title="Chat on WhatsApp"
    >
      <Image
        src="/whatsapp-logo.png"
        alt="WhatsApp"
        width={56}
        height={56}
        className="w-14 h-14"
        priority
      />
    </a>
  );
}
