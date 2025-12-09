import React from 'react';
import { PenTool, Beaker, Target, BarChart, ArrowRight, BookOpen } from 'lucide-react';

interface TeacherEntryProps {
  onStart: () => void;
}

export const TeacherEntry = ({ onStart }: TeacherEntryProps) => {
  return (
    <section className="py-24 bg-[#050A13] relative overflow-hidden border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: 3D Hologram Visual */}
        <div className="relative h-[500px] flex items-center justify-center perspective-1000 group">
           {/* Central AI Core */}
           <div className="w-32 h-32 bg-navy-800 rounded-xl border border-white/10 flex items-center justify-center relative z-20 shadow-[0_0_50px_rgba(60,225,247,0.2)] animate-float">
             <div className="absolute inset-0 bg-holo-gradient opacity-50" />
             <div className="w-20 h-20 rounded-lg bg-cyan-500/10 border border-cyan-400/50 flex items-center justify-center animate-pulse-slow">
               <BookOpen size={40} className="text-cyan-400" />
             </div>
           </div>

           {/* Orbiting Cards */}
           {[
             { icon: <PenTool size={20} />, label: "Lesson Plan", color: "text-purple-400", bg: "bg-purple-500/10", pos: "top-10 left-10" },
             { icon: <Beaker size={20} />, label: "Lab Work", color: "text-green-400", bg: "bg-green-500/10", pos: "top-10 right-10" },
             { icon: <Target size={20} />, label: "Assessments", color: "text-red-400", bg: "bg-red-500/10", pos: "bottom-10 left-10" },
             { icon: <BarChart size={20} />, label: "Analytics", color: "text-gold-400", bg: "bg-gold-500/10", pos: "bottom-10 right-10" },
           ].map((card, i) => (
             <div 
               key={i} 
               className={`absolute ${card.pos} p-4 rounded-xl bg-navy-900 border border-white/10 flex items-center gap-3 w-48 shadow-xl transition-all duration-500 hover:scale-105 hover:border-white/20 z-10 animate-float-delayed`}
               style={{ animationDelay: `${i * 1.5}s` }}
             >
               <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
                 {card.icon}
               </div>
               <span className="text-sm font-bold text-white">{card.label}</span>
             </div>
           ))}

           {/* Connecting Lines (SVG) */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0">
             <circle cx="50%" cy="50%" r="150" fill="none" stroke="#3CE1F7" strokeWidth="1" strokeDasharray="4 4" className="animate-spin-slow" style={{ animationDuration: '20s' }} />
             <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="#3CE1F7" strokeWidth="1" />
             <line x1="50%" y1="50%" x2="80%" y2="20%" stroke="#3CE1F7" strokeWidth="1" />
             <line x1="50%" y1="50%" x2="20%" y2="80%" stroke="#3CE1F7" strokeWidth="1" />
             <line x1="50%" y1="50%" x2="80%" y2="80%" stroke="#3CE1F7" strokeWidth="1" />
           </svg>
        </div>

        {/* Right: Content */}
        <div className="space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-widest">
             For Educators
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight">
            Save Time. Teach Smarter. <br/>
            <span className="text-cyan-400">Track Progress Instantly.</span>
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed">
            Powered by LearnStack’s AI classroom tools. Automate grading, generate lesson plans in seconds, and get real-time insights into student performance.
          </p>
          
          <button 
            onClick={onStart}
            className="group px-8 py-4 bg-white text-navy-900 font-bold rounded-xl flex items-center gap-3 hover:bg-cyan-50 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            Set Up My Teacher Workspace
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};