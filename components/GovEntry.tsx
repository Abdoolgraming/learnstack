import React from 'react';
import { Landmark, Map, Database, Cpu, ArrowRight, ShieldCheck } from 'lucide-react';

interface GovEntryProps {
  onStart: () => void;
}

export const GovEntry = ({ onStart }: GovEntryProps) => {
  return (
    <section className="py-32 bg-[#02060C] relative overflow-hidden border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] perspective-1000 transform rotate-x-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* Left: Content */}
        <div className="space-y-8 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
             <Landmark size={12} /> Government & Ministries
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight">
            Education Intelligence <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Command Centre.</span>
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed">
            One platform to manage all schools, track every student, and optimize state-wide learning outcomes in real-time.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
             <button 
               onClick={onStart}
               className="group px-8 py-5 bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-emerald-500 transition-colors shadow-[0_0_40px_rgba(16,185,129,0.3)]"
             >
               Enter Command Centre
               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </button>
          </div>

          <div className="flex items-center gap-6 pt-4">
             <div className="flex items-center gap-2 text-sm text-slate-400">
               <ShieldCheck className="text-emerald-400" size={16} /> 
               <span>Gov-Cloud Secure</span>
             </div>
             <div className="flex items-center gap-2 text-sm text-slate-400">
               <Database className="text-emerald-400" size={16} /> 
               <span>Unified Census Data</span>
             </div>
          </div>
        </div>

        {/* Right: 3D Map Visual */}
        <div className="relative h-[600px] flex items-center justify-center perspective-1000 group order-1 lg:order-2">
           
           {/* Floating Map Layers */}
           <div className="relative w-full h-full flex items-center justify-center transform rotate-x-12 rotate-y-[-10deg] group-hover:rotate-y-[-5deg] transition-all duration-1000">
              
              {/* Base Map Layer */}
              <div className="absolute w-[500px] h-[400px] bg-navy-900/80 border border-emerald-500/30 rounded-2xl backdrop-blur-md shadow-2xl flex items-center justify-center transform translate-z-0">
                 {/* Stylized Map SVG */}
                 <svg viewBox="0 0 200 160" className="w-full h-full opacity-20 stroke-emerald-500 fill-none stroke-[0.5]">
                    <path d="M20,80 Q50,20 100,40 T180,80 T100,140 T20,80 Z" />
                    <grid />
                 </svg>
                 <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent rounded-2xl" />
              </div>

              {/* Data Layer (Floating above) */}
              <div className="absolute w-[500px] h-[400px] pointer-events-none transform translate-z-12 flex items-center justify-center">
                 {/* Hotspots */}
                 {[
                   { t: '20%', l: '30%', delay: '0s' },
                   { t: '50%', l: '60%', delay: '1s' },
                   { t: '70%', l: '20%', delay: '2s' },
                   { t: '40%', l: '80%', delay: '1.5s' },
                 ].map((dot, i) => (
                   <div key={i} className="absolute w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_20px_#34d399] animate-pulse" style={{ top: dot.t, left: dot.l, animationDelay: dot.delay }}>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy-950 border border-emerald-500/50 px-2 py-1 rounded text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        School Cluster #{i+1}
                      </div>
                   </div>
                 ))}
                 
                 {/* Connection Lines */}
                 <svg className="absolute inset-0 w-full h-full stroke-emerald-400/30 stroke-1 fill-none">
                    <path d="M150,200 L300,240 L100,280" className="animate-draw" />
                 </svg>
              </div>

              {/* AI Satellite Orb */}
              <div className="absolute top-0 right-10 w-24 h-24 bg-emerald-500/10 rounded-full border border-emerald-400/30 flex items-center justify-center backdrop-blur-xl shadow-[0_0_50px_rgba(16,185,129,0.2)] animate-float transform translate-z-24">
                 <Cpu size={32} className="text-emerald-400" />
                 <div className="absolute inset-0 border border-emerald-400/20 rounded-full animate-spin-slow" />
              </div>

              {/* Floating Stat Cards */}
              <div className="absolute bottom-10 -left-10 w-48 bg-navy-900/90 border border-white/10 p-4 rounded-xl shadow-xl transform translate-z-20 animate-float-delayed">
                 <div className="text-xs text-slate-400 uppercase font-bold mb-1">State Attendance</div>
                 <div className="text-2xl font-bold text-white">94.2%</div>
                 <div className="h-1 w-full bg-navy-800 mt-2 rounded-full overflow-hidden">
                   <div className="h-full w-[94%] bg-emerald-400" />
                 </div>
              </div>

           </div>

        </div>

      </div>
    </section>
  );
};