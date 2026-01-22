
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Deep Viscosity Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover scale-105"
          alt="Technical Background Architecture" 
          loading="lazy"
          decoding="async"
          style={{ filter: 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0d]/95 via-[#1a0f0d]/40 to-[#1a0f0d]"></div>
      </div>

      <div className="relative z-10 text-center px-6 w-full max-w-7xl mx-auto">
        <div className="mb-6 inline-flex items-center space-x-3 opacity-60">
          <div className="h-[1px] w-8 bg-[#C5A059]"></div>
          <span className="text-[10px] uppercase tracking-[0.6em] text-[#C5A059] font-bold">Consortium Protocol 01</span>
          <div className="h-[1px] w-8 bg-[#C5A059]"></div>
        </div>

        {/* Headline strictly 2 sentences and 2 lines with responsive control */}
        <h1 className="text-[#f3e5ab] text-4xl sm:text-6xl md:text-8xl lg:text-9xl mb-12 leading-[1.1] font-serif tracking-tighter drop-shadow-2xl">
          <span className="block whitespace-nowrap">Chocolate Wellness Craft.</span>
          <span className="block italic opacity-90 whitespace-nowrap">The Epoch of Intent.</span>
        </h1>

        <div className="max-w-4xl mx-auto border-t border-white/10 pt-10">
          <p className="text-[#f3e5ab]/70 text-[9px] sm:text-[10px] md:text-[12px] mb-16 font-medium tracking-[0.4em] sm:tracking-[0.6em] md:tracking-[0.8em] uppercase leading-[2.5] md:leading-[3]">
            <span className="block">Transform your taste experience with handcrafted delights.</span>
            <span className="block">Made with care, intention, and a touch of wonder.</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
          <a 
            href="#catalog" 
            onClick={(e) => scrollToSection(e, '#catalog')}
            className="group relative px-16 py-6 bg-[#f3e5ab] text-[#1a0f0d] overflow-hidden transition-all duration-700 uppercase tracking-[0.3em] text-[10px] font-bold shadow-2xl"
          >
            <span className="relative z-10">Consult The Dossier</span>
            <div className="absolute inset-0 bg-[#C5A059] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </a>
          <a 
            href="#about" 
            onClick={(e) => scrollToSection(e, '#about')}
            className="px-16 py-6 bg-transparent text-[#f3e5ab] border border-[#f3e5ab]/20 hover:border-[#f3e5ab] transition-all duration-700 uppercase tracking-[0.3em] text-[10px] font-bold backdrop-blur-sm"
          >
            The Epoch
          </a>
        </div>
      </div>
      
      {/* Decorative Branding Elements */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <p className="text-[#C5A059] text-[8px] uppercase tracking-[1em] mb-6 opacity-40 font-bold">III EYE COLLECTIVE</p>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#C5A059] to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
