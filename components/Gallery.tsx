
import React from 'react';

const Gallery: React.FC = () => {
  const records = [
    { 
      src: "https://i.ibb.co/fYZYjXHg/image.png", 
      label: "SPECIMEN // DARK DECADENCE", 
      date: "2024.Q4", 
      status: "AUTHENTICATED",
      description: "ARCHIVAL LOG // PRESENTATION: COMPLETE VISUAL RECORD OF SPECIMEN 01. SHOWCASING THE SYNERGY BETWEEN OUR 85% CACAO MASTERWORK AND ITS SIGNATURE TACTILE PACKAGING."
    },
    { 
      src: "https://i.ibb.co/ShKpnF4/image.png", 
      label: "RECIPE // VEGAN BOTANICAL PURITY", 
      date: "TECHNICAL LOG", 
      status: "OPEN SOURCE",
      description: "COMPOSITION DATA: 72% HEIRLOOM CACAO + RAW ORGANIC COCONUT NECTAR + HIMALAYAN ROSE SALT. A REFINED PLANT-BASED FORMULA ENGINEERED FOR METABOLIC HARMONY."
    },
    { 
      src: "https://i.ibb.co/NndvybP3/image.png", 
      label: "DOSSIER // ZENGUMI PROTOCOL", 
      date: "BUDDHA SERIES", 
      status: "FLOW STATE",
      description: "OBSERVATIONAL RECORD: ZEN BUDDHA SPECIMENS. CALIBRATED SPECIFICALLY FOR EMOTIONAL CONNECTIVITY AND MEDITATIVE DEPTH. DESIGNED FOR THE III EYE EXPERIENCE."
    }
  ];

  return (
    <section id="gallery" className="py-48 px-6 bg-[#1a0f0d] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Archives Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-40">
          <div className="flex items-start">
            <div className="h-32 w-[3px] bg-[#C5A059] mr-8"></div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.8em] text-[#C5A059] mb-4 block font-bold">Empirical Evidence</span>
              <h2 className="text-7xl md:text-9xl font-serif text-[#f3e5ab] leading-none tracking-tight">The Archives.</h2>
            </div>
          </div>
          <div className="max-w-[280px] text-[#f3e5ab]/40 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] mt-12 md:mt-4 leading-loose text-right italic self-end">
            VISUAL LOGS RENDERED WITH RAW TECHNICAL CLARITY. ZERO DIGITAL FILTERS, FULL COLOR FIDELITY.
          </div>
        </div>

        {/* Archives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-24">
          {records.map((record, i) => (
            <div key={i} className="flex flex-col group">
              {/* Image Container: Absolute HD Clarity, No Filters */}
              <div className="aspect-[3/4] bg-black border border-white/10 relative overflow-hidden mb-8">
                <img 
                  src={record.src} 
                  alt={record.label}
                  className="w-full h-full object-cover block"
                  style={{ 
                    filter: 'none', 
                    opacity: 1,
                    imageRendering: 'auto'
                  }}
                  loading="eager"
                  decoding="sync"
                />
              </div>

              {/* Data Panel */}
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-[12px] md:text-[13px] uppercase tracking-[0.3em] text-[#f3e5ab] font-bold leading-tight">
                    {record.label}
                  </h4>
                  <span className="text-[9px] font-mono text-[#f3e5ab]/30 flex-shrink-0 ml-4">
                    [{record.date}]
                  </span>
                </div>
                
                <div className="pb-3 border-b border-white/10">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold italic">
                    Status: {record.status}
                  </p>
                </div>
                
                <div className="pt-2">
                   <p className="text-[#f3e5ab]/70 text-[10px] md:text-[11px] uppercase tracking-[0.2em] leading-relaxed font-medium">
                     {record.description}
                   </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
