
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate a network delay
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-[#1a0f0d]/20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <span className="text-xs uppercase tracking-[0.5em] text-[#C5A059] mb-4 block">Dialogue</span>
        <h2 className="text-4xl md:text-6xl font-serif mb-8 text-[#f3e5ab]">Inquire With Us</h2>
        
        {submitted ? (
          <div className="py-20 animate-fade-in">
            <div className="w-16 h-16 border border-[#C5A059] rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-8 h-8 text-[#C5A059]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-[#f3e5ab] font-serif text-2xl mb-4 italic">Message Transmitted.</p>
            <p className="text-[#f3e5ab]/50 text-sm uppercase tracking-widest">The Consortium will review your inquiry within the protocol window.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-12 text-[10px] uppercase tracking-[0.4em] text-[#C5A059] underline underline-offset-8 decoration-1 hover:text-[#f3e5ab] transition-colors"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <>
            <p className="text-[#f3e5ab]/60 font-light text-lg mb-16 max-w-xl mx-auto">
              We welcome conversations that explore the depth of our artisanal philosophy. Reach out for brand collaborations or general inquiries.
            </p>
            
            <form className="space-y-8 text-left" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-3 block font-semibold">Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 px-6 py-4 text-[#f3e5ab] focus:border-[#C5A059] focus:bg-white/10 outline-none transition-all placeholder-[#f3e5ab]/20"
                    placeholder="Full Name"
                  />
                </div>
                <div className="group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-3 block font-semibold">Email</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 px-6 py-4 text-[#f3e5ab] focus:border-[#C5A059] focus:bg-white/10 outline-none transition-all placeholder-[#f3e5ab]/20"
                    placeholder="Email Address"
                  />
                </div>
              </div>
              <div className="group">
                <label className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-3 block font-semibold">Message</label>
                <textarea 
                  required
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-[#f3e5ab] focus:border-[#C5A059] focus:bg-white/10 outline-none transition-all resize-none placeholder-[#f3e5ab]/20"
                  placeholder="Your thoughts..."
                ></textarea>
              </div>
              <div className="flex flex-col items-center pt-6">
                <button 
                  disabled={isLoading}
                  type="submit" 
                  className={`px-16 py-5 bg-[#C5A059] text-[#1a0f0d] hover:bg-[#f3e5ab] transition-all duration-500 uppercase tracking-widest text-xs font-bold shadow-2xl flex items-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-[#1a0f0d]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Transmitting...
                    </>
                  ) : 'Send Message'}
                </button>
                <p className="mt-6 text-[9px] uppercase tracking-[0.4em] text-[#C5A059]/60">
                  Informational inquiries only. Zero commercial transactions.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
};

export default Contact;
