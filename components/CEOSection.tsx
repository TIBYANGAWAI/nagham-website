'use client';

import { MapPin, Building2, Award, Briefcase } from 'lucide-react';

export function CEOSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl"></div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ceo-l5RWd1Q323vuU2wF62I5VZNURDT6MA.jpeg"
                alt="Nadin Alimad"
                className="relative w-full max-w-sm h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">Meet Nadin Alimad</h2>
            <p className="text-cyan-400 text-xl font-semibold mb-6">CEO & Founder</p>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Nadin Alimad leads NAGHAM AL BULBUL WEB DESIGN LLC with a vision of helping businesses establish a strong online presence through innovative web design and development solutions. With a focus on quality, performance and customer satisfaction, the company delivers professional digital experiences tailored to modern business needs.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glassmorphism-card">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">Location</span>
                </div>
                <p className="text-white font-semibold">Dubai, UAE</p>
              </div>

              <div className="glassmorphism-card">
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">Founded</span>
                </div>
                <p className="text-white font-semibold">2024</p>
              </div>

              <div className="glassmorphism-card">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">Projects</span>
                </div>
                <p className="text-white font-semibold">100+</p>
              </div>

              <div className="glassmorphism-card">
                <div className="flex items-center gap-3 mb-2">
                  <Briefcase className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-400">Services</span>
                </div>
                <p className="text-white font-semibold">5+</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
