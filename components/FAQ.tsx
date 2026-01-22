
import React, { useState } from 'react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5 py-10 transition-all duration-500 hover:bg-white/[0.02] px-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left group"
      >
        <span className="text-xl md:text-2xl font-serif text-[#f3e5ab]/80 group-hover:text-[#f3e5ab] transition-colors tracking-tight">{question}</span>
        <div className="relative w-6 h-6 flex items-center justify-center">
          <div className={`absolute h-[1px] w-full bg-[#C5A059] transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`}></div>
          <div className={`absolute h-full w-[1px] bg-[#C5A059] transition-transform duration-500 ${isOpen ? 'rotate-90 opacity-0' : ''}`}></div>
        </div>
      </button>
      <div className={`mt-8 text-[#f3e5ab]/50 font-light leading-relaxed overflow-hidden transition-all duration-1000 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="pb-6 max-w-2xl text-base tracking-wide">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "What defines the Collective's technical criteria?",
      answer: "We utilize a multi-factor authentication system for all heritage assets, measuring provenance, structural integrity, and historical alignment. Our criteria are set by a consortium of global artisans and technical experts."
    },
    {
      question: "How is provenance verified within the Protocol?",
      answer: "Every archival entry is subject to rigorous tracing of origin. We maintain direct relationships with source-level providers to ensure that heirloom status is verified through objective documentation."
    },
    {
      question: "Is the Consortium a commercial entity?",
      answer: "No. III EYE COLLECTIVE is a dedicated brand presence and educational platform. We do not engage in checkout, sales, or distribution of regulated assets through this digital interface."
    }
  ];

  return (
    <section id="faq" className="py-48 px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="mb-24">
          <span className="text-[10px] uppercase tracking-[1em] text-[#C5A059] mb-4 block font-bold text-center">Inquiries</span>
          <h2 className="text-6xl md:text-8xl font-serif text-[#f3e5ab] text-center leading-none">Consortium <span className="italic">Clarity.</span></h2>
        </div>
        <div className="bg-[#1a0f0d] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
