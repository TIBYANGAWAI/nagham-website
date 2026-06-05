'use client';

import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Ahmed Al Mansoori',
    company: 'Emirate Tech Solutions',
    text: 'NAGHAM transformed our online presence completely. The website they built exceeded our expectations in both design and functionality.',
    rating: 5,
  },
  {
    name: 'Fatima Al Zaabi',
    company: 'Dubai Fashion House',
    text: 'Professional team, excellent communication, and outstanding results. They delivered our eCommerce store on time and within budget.',
    rating: 5,
  },
  {
    name: 'Mohammed Al Harbi',
    company: 'UAE Business Consulting',
    text: 'The responsiveness and attention to detail in their work is remarkable. Our website now converts visitors into clients effectively.',
    rating: 5,
  },
  {
    name: 'Layla Al Maktoum',
    company: 'Gulf Design Studio',
    text: 'Outstanding SEO optimization! Our search rankings improved significantly within months. Highly recommend NAGHAM.',
    rating: 5,
  },
  {
    name: 'Khalid Al Qassimi',
    company: 'Dubai Real Estate Group',
    text: 'Their UI/UX design skills are exceptional. The user experience on our portal has been significantly enhanced.',
    rating: 5,
  },
  {
    name: 'Noor Al Nuaimi',
    company: 'Emirates E-Commerce Co.',
    text: 'Reliable, professional, and innovative. NAGHAM is our trusted partner for all web development needs.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-20 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Testimonials%20Banner-drvJBnpnyuxIoNPESkTgWUzdw9JYrI.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title text-white mb-4">What Our Clients Say</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Trusted by businesses across the UAE for exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="glassmorphism-card">
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                &quot;{testimonial.text}&quot;
              </p>

              {/* Author */}
              <div>
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-cyan-400 text-sm">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
