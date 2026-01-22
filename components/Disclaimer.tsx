
import React from 'react';

const Disclaimer: React.FC = () => {
  return (
    <section className="bg-[#1A1A1A] py-16 px-6">
      <div className="max-w-4xl mx-auto text-center border border-white/10 p-10">
        <h3 className="text-white text-sm uppercase tracking-[0.3em] mb-6">Legal Disclaimer</h3>
        <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light tracking-wide italic">
          This website is for informational and educational purposes only. 
          No products are sold, shipped, or distributed through this site. 
          Any actions taken by third parties are their sole responsibility. 
          Visitors are responsible for complying with all local, state, and federal laws and regulations. 
          Information provided here does not constitute medical advice or encouragement of any regulated activities.
        </p>
      </div>
    </section>
  );
};

export default Disclaimer;
