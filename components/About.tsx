
import React from 'react';

const About: React.FC = () => {
  const displayImage = "https://i.ibb.co/qYRLG007/image.png"; 

  return (
    <section id="about" className="py-32 px-6 relative bg-transparent">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        
        {/* LADO IZQUIERDO: Texto exactamente como la imagen */}
        <div className="order-2 lg:order-1">
          <div className="flex items-center space-x-6 mb-10">
            <div className="h-[1px] w-16 bg-[#C5A059]"></div>
            <span className="text-[10px] uppercase tracking-[1em] text-[#C5A059] font-bold italic">THE EPOCH</span>
          </div>
          
          <h2 className="text-6xl md:text-8xl font-serif mb-10 leading-none text-[#f3e5ab]">
            The <span className="italic">Epoch.</span>
          </h2>
          
          <div className="flex items-center space-x-4 mb-14">
             <span className="w-2.5 h-2.5 bg-[#C5A059] rounded-full shadow-[0_0_10px_#C5A059]"></span>
             <p className="text-[11px] uppercase tracking-[0.7em] text-[#C5A059] font-black italic">
               Chocolate Wellness Craft
             </p>
          </div>
          
          <div className="space-y-12 max-w-xl">
            <div className="border-l-2 border-[#C5A059]/30 pl-8 py-2">
              <p className="text-xl md:text-2xl font-serif italic text-[#f3e5ab]/90">
                "Handcrafted delights made with care, intention, and a touch of wonder."
              </p>
            </div>

            <p className="text-[13px] md:text-[14px] text-[#f3e5ab]/70 uppercase tracking-[0.35em] leading-[2.2] font-medium">
              OUR MANDATE OVERSEES THE TECHNICAL EVOLUTION OF CHOCOLATE WELLNESS CRAFT. WE ARE A STRATEGIC VANGUARD PRESERVING HEIRLOOM PROVENANCE THROUGH RIGOROUS STANDARDS.
            </p>
          </div>
        </div>
        
        {/* LADO DERECHO: El conjunto visual solicitado */}
        <div className="order-1 lg:order-2 flex flex-col items-center">
          {/* TEXTO ARRIBA */}
          <div className="mb-10 text-center">
            <h3 className="text-[#C5A059] text-2xl md:text-4xl font-serif tracking-[0.4em] uppercase leading-none">
              III EYE COLLECTIVE
            </h3>
          </div>

          {/* EL CUADRADO (450x450 aprox) */}
          <div className="relative w-full max-w-[450px] aspect-square bg-black flex items-center justify-center p-12 shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/5">
             <img 
              src={displayImage} 
              alt="Golden Rabbit Art" 
              className="w-full h-auto block z-10"
              style={{ filter: 'none', opacity: 1 }}
            />
            {/* BADGE INFERIOR DENTRO DEL CUADRO */}
            <div className="absolute bottom-0 left-0 w-full bg-black/80 py-3 border-t border-white/10 text-center">
               <span className="text-[9px] uppercase tracking-[0.6em] text-[#C5A059] font-mono">ARCHIVE REF: qYRLG007</span>
            </div>
          </div>

          {/* TEXTO ABAJO */}
          <div className="mt-10 text-center">
            <h4 className="text-[#f3e5ab] text-xl md:text-3xl font-serif tracking-[1em] uppercase italic opacity-80">
              BREAK THROUGH
            </h4>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
