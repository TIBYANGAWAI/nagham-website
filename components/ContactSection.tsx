'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section
      id="contact"
      className="relative py-20 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Contact%20Banner-lgPhCfcEHci8smbwGwjt2rjAPmCByt.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title text-white mb-4">Ready to Elevate Your Digital Presence?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Get in touch with us today and let&apos;s discuss how we can transform your business online.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Phone */}
            <div className="glassmorphism-card">
              <div className="flex items-center gap-4 mb-2">
                <Phone className="w-6 h-6 text-cyan-400" />
                <span className="text-gray-400">Phone</span>
              </div>
              <a
                href="tel:+971503686433"
                className="text-white font-semibold text-lg hover:text-cyan-400 transition-colors"
              >
                +971 50 368 6433
              </a>
            </div>

            {/* Email */}
            <div className="glassmorphism-card">
              <div className="flex items-center gap-4 mb-2">
                <Mail className="w-6 h-6 text-cyan-400" />
                <span className="text-gray-400">Email</span>
              </div>
              <a
                href="mailto:nadesign227@gmail.com"
                className="text-white font-semibold text-lg hover:text-cyan-400 transition-colors break-all"
              >
                nadesign227@gmail.com
              </a>
            </div>

            {/* Location */}
            <div className="glassmorphism-card">
              <div className="flex items-center gap-4 mb-2">
                <MapPin className="w-6 h-6 text-cyan-400" />
                <span className="text-gray-400">Location</span>
              </div>
              <p className="text-white font-semibold">Dubai, UAE</p>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/971503686433?text=Hello%20NAGHAM%20AL%20BULBUL%20WEB%20DESIGN"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-green-500 text-white font-semibold text-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-green-500/50 border-2 border-transparent hover:border-green-400"
            >
              <Image
                src="/whatsapp-logo.png"
                alt="WhatsApp"
                width={24}
                height={24}
                className="w-6 h-6"
              />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 glassmorphism-card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Full Name */}
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Phone */}
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />

              {/* Company */}
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Service */}
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors mb-4"
            >
              <option value="">Select Service Required</option>
              <option value="web-design">Web Design</option>
              <option value="web-development">Website Development</option>
              <option value="ecommerce">E-Commerce Solutions</option>
              <option value="corporate-website">Corporate Website</option>
              <option value="landing-page">Landing Page</option>
              <option value="ui-ux">UI/UX Design</option>
              <option value="seo">SEO Optimization</option>
              <option value="maintenance">Website Maintenance</option>
              <option value="other">Other</option>
            </select>

            {/* Message */}
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-white/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors mb-4 resize-none"
            ></textarea>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
