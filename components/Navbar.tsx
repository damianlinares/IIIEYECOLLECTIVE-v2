
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenu();
  };

  const navLinks = [
    { name: "The Epoch", href: "#about" },
    { name: "The Catalog", href: "#catalog" },
    { name: "The Archives", href: "#gallery" },
    { name: "Inquiries", href: "#contact" }
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-700 ${isScrolled || isMenuOpen ? 'bg-[#1a0f0d]/95 backdrop-blur-2xl py-5 shadow-2xl border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="text-xl md:text-2xl font-serif tracking-[0.4em] uppercase text-[#f3e5ab] hover:opacity-80 transition-opacity z-50"
        >
          III EYE COLLECTIVE
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-12 text-[9px] uppercase tracking-[0.5em] text-[#f3e5ab]/60 font-semibold">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)}
              className="hover:text-[#f3e5ab] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C5A059] transition-all duration-500 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={toggleMenu}
          className="md:hidden text-[#f3e5ab] z-50 p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-[#1a0f0d] flex flex-col items-center justify-center space-y-12 transition-all duration-700 ease-in-out ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
           <div className="flex flex-col items-center space-y-10">
             {navLinks.map((link) => (
               <a 
                 key={link.name} 
                 href={link.href} 
                 onClick={(e) => scrollToSection(e, link.href)}
                 className="text-2xl font-serif text-[#f3e5ab] tracking-[0.3em] uppercase hover:text-[#C5A059] transition-colors"
               >
                 {link.name}
               </a>
             ))}
           </div>
           <div className="absolute bottom-20 flex space-x-8 opacity-40">
              <span className="text-[10px] uppercase tracking-widest text-[#C5A059]">Consortium Ver. 2.5</span>
           </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
