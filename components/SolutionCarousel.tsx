import React, { useState } from 'react';
import { ChevronRight, ArrowRight, Layers } from 'lucide-react';

const panels = [
  {
    id: 1,
    title: "SchoolOS",
    subtitle: "Complete Management",
    desc: "Automated admin, finance tracking, and real-time attendance.",
    color: "from-cyan-400 to-blue-600",
    bg: "bg-cyan-500/10"
  },
  {
    id: 2,
    title: "StudyFeed",
    subtitle: "Student Engagement",
    desc: "Social learning interface for modern students to connect.",
    color: "from-purple-400 to-pink-600",
    bg: "bg-purple-500/10"
  },
  {
    id: 3,
    title: "CampusOS",
    subtitle: "University Logic",
    desc: "Seamless course registration and transcript generation.",
    color: "from-amber-400 to-orange-600",
    bg: "bg-amber-500/10"
  },
  {
    id: 4,
    title: "GovTech",
    subtitle: "Ministry Oversight",
    desc: "Real-time heatmaps of national educational performance.",
    color: "from-emerald-400 to-teal-600",
    bg: "bg-emerald-500/10"
  }
];

export const SolutionCarousel = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="solutions" className="py-32 bg-navy-900 overflow-hidden relative">
       {/* Background Glow */}
       <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* Text Content */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight">
            Modular Power for <br/> 
            <span className="text-cyan-400">Every Stakeholder</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Switch between modules to see how LearnStack adapts to specific institutional needs.
          </p>
          
          <div className="space-y-3">
            {panels.map((panel, idx) => (
              <button
                key={panel.id}
                onClick={() => setActive(idx)}
                className={`w-full text-left p-5 rounded-xl transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${
                  active === idx 
                    ? 'bg-white/5 border border-cyan-500/30 shadow-[0_0_30px_rgba(60,225,247,0.1)]' 
                    : 'hover:bg-white/[0.02] border border-transparent hover:border-white/5'
                }`}
              >
                {active === idx && <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400" />}
                {active === idx && <div className="absolute inset-0 bg-holo-gradient opacity-20 pointer-events-none" />}
                
                <div>
                  <h3 className={`text-lg font-bold mb-1 transition-colors ${active === idx ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                    {panel.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-1">{panel.desc}</p>
                </div>
                
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${active === idx ? 'bg-cyan-400 text-navy-900' : 'bg-transparent text-slate-600 group-hover:bg-white/5'}`}>
                   {active === idx ? <ChevronRight size={18} /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3D Visual Carousel */}
        <div className="relative h-[600px] w-full flex items-center justify-center perspective-1000">
          {panels.map((panel, idx) => {
            const isActive = active === idx;
            const isBefore = idx < active;
            
            // Calculate stacking transform
            let transformClass = '';
            let zIndex = 0;
            let opacity = 'opacity-0';
            let blur = '';

            if (isActive) {
              transformClass = 'translate-x-0 rotate-y-0 rotate-z-0 scale-100';
              zIndex = 30;
              opacity = 'opacity-100';
            } else if (isBefore) {
              transformClass = '-translate-x-[120%] rotate-y-[-45deg] scale-75';
              zIndex = 10;
              opacity = 'opacity-0';
            } else {
              // Stack cards behind
              const offset = idx - active;
              transformClass = `translate-x-${offset * 40}px translate-y-${offset * -10}px -rotate-y-12 scale-${100 - (offset * 5)}`;
              zIndex = 20 - offset;
              opacity = offset === 1 ? 'opacity-40' : offset === 2 ? 'opacity-20' : 'opacity-0';
              blur = 'blur-sm';
            }

            return (
              <div
                key={panel.id}
                className={`absolute w-[340px] md:w-[400px] aspect-[4/5] transition-all duration-700 cubic-bezier(0.25, 0.46, 0.45, 0.94) ${transformClass} ${zIndex} ${opacity} ${blur}`}
                style={{ 
                  transform: isActive 
                    ? 'translateX(0) rotateY(0deg) scale(1)' 
                    : isBefore 
                      ? 'translateX(-150%) rotateY(-30deg) scale(0.8)' 
                      : `translateX(${40 * (idx - active)}px) translateZ(-${50 * (idx - active)}px) rotateY(-10deg) scale(${1 - (0.05 * (idx - active))})` 
                }}
              >
                {/* Glass Border Container */}
                <div className="w-full h-full rounded-2xl p-1 bg-gradient-to-br from-white/10 to-white/0 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group">
                  
                  {/* Holographic Sheen on entire card */}
                  <div className="absolute inset-0 bg-holo-gradient opacity-20 z-40 pointer-events-none mix-blend-overlay" />
                  <div className="absolute inset-0 holo-shimmer-bg opacity-10 animate-holo-shimmer z-40 pointer-events-none" />

                  {/* Inner Content */}
                  <div className="w-full h-full rounded-xl bg-[#131b2c] relative overflow-hidden flex flex-col">
                    
                    {/* Header Image Area */}
                    <div className={`h-1/3 w-full bg-gradient-to-br ${panel.color} p-6 relative`}>
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="relative z-10 flex flex-col justify-between h-full">
                         <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center text-white font-bold">
                           <Layers size={20} strokeWidth={1.5} className="icon-animate-draw" />
                         </div>
                         <h3 className="text-2xl font-bold text-white">{panel.title}</h3>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                       <div className="space-y-4">
                         <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{panel.subtitle}</div>
                         <div className="space-y-3">
                           <div className="h-2 w-full bg-white/5 rounded-full" />
                           <div className="h-2 w-5/6 bg-white/5 rounded-full" />
                           <div className="h-2 w-4/6 bg-white/5 rounded-full" />
                         </div>
                         <div className="grid grid-cols-2 gap-3 mt-4">
                           <div className="h-20 rounded-lg bg-white/5 border border-white/5" />
                           <div className="h-20 rounded-lg bg-white/5 border border-white/5" />
                         </div>
                       </div>
                       
                       <button className="w-full py-3 rounded-lg border border-white/10 text-sm font-medium text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2 group/btn">
                         Explore Module <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                       </button>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};