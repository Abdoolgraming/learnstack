import React from 'react';

const logos = ["University of Lagos", "Nairobi Academy", "Cairo High", "Accra Tech", "Kigali Institute"];

export const SocialProof = () => {
  return (
    <section className="py-12 bg-[#0A1321] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="text-slate-500 font-medium whitespace-nowrap">Trusted by 500+ Institutions across Africa</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           {logos.map((logo, i) => (
             <div key={i} className="flex items-center gap-2 group cursor-default">
               <div className="w-8 h-8 rounded bg-white/10 group-hover:bg-cyan-400/20 transition-colors" />
               <span className="font-display font-bold text-lg text-slate-300 group-hover:text-white">{logo}</span>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};