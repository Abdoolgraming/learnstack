import React from 'react';

interface FinalCTAProps {
  onStart: () => void;
}

export const FinalCTA = ({ onStart }: FinalCTAProps) => {
  return (
    <section className="py-32 bg-navy-900 relative overflow-hidden flex flex-col items-center justify-center">
      {/* Background Map Visual (SVG Representation) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <svg viewBox="0 0 800 800" className="w-[120%] h-[120%] stroke-cyan-500 fill-none stroke-[0.5]">
          <path d="M420,200 Q550,220 580,350 T550,550 T400,650 T250,500 T280,300 Q320,180 420,200 Z" />
          <circle cx="420" cy="350" r="4" className="fill-cyan-400 animate-ping" />
          <circle cx="450" cy="380" r="3" className="fill-cyan-400 animate-pulse" />
          <circle cx="380" cy="420" r="3" className="fill-cyan-400 animate-pulse" />
          {/* Connecting lines */}
          <path d="M420,350 L450,380 L380,420" className="stroke-cyan-400/50 stroke-1" />
        </svg>
      </div>

      <div className="relative z-10 text-center max-w-3xl px-6">
        <h2 className="text-5xl md:text-7xl font-bold font-display text-white mb-8 tracking-tight">
          The Future of African <br/>
          <span className="text-cyan-400">Education</span> Starts Here.
        </h2>
        
        <p className="text-xl text-slate-400 mb-12">
          Join 500+ forward-thinking institutions building the next generation of talent.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            className="px-10 py-5 bg-cyan-400 text-navy-900 text-lg font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_40px_rgba(60,225,247,0.4)]"
            onClick={onStart} 
          >
            Begin My Learning Journey
          </button>
          <button className="px-10 py-5 bg-navy-800 text-white border border-white/10 text-lg font-medium rounded-full hover:bg-white/5 transition-colors">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
};