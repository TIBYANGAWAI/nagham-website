'use client';

import { Globe, Code, Building2, ShoppingCart, FileText, Palette, Wrench, Search } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Design',
    description: 'Modern, stunning designs that captivate and engage your audience online.',
  },
  {
    icon: Code,
    title: 'Website Development',
    description: 'Robust, scalable websites built with the latest technologies and best practices.',
  },
  {
    icon: Building2,
    title: 'Corporate Websites',
    description: 'Professional portals that reflect your company\'s brand and values.',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'Complete online stores optimized for sales and customer experience.',
  },
  {
    icon: FileText,
    title: 'Landing Pages',
    description: 'High-converting landing pages designed to achieve your marketing goals.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Intuitive interfaces and seamless user experiences across all devices.',
  },
  {
    icon: Wrench,
    title: 'Website Maintenance',
    description: 'Ongoing support and updates to keep your website running smoothly.',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Strategic optimization to improve your search engine rankings and visibility.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-background via-background to-background">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="gradient-text">Premium Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to elevate your business online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative h-full"
              >
                {/* Glowing Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                
                {/* Card */}
                <div className="relative h-full p-8 rounded-2xl border-2 border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 via-background to-background group-hover:border-cyan-500/60 transition-all duration-300 flex flex-col">
                  {/* Icon Container */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/30 to-cyan-500/10 rounded-xl flex items-center justify-center group-hover:from-cyan-500/50 group-hover:to-cyan-500/20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-cyan-500/30">
                      <Icon className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>

                  {/* Bottom Border Accent */}
                  <div className="mt-6 pt-4 border-t border-cyan-500/20 group-hover:border-cyan-500/50 transition-colors">
                    <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wide">
                      Premium Service
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
