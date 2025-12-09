import React from 'react';
import { ArrowLeft, Globe2, Zap, Shield, Users } from 'lucide-react';
import { Logo } from '../ui/Logo';

export const AboutPage = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-[#0A1321] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0A1321,transparent_20%,transparent_80%,#0A1321)] pointer-events-none z-10" />
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-navy-800/50 to-transparent pointer-events-none" />
      
      {/* Nav */}
      <div className="absolute top-0 left-0 right-0 p-6 z-50 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
           <Logo className="w-8 h-8" />
           <span className="font-bold text-white text-xl">LearnStack.</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
        >
          <ArrowLeft size={18} /> Back to Home
        </button>
      </div>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
           <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
             Our Vision
           </div>
           <h1 className="text-5xl md:text-7xl font-bold font-display text-white leading-tight mb-8">
             Unifying Africa's <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Knowledge Grid</span>
           </h1>
           <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
             We are building the digital backbone for the continent's education system. One platform to connect every student, school, and ministry.
           </p>
        </div>
      </div>

      {/* Map Visualization (Abstract) */}
      <div className="relative h-[400px] max-w-5xl mx-auto mb-20 flex items-center justify-center">
         <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
         </div>
         {/* Simple SVG Map Outline */}
         <svg viewBox="0 0 800 800" className="w-full h-full opacity-30 drop-shadow-[0_0_15px_rgba(60,225,247,0.5)]">
            <path 
              d="M420,200 Q550,220 580,350 T550,550 T400,650 T250,500 T280,300 Q320,180 420,200 Z" 
              fill="none" 
              stroke="#3CE1F7" 
              strokeWidth="1.5"
              className="animate-float"
            />
            {/* Nodes */}
            {[
              {cx:420, cy:350}, {cx:450, cy:380}, {cx:380, cy:420}, {cx:480, cy:300}, {cx:350, cy:480}
            ].map((p, i) => (
              <g key={i}>
                <circle cx={p.cx} cy={p.cy} r="4" className="fill-cyan-400 animate-pulse" />
                <circle cx={p.cx} cy={p.cy} r="20" className="stroke-cyan-400/20 fill-none animate-ping" />
              </g>
            ))}
         </svg>
      </div>

      {/* Mission Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-8">
           {[
             {
               icon: <Shield size={32} />,
               title: "Digitize Institutions",
               desc: "Moving schools from paper to cloud with secure, tamper-proof records.",
               color: "text-purple-400",
               border: "group-hover:border-purple-500/50"
             },
             {
               icon: <Zap size={32} />,
               title: "Empower Students",
               desc: "Providing AI-driven tools and global access to learning resources.",
               color: "text-cyan-400",
               border: "group-hover:border-cyan-500/50"
             },
             {
               icon: <Globe2 size={32} />,
               title: "Unify Data",
               desc: "Creating a single source of truth for national educational planning.",
               color: "text-gold-400",
               border: "group-hover:border-gold-500/50"
             }
           ].map((card, i) => (
             <div key={i} className={`p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group ${card.border}`}>
               <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 ${card.color}`}>
                 {card.icon}
               </div>
               <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
               <p className="text-slate-400 leading-relaxed">{card.desc}</p>
             </div>
           ))}
        </div>
      </div>
      
    </div>
  );
};