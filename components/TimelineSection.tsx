'use client';

const timeline = [
  {
    year: '2024',
    title: 'Company Established',
    description: 'NAGHAM AL BULBUL WEB DESIGN LLC founded with a vision to transform digital experiences.',
  },
  {
    year: '2024',
    title: 'Digital Services Launch',
    description: 'Full suite of web design and development services officially launched.',
  },
  {
    year: '2025',
    title: 'Business Expansion',
    description: 'Expanded team and services to serve a growing portfolio of clients.',
  },
  {
    year: '2025',
    title: 'Client Success Focus',
    description: 'Dedicated focus on delivering excellence and achieving client goals.',
  },
  {
    year: 'Future',
    title: 'Leading UAE Digital Agency',
    description: 'Vision to become the most trusted digital agency in the UAE region.',
  },
];

export function TimelineSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title gradient-text mb-4">Our Journey</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From vision to reality: the story of NAGHAM AL BULBUL.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500/50 to-transparent"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Content */}
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12' : 'pl-12'}`}>
                  <div className="glassmorphism-card h-full">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                      <p className="text-cyan-400 font-bold text-sm">{item.year}</p>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="w-0 flex justify-center">
                  <div className="w-5 h-5 bg-cyan-500 rounded-full border-4 border-background glow-sm"></div>
                </div>

                {/* Empty Space */}
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
