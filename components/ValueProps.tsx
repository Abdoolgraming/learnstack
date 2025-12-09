import React from 'react';
import { Shield, BrainCircuit, Landmark } from 'lucide-react';

const cards = [
  {
    title: "For Schools",
    desc: "Automated administration, finance tracking, and real-time attendance monitoring.",
    icon: <Shield className="w-8 h-8 text-cyan-400 icon-animate-draw group-hover:icon-glow" strokeWidth={1.5} />,
    gradient: "from-cyan-500/10 via-cyan-500/5 to-transparent",
    border: "group-hover:border-cyan-500/50",
    glow: "bg-cyan-500"
  },
  {
    title: "For Students",
    desc: "AI-powered personalized learning paths, instant feedback, and digital portfolios.",
    icon: <BrainCircuit className="w-8 h-8 text-purple-400 icon-animate-draw group-hover:icon-glow" strokeWidth={1.5} />,
    gradient: "from-purple-500/10 via-purple-500/5 to-transparent",
    border: "group-hover:border-purple-500/50",
    glow: "bg-purple-500"
  },
  {
    title: "For Government",
    desc: "Macro-analytics heatmap, resource allocation tracking, and unified reporting.",
    icon: <Landmark className="w-8 h-8 text-gold-400 icon-animate-draw group-hover:icon-glow" strokeWidth={1.5} />,
    gradient: "from-amber-500/10 via-amber-500/5 to-transparent",
    border: "group-hover:border-amber-500/50",
    glow: "bg-amber-500"
  }
];

export const ValueProps = () => {
  return (
    <section className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute left-0 top-0 w-full h-full bg-[linear-gradient(to_bottom,#0A1321,transparent_20%,transparent_80%,#0A1321)] pointer-events-none z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div 
              key={idx}
              className={`group relative p-8 rounded-2xl bg-navy-800/40 border border-white/5 hover:-translate-y-2 transition-all duration-500 backdrop-blur-sm overflow-hidden ${card.border}`}
            >
              {/* Holographic Overlay on Card */}
              <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none mix-blend-soft-light" />
              
              {/* Gradient BG on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300 relative overflow-hidden`}>
                  {/* Icon Glow */}
                  <div className={`absolute inset-0 ${card.glow} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 font-display">{card.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              {/* Bottom Line */}
              <div className={`absolute bottom-0 left-8 right-8 h-[1px] ${card.glow} opacity-0 group-hover:opacity-50 blur-[2px] transition-opacity duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};