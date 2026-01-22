
import React from 'react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a0f0d] py-32 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-20">
          <h2 className="text-3xl md:text-5xl font-serif tracking-[0.5em] uppercase text-[#f3e5ab] mb-4 italic leading-tight">III EYE COLLECTIVE</h2>
          <p className="text-[#C5A059] text-xs md:text-sm uppercase tracking-[1.2em] mb-12 font-bold opacity-80">BREAK THROUGH</p>
          
          <div className="h-[1px] w-24 bg-[#C5A059]/30 mx-auto mb-10"></div>
          
          <p className="text-[#f3e5ab]/60 text-[10px] md:text-xs uppercase tracking-[0.6em] leading-loose max-w-2xl mx-auto font-light">
            Handcrafted delights made with care, intention, and a touch of wonder.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-12 text-[10px] uppercase tracking-[0.5em] text-[#f3e5ab]/40 font-bold mb-20">
          <a href="#" className="hover:text-[#f3e5ab] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#f3e5ab] transition-colors">Terms</a>
          <a href="#" className="hover:text-[#f3e5ab] transition-colors">Disclaimer</a>
          <a 
            href="https://www.instagram.com/iiieyecollective/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[#C5A059] hover:text-[#f3e5ab] transition-colors flex items-center space-x-2"
          >
            <span>INSTAGRAM</span>
          </a>
        </div>

        <div className="text-[8px] uppercase tracking-[1em] text-[#C5A059]/40 font-mono">
          © {year} CHOCOLATE WELLNESS CRAFT // ARTISANAL EXCELLENCE
        </div>
      </div>
      
      {/* Visual Flourish */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent"></div>
    </footer>
  );
};

export default Footer;
