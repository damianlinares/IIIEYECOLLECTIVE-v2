
import React from 'react';

const Catalog: React.FC = () => {
  const regularOfferings = [
    {
      name: "Dark Decadence",
      description: "Rich, velvety dark chocolate infused for a deep, bold and mystical flavor experience. Crafted for those who appreciate intensity and depth in every bite.",
      price: "$60",
      spec: "4g Infused Bar",
      themeBg: "bg-[#080403]",
      accent: "#C5A059"
    },
    {
      name: "Hazelnut Crisp Harmony",
      description: "Smooth hazelnut chocolate paired with a satisfying crunch. A perfectly balanced blend of creaminess and texture designed to intrigue your senses.",
      price: "$60",
      spec: "4g Infused Bar",
      themeBg: "bg-[#1b0f0c]",
      accent: "#d4a76a"
    },
    {
      name: "Milk Bliss",
      description: "Creamy, dreamy milk chocolate that melts effortlessly in your mouth, delivering smooth waves of sweetness and comfort.",
      price: "$60",
      spec: "4g Infused Bar",
      themeBg: "bg-[#261612]",
      accent: "#e5bc8a"
    },
    {
      name: "Cookies & Cream Wonderland",
      description: "A nostalgic classic reimagined. Creamy chocolate infused with cookie crumbles for a decadent, playful escape in every bite.",
      price: "$60",
      spec: "4g Infused Bar",
      themeBg: "bg-[#0e0908]",
      accent: "#f3e5ab"
    },
    {
      name: "Coconut Dreamscape",
      description: "Tropical coconut goodness wrapped in luscious chocolate, transporting your senses to a warm, sunny paradise.",
      price: "$60",
      spec: "4g Infused Bar",
      themeBg: "bg-[#160d0b]",
      accent: "#C5A059"
    }
  ];

  const archiveImage = "https://i.ibb.co/tSvrc7m/image.png";

  return (
    <section id="catalog" className="py-48 px-6 bg-[#1a0f0d]/80 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 border-b border-white/10 pb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[1em] text-[#C5A059] mb-4 block font-bold">Archival Reference</span>
            <h2 className="text-6xl md:text-8xl font-serif text-[#f3e5ab] leading-none">The <span className="italic">Catalog.</span></h2>
          </div>
          <div className="text-right mt-10 md:mt-0">
             <p className="text-[#C5A059] font-mono text-xs uppercase tracking-[0.4em] mb-2 font-black italic">Active Products (7)</p>
             <p className="max-w-xs text-[#f3e5ab]/30 text-[9px] tracking-[0.2em] font-light leading-relaxed uppercase">
               Informational Dossier: Handcrafted delights made with care and intention.
             </p>
          </div>
        </div>

        {/* Regular Chocolate Offerings Grid */}
        <div className="mb-40">
           <div className="flex items-center space-x-6 mb-16">
              <h3 className="text-2xl font-serif text-[#f3e5ab] tracking-widest uppercase italic">I. Regular Chocolate Offerings</h3>
              <div className="h-[1px] flex-grow bg-white/5"></div>
              <span className="text-[10px] font-mono text-[#C5A059]">UNIT VALUE: $60</span>
           </div>
           
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 overflow-hidden">
              {regularOfferings.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`${item.themeBg} p-12 relative group border-transparent hover:z-10`}
                >
                  <span className="text-[9px] font-mono text-[#C5A059]/40 mb-8 block tracking-widest uppercase relative z-10">
                    REGISTRY // 0{idx + 1}
                  </span>
                  
                  <h4 
                    className="text-2xl font-serif mb-6 tracking-tight relative z-10"
                    style={{ color: item.accent }}
                  >
                    {item.name}
                  </h4>
                  
                  <p className="text-[#f3e5ab]/50 text-xs leading-relaxed font-light mb-10 tracking-wide uppercase relative z-10">
                    {item.description}
                  </p>
                  
                  <div className="flex justify-between items-center pt-8 border-t border-white/5 relative z-10">
                    <span className="text-[8px] font-mono tracking-[0.5em] text-[#C5A059] uppercase">{item.spec}</span>
                    <span className="text-[10px] font-mono text-[#f3e5ab] inline-block transition-transform duration-500 hover:scale-[2.0] origin-right cursor-crosshair">
                      {item.price}
                    </span>
                  </div>

                  <div className="absolute top-0 right-0 w-1 h-full bg-transparent group-hover:bg-current transition-colors duration-500" style={{ color: item.accent }}></div>
                </div>
              ))}
              
              {/* Celda Final: Archival Visual Specimen - SIN EFECTOS */}
              <div className="hidden lg:block bg-[#050302] relative overflow-hidden border-l border-white/5">
                 <img 
                  src={archiveImage} 
                  alt="Archival Visual Specimen" 
                  className="w-full h-full object-cover block"
                  style={{ filter: 'none', opacity: 1, imageRendering: 'auto' }}
                  loading="eager"
                  decoding="sync"
                />
                
                <div className="absolute bottom-6 left-6">
                  <span className="text-[8px] font-mono text-[#C5A059] uppercase tracking-[0.4em] bg-black/80 px-2 py-1">VISUAL_SPECIMEN_LOG.EXE</span>
                </div>
              </div>
           </div>
        </div>

        {/* Vegan & Gummies Grid */}
        <div className="grid md:grid-cols-2 gap-16 mb-40">
           {/* Vegan Section */}
           <div className="bg-[#120908] p-16 border border-white/10 relative overflow-hidden group">
              <div className="relative z-10">
                <span className="text-[#C5A059] font-mono text-[10px] mb-8 block tracking-widest font-black uppercase italic">II. Vegan Dark Bars</span>
                <h3 className="text-4xl font-serif text-[#f3e5ab] mb-8 leading-tight">Conscious <br /><span className="italic">Indulgence.</span></h3>
                <p className="text-[#f3e5ab]/60 text-sm leading-relaxed font-light mb-12 max-w-sm uppercase tracking-widest">
                  Zero sugar · Non-GMO · Gluten-free · Keto-friendly. Crafted for a clean ingredients profile and a smooth, satisfying finish without compromise.
                </p>
                <div className="flex items-center space-x-8">
                  <span className="text-2xl font-serif text-[#C5A059] inline-block transition-transform duration-500 hover:scale-[2.0] origin-left cursor-crosshair">$75</span>
                  <div className="h-[1px] w-12 bg-[#C5A059]/30"></div>
                  <span className="text-[9px] uppercase tracking-widest text-[#f3e5ab]/40 italic">Línea Especial</span>
                </div>
              </div>
           </div>

           {/* Gummies Section */}
           <div className="bg-[#f3e5ab] p-16 border border-[#f3e5ab]/10 relative overflow-hidden group">
              <div className="relative z-10">
                <span className="text-[#1a0f0d] font-mono text-[10px] mb-8 block tracking-widest font-black uppercase italic">III. Gummies Collection</span>
                <h3 className="text-4xl font-serif text-[#1a0f0d] mb-4 leading-tight">ZENGUMI</h3>
                <p className="text-[#1a0f0d]/60 text-[10px] uppercase tracking-[0.4em] mb-8 font-black italic">Let Your Mind Flow</p>
                <p className="text-[#1a0f0d]/80 text-sm leading-relaxed font-light mb-12 max-w-sm">
                  MDMA Microdose Therapy Gummies designed to enhance feelings of emotional openness, warmth, connection, and inner flow. Created to support healing, bonding, and mindful experiences.
                </p>
                <div className="flex items-center space-x-8">
                  <span className="text-2xl font-serif text-[#1a0f0d] font-bold inline-block transition-transform duration-500 hover:scale-[2.0] origin-left cursor-crosshair">$100</span>
                  <div className="h-[1px] w-12 bg-[#1a0f0d]/30"></div>
                  <span className="text-[9px] uppercase tracking-widest text-[#1a0f0d]/40 font-bold">Therapy Protocol</span>
                </div>
              </div>
           </div>
        </div>

        {/* Scarcity & Coming Soon */}
        <div className="grid md:grid-cols-3 gap-16">
           <div className="md:col-span-2 border border-[#C5A059]/30 p-12 bg-black/40">
              <span className="text-[#C5A059] font-mono text-[9px] mb-6 block tracking-widest uppercase italic">Limited Time Offering (1)</span>
              <h4 className="text-3xl font-serif text-[#f3e5ab] mb-6 italic">Mystic Chocolate Infusion</h4>
              <p className="text-[#f3e5ab]/50 text-xs leading-relaxed uppercase tracking-widest mb-10 max-w-lg">
                A specialty chocolate blend crafted with exclusive ingredients for a rare and unforgettable sensory experience. Available only for a fleeting moment.
              </p>
              <span className="text-[10px] font-mono text-[#C5A059] opacity-60">STATUS: SCARCITY ACTIVE</span>
           </div>

           <div className="border border-white/5 p-12 bg-[#1a0f0d] flex flex-col justify-center">
              <span className="text-[#f3e5ab]/30 font-mono text-[9px] mb-6 block tracking-widest uppercase italic font-bold">Soon (2)</span>
              <ul className="space-y-6">
                 <li className="flex items-center justify-between">
                    <span className="text-lg font-serif text-[#f3e5ab]/60 italic tracking-widest">Mint Crisp</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></span>
                 </li>
                 <li className="flex items-center justify-between">
                    <span className="text-lg font-serif text-[#f3e5ab]/60 italic tracking-widest text-wrap">Reese’s Peanut Butter</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></span>
                 </li>
              </ul>
           </div>
        </div>

        <div className="mt-40 text-center border-t border-white/5 pt-20">
           <p className="text-[11px] uppercase tracking-[1em] text-[#C5A059] font-black italic">
             Transform your taste experience with III Eye Collective.
           </p>
        </div>
      </div>
    </section>
  );
};

export default Catalog;
