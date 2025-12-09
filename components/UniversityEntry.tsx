import React from 'react';
import { Building2, GraduationCap, BookOpen, FileText, Network, ArrowRight, Server, Globe2 } from 'lucide-react';

interface UniversityEntryProps {
  onStart: () => void;
}

export const UniversityEntry = ({ onStart }: UniversityEntryProps) => {
  return (
    <section className="py-32 bg-[#050A13] relative overflow-hidden border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute right-0 bottom-0 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-10 top-20 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Left: 3D Isometric Campus Visual */}
        <div className="relative h-[600px] flex items-center justify-center perspective-2000 group">
          
          {/* Base Grid Plane */}
          <div className="absolute w-[120%] h-[120%] bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem] transform rotate-x-60 scale-150 opacity-30 pointer-events-none" />

          {/* Central Hub (Admin Block) */}
          <div className="absolute w-40 h-40 bg-navy-800/80 border border-indigo-500/50 rounded-lg transform rotate-x-60 rotate-z-45 shadow-[0_0_50px_rgba(99,102,241,0.2)] z-20 flex items-center justify-center animate-float">
             <div className="absolute inset-0 bg-indigo-500/10" />
             <Building2 size={48} className="text-indigo-400 transform -rotate-z-45 -rotate-x-60" />
             {/* Data Lines */}
             <div className="absolute w-[200px] h-[2px] bg-gradient-to-r from-indigo-500 to-transparent top-1/2 left-1/2 transform -translate-y-1/2 origin-left" />
             <div className="absolute w-[200px] h-[2px] bg-gradient-to-r from-indigo-500 to-transparent top-1/2 left-1/2 transform -translate-y-1/2 origin-left rotate-90" />
             <div className="absolute w-[200px] h-[2px] bg-gradient-to-r from-indigo-500 to-transparent top-1/2 left-1/2 transform -translate-y-1/2 origin-left rotate-180" />
             <div className="absolute w-[200px] h-[2px] bg-gradient-to-r from-indigo-500 to-transparent top-1/2 left-1/2 transform -translate-y-1/2 origin-left -rotate-90" />
          </div>

          {/* Satellite Nodes (Departments) */}
          {[
            { icon: <GraduationCap />, label: "Registrar", pos: "top-10 left-20", color: "text-cyan-400", border: "border-cyan-500/30" },
            { icon: <FileText />, label: "Exams", pos: "top-10 right-20", color: "text-purple-400", border: "border-purple-500/30" },
            { icon: <Server />, label: "SIS Database", pos: "bottom-20 left-20", color: "text-green-400", border: "border-green-500/30" },
            { icon: <Globe2 />, label: "Research", pos: "bottom-20 right-20", color: "text-gold-400", border: "border-gold-500/30" },
          ].map((node, i) => (
            <div 
              key={i}
              className={`absolute ${node.pos} w-32 h-32 bg-navy-900/90 backdrop-blur-md border ${node.border} rounded-xl shadow-2xl flex flex-col items-center justify-center gap-3 transform hover:scale-110 transition-transform duration-500 z-30 animate-float-delayed`}
              style={{ animationDelay: `${i}s` }}
            >
              <div className={`p-3 rounded-full bg-white/5 ${node.color} shadow-lg`}>
                {node.icon}
              </div>
              <span className="text-xs font-bold text-white uppercase tracking-wider">{node.label}</span>
              <div className="absolute inset-0 bg-holo-gradient opacity-20 pointer-events-none rounded-xl" />
            </div>
          ))}

          {/* Connecting Holographic Ring */}
          <div className="absolute w-[500px] h-[500px] border border-indigo-500/20 rounded-full transform rotate-x-60 animate-spin-slow pointer-events-none" />
          <div className="absolute w-[400px] h-[400px] border border-cyan-500/20 rounded-full transform rotate-x-60 animate-spin-slow pointer-events-none" style={{ animationDirection: 'reverse' }} />

        </div>

        {/* Right: Content */}
        <div className="space-y-8 relative z-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-widest">
             <Network size={12} /> CampusOS
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white leading-tight">
            The Operating System for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Modern Universities.</span>
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
            Unify departments, automate course registration, secure transcripts, and manage research—all on one secure, scalable cloud infrastructure.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
             <button 
               onClick={onStart}
               className="group px-8 py-5 bg-indigo-600 text-white font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-indigo-500 transition-colors shadow-[0_0_40px_rgba(79,70,229,0.3)]"
             >
               Activate CampusOS
               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </button>
             <button className="px-8 py-5 bg-transparent border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-colors">
               View Architecture
             </button>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-white/5 pt-8">
             <div>
               <div className="text-2xl font-bold text-white mb-1">99.9%</div>
               <div className="text-xs text-slate-500 uppercase">Uptime</div>
             </div>
             <div>
               <div className="text-2xl font-bold text-white mb-1">Bank-Grade</div>
               <div className="text-xs text-slate-500 uppercase">Security</div>
             </div>
             <div>
               <div className="text-2xl font-bold text-white mb-1">API First</div>
               <div className="text-xs text-slate-500 uppercase">Integrations</div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};