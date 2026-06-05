'use client';

import { Users, Zap, Smartphone, Search as SearchIcon, Rocket, Headphones } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Professional Team',
    description: 'Experienced designers and developers dedicated to your success.',
  },
  {
    icon: Zap,
    title: 'Modern Technologies',
    description: 'Latest frameworks and tools for cutting-edge solutions.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Perfect experience across all devices and screen sizes.',
  },
  {
    icon: SearchIcon,
    title: 'SEO Friendly',
    description: 'Built with search engines in mind for maximum visibility.',
  },
  {
    icon: Rocket,
    title: 'Fast Loading',
    description: 'Optimized performance for superior user experience.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: '24/7 support to ensure your website runs perfectly.',
  },
];

const stats = [
  { value: '95%', label: 'Client Retention' },
  { value: '100%', label: 'Project Success' },
  { value: '5/5', label: 'Client Satisfaction' },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-background">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 left-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="gradient-text">NAGHAM?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We&apos;re committed to delivering excellence in every project we undertake.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group relative"
              >
                {/* Glowing Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                
                {/* Card */}
                <div className="relative h-full p-8 rounded-2xl border-2 border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 via-background to-background group-hover:border-cyan-500/60 transition-all duration-300">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/30 to-cyan-500/10 rounded-xl flex items-center justify-center group-hover:from-cyan-500/50 group-hover:to-cyan-500/20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-cyan-500/30">
                      <Icon className="w-7 h-7 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {reason.description}
                  </p>

                  {/* Top Border Accent */}
                  <div className="absolute top-0 left-0 w-12 h-1 bg-gradient-to-r from-cyan-500 to-transparent rounded-tl-2xl group-hover:w-full transition-all duration-300"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="group relative"
            >
              {/* Glowing Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>

              {/* Card */}
              <div className="relative p-8 rounded-2xl border-2 border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 via-background to-background group-hover:border-cyan-500/60 transition-all duration-300 text-center">
                <p className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-400 text-lg font-semibold">{stat.label}</p>

                {/* Bottom Border Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
