
import React from 'react';

const Education: React.FC = () => {
  const protocols = [
    {
      id: "P.01",
      title: "Systemic Integration",
      description: "A comprehensive framework for aligning raw heirloom data with contemporary structural requirements. We establish the technical baseline for all collective output."
    },
    {
      id: "P.02",
      title: "Calibrated Refinement",
      description: "Utilization of high-fidelity processing methods to ensure structural integrity and aesthetic consistency. Every asset undergoes multiple tiers of peer-reviewed validation."
    },
    {
      id: "P.03",
      title: "Archival Permanence",
      description: "Converting ephemeral artisanal insights into a digitized repository. This creates a permanent standard for generational knowledge transfer within the consortium."
    }
  ];

  return (
    <section id="education" className="py-48 px-6 bg-[#1a0f0d]/80 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 border-b border-white/10 pb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[1em] text-[#C5A059] mb-4 block font-bold">Technical Specifications</span>
            <h2 className="text-6xl md:text-8xl font-serif text-[#f3e5ab] leading-none">The <span className="italic">Protocol.</span></h2>
          </div>
          <p className="max-w-md text-[#f3e5ab]/40 text-sm tracking-[0.2em] font-light mt-8 md:mt-0 leading-relaxed uppercase">
            A proprietary system of rigorous refinement designed to uphold the technical integrity of our heritage assets.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-1px bg-white/10 border border-white/10">
          {protocols.map((p, idx) => (
            <div key={idx} className="bg-[#1a0f0d] p-16 group hover:bg-[#3c2218]/20 transition-all duration-1000 cursor-default">
              <span className="text-[#C5A059] font-mono text-xs mb-10 block tracking-widest opacity-60">PROTOCOL // {p.id}</span>
              <h3 className="text-3xl font-serif mb-8 text-[#f3e5ab] tracking-tight">{p.title}</h3>
              <p className="text-[#f3e5ab]/50 leading-relaxed font-light text-sm tracking-wide">
                {p.description}
              </p>
              <div className="mt-16 flex items-center space-x-4 opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                <div className="h-[1px] w-full bg-[#C5A059]"></div>
                <div className="w-2 h-2 rounded-full border border-[#C5A059]"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
