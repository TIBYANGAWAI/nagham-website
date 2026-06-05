'use client';

export function HeroSection() {
  const handleConsultationClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServicesClick = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden"
      style={{
        backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hero%20Banner%20%28Main%20Banner%29-ksNIKpzjFk4eK1d6IkkFgsS5e1oA9w.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
          Transform Your <span className="gradient-text">Digital Vision</span> Into Reality
        </h1>

        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-12 drop-shadow-md">
          We create modern websites, eCommerce solutions, business portals and digital experiences that help companies grow online.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button 
            onClick={handleConsultationClick}
            className="px-8 py-4 rounded-lg bg-cyan-500 text-black font-bold text-lg hover:bg-cyan-400 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-cyan-500/50 border-2 border-transparent hover:border-cyan-300"
          >
            Get Free Consultation
          </button>
          <button 
            onClick={handleServicesClick}
            className="px-8 py-4 rounded-lg border-2 border-cyan-500 text-cyan-400 font-bold text-lg hover:bg-cyan-500/10 hover:text-cyan-300 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
          >
            Our Services
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">100+</p>
            <p className="text-gray-300 text-lg">Projects Completed</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">50+</p>
            <p className="text-gray-300 text-lg">Satisfied Clients</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">2+</p>
            <p className="text-gray-300 text-lg">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}
