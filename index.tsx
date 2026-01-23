
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- CONFIGURACIÓN DE ESTILOS GLOBALES ---
const styles = {
  liquidBg: "bg-gradient-to-b from-[#1a0f0d] via-[#2a1815] to-[#1a0f0d] min-h-screen",
  priceEffect: "inline-block transition-transform duration-500 hover:scale-[2.0] cursor-crosshair origin-center md:origin-right",
};

// --- COMPONENTES ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "The Epoch", href: "#about" },
    { name: "The Catalog", href: "#catalog" },
    { name: "The Archives", href: "#gallery" },
    { name: "Inquiries", href: "#contact" }
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-700 ${isScrolled || isMenuOpen ? 'bg-[#1a0f0d]/95 backdrop-blur-xl py-5 border-b border-white/5 shadow-2xl' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <a href="#" className="text-xl md:text-2xl font-serif tracking-[0.4em] uppercase text-[#f3e5ab] z-50">III EYE COLLECTIVE</a>
        
        <div className="hidden md:flex space-x-12 text-[9px] uppercase tracking-[0.5em] text-[#f3e5ab]/60 font-semibold">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-[#f3e5ab] transition-colors relative group">
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C5A059] transition-all duration-500 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-[#f3e5ab] z-50 font-bold tracking-widest text-[10px]">
          {isMenuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      <div className={`fixed inset-0 bg-[#1a0f0d] flex flex-col items-center justify-center space-y-10 transition-all duration-500 z-40 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-[#f3e5ab] tracking-widest uppercase">{link.name}</a>
        ))}
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover scale-105" alt="Hero BG" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0d]/95 via-[#1a0f0d]/40 to-[#1a0f0d]"></div>
    </div>
    <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
      <div className="mb-6 inline-flex items-center space-x-3 opacity-60">
        <div className="h-[1px] w-8 bg-[#C5A059]"></div>
        <span className="text-[10px] uppercase tracking-[0.6em] text-[#C5A059] font-bold">Consortium Protocol 01</span>
        <div className="h-[1px] w-8 bg-[#C5A059]"></div>
      </div>
      <h1 className="text-[#f3e5ab] text-4xl md:text-8xl lg:text-9xl mb-12 font-serif leading-tight tracking-tighter">
        <span className="block">Chocolate Wellness Craft.</span>
        <span className="block italic opacity-90">The Epoch of Intent.</span>
      </h1>
      <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
        <a href="#catalog" className="px-12 py-5 bg-[#f3e5ab] text-[#1a0f0d] uppercase tracking-widest text-[10px] font-bold transition-all hover:bg-white">Consult The Dossier</a>
        <a href="#about" className="px-12 py-5 border border-[#f3e5ab]/20 text-[#f3e5ab] uppercase tracking-widest text-[10px] font-bold backdrop-blur-sm hover:border-[#f3e5ab] transition-all">The Epoch</a>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-32 px-6 bg-transparent">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
      <div className="animate-fade-in">
        <div className="flex items-center space-x-6 mb-10">
          <div className="h-[1px] w-16 bg-[#C5A059]"></div>
          <span className="text-[10px] uppercase tracking-[1em] text-[#C5A059] font-bold italic">THE EPOCH</span>
        </div>
        <h2 className="text-6xl md:text-8xl font-serif mb-10 text-[#f3e5ab]">The <span className="italic">Epoch.</span></h2>
        <div className="space-y-12 max-w-xl">
          <p className="text-xl md:text-2xl font-serif italic border-l-2 border-[#C5A059]/30 pl-8 text-[#f3e5ab]/90">
            "Handcrafted delights made with care, intention, and a touch of wonder."
          </p>
          <p className="text-[13px] text-[#f3e5ab]/70 uppercase tracking-[0.35em] leading-loose font-medium">
            OUR MANDATE OVERSEES THE TECHNICAL EVOLUTION OF CHOCOLATE WELLNESS CRAFT. WE ARE A STRATEGIC VANGUARD PRESERVING HEIRLOOM PROVENANCE.
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <h3 className="text-[#C5A059] text-2xl md:text-4xl font-serif tracking-[0.4em] uppercase mb-10 text-center">III EYE COLLECTIVE</h3>
        <div className="relative w-full max-w-[450px] aspect-square bg-black flex items-center justify-center p-12 shadow-2xl border border-white/5">
          <img src="https://i.ibb.co/qYRLG007/image.png" className="w-full h-auto" alt="Art" />
          <div className="absolute bottom-0 w-full bg-black/80 py-3 text-center border-t border-white/10">
            <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-mono">ARCHIVE REF: qYRLG007</span>
          </div>
        </div>
        <h4 className="mt-10 text-[#f3e5ab] text-xl md:text-3xl font-serif tracking-[1em] uppercase italic opacity-80">BREAK THROUGH</h4>
      </div>
    </div>
  </section>
);

const Catalog = () => {
  const items = [
    { name: "Dark Decadence", price: "$60", bg: "bg-[#080403]", accent: "#C5A059" },
    { name: "Hazelnut Crisp", price: "$60", bg: "bg-[#1b0f0c]", accent: "#d4a76a" },
    { name: "Milk Bliss", price: "$60", bg: "bg-[#261612]", accent: "#e5bc8a" },
    { name: "Cookies & Cream", price: "$60", bg: "bg-[#0e0908]", accent: "#f3e5ab" },
    { name: "Coconut Dream", price: "$60", bg: "bg-[#160d0b]", accent: "#C5A059" }
  ];

  return (
    <section id="catalog" className="py-48 px-6 border-y border-white/5 bg-[#0a0605]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-32 border-b border-white/10 pb-12 flex flex-col md:flex-row justify-between items-end gap-8">
          <h2 className="text-6xl md:text-8xl font-serif">The <span className="italic">Catalog.</span></h2>
          <span className="text-[#C5A059] font-mono text-xs tracking-widest italic uppercase font-bold">ACTIVE PRODUCTS (7)</span>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10 mb-20 overflow-hidden">
          {items.map((item, i) => (
            <div key={i} className={`${item.bg} p-12 group relative transition-all duration-500 hover:bg-[#1a0f0d]`}>
              <span className="text-[9px] font-mono text-[#C5A059]/40 mb-8 block uppercase tracking-widest">REGISTRY // 0{i+1}</span>
              <h4 className="text-2xl font-serif mb-12 min-h-[64px]" style={{ color: item.accent }}>{item.name}</h4>
              <div className="flex justify-between items-center border-t border-white/5 pt-8">
                <span className="text-[8px] font-mono text-[#C5A059] tracking-widest">4G INFUSED BAR</span>
                <span className={styles.priceEffect}>
                  {item.price}
                </span>
              </div>
            </div>
          ))}
          <div className="bg-[#050302] overflow-hidden min-h-[300px]">
            <img src="https://i.ibb.co/tSvrc7m/image.png" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" alt="Specimen" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-[#120908] p-16 border border-white/10 group">
            <h3 className="text-4xl font-serif mb-8 text-[#f3e5ab]">Vegan <span className="italic">Dark.</span></h3>
            <span className={`${styles.priceEffect} text-3xl font-serif text-[#C5A059]`}>$75</span>
          </div>
          <div className="bg-[#f3e5ab] p-16 group">
            <h3 className="text-4xl font-serif mb-8 text-[#1a0f0d]">ZENGUMI</h3>
            <span className={`${styles.priceEffect} text-3xl font-serif text-[#1a0f0d] font-bold`}>$100</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => (
  <section id="gallery" className="py-48 px-6">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-7xl md:text-9xl font-serif mb-32">The <span className="italic">Archives.</span></h2>
      <div className="grid md:grid-cols-3 gap-12">
        {[
          { src: "https://i.ibb.co/fYZYjXHg/image.png", label: "DARK DECADENCE" },
          { src: "https://i.ibb.co/ShKpnF4/image.png", label: "TECHNICAL RECIPE" },
          { src: "https://i.ibb.co/NndvybP3/image.png", label: "ZEN GUMI DOSSIER" }
        ].map((rec, i) => (
          <div key={i} className="group">
            <div className="aspect-[3/4] bg-black mb-8 border border-white/10 overflow-hidden shadow-2xl">
              <img src={rec.src} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt={rec.label} />
            </div>
            <h4 className="text-xs tracking-[0.4em] font-bold uppercase text-[#C5A059]">{rec.label}</h4>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-32 px-6 bg-white/5">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-5xl font-serif mb-12">Inquire.</h2>
        {sent ? (
          <div className="p-12 border border-[#C5A059] text-[#f3e5ab] italic font-serif text-2xl animate-pulse">Message Transmitted.</div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6 text-left">
            <input required type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 p-5 outline-none focus:border-[#C5A059] transition-all text-[#f3e5ab]" />
            <input required type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 p-5 outline-none focus:border-[#C5A059] transition-all text-[#f3e5ab]" />
            <textarea required rows={4} placeholder="Message" className="w-full bg-white/5 border border-white/10 p-5 outline-none focus:border-[#C5A059] transition-all text-[#f3e5ab]"></textarea>
            <button type="submit" className="w-full py-6 bg-[#C5A059] text-[#1a0f0d] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-xl">Send Inquiry</button>
          </form>
        )}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-32 px-6 text-center border-t border-white/5 bg-[#120908]">
    <h2 className="text-3xl font-serif tracking-widest italic mb-6">III EYE COLLECTIVE</h2>
    <p className="text-[#C5A059] text-[10px] tracking-[1em] mb-12 font-bold uppercase">BREAK THROUGH</p>
    <div className="flex justify-center space-x-12 text-[10px] uppercase opacity-40 mb-12 font-semibold">
      <a href="https://www.instagram.com/iiieyecollective/" target="_blank" className="hover:opacity-100 transition-opacity">Instagram</a>
      <span className="cursor-default">Privacy</span>
      <span className="cursor-default">Terms</span>
    </div>
    <p className="text-[8px] font-mono text-[#C5A059]/40 tracking-widest uppercase italic">© {new Date().getFullYear()} CHOCOLATE WELLNESS CRAFT // ARTISANAL EXCELLENCE</p>
  </footer>
);

// --- APP ROOT ---

const App = () => (
  <div className={styles.liquidBg}>
    <Navbar />
    <Hero />
    <About />
    <Catalog />
    <Gallery />
    <Contact />
    <section className="bg-black/60 py-12 px-6 text-center italic text-[10px] opacity-40 border-t border-white/5 tracking-widest uppercase">
      <div className="max-w-3xl mx-auto">Informational and educational purposes only. No products are sold through this interface.</div>
    </section>
    <Footer />
  </div>
);

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
