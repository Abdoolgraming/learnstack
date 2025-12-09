import React from 'react';
import { Building2, Users, FileText, CreditCard, ArrowRight, Settings, PieChart } from 'lucide-react';

interface AdminEntryProps {
  onStart: () => void;
}

export const AdminEntry = ({ onStart }: AdminEntryProps) => {
  return (
    <section className="py-24 bg-[#0A1321] relative overflow-hidden border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute left-0 bottom-0 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Content */}
        <div className="space-y-8 order-2 lg:order-1">
          <div className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
             For School Owners & Admins
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight">
            Run Your School on <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-orange-500">Autopilot.</span>
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed">
            Attendance, result processing, fees, and timetables—all managed from one powerful, unified command center.
          </p>
          
          <button 
            onClick={onStart}
            className="group px-8 py-4 bg-gold-400 text-navy-900 font-bold rounded-xl flex items-center gap-3 hover:bg-gold-300 transition-colors shadow-[0_0_30px_rgba(242,201,76,0.2)]"
          >
            Launch School Admin Setup
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Right: 3D Control Panel Visual */}
        <div className="relative h-[500px] flex items-center justify-center perspective-1000 group order-1 lg:order-2">
           
           {/* Main Console Base */}
           <div className="w-[80%] h-[300px] bg-navy-800 rounded-xl border border-white/10 shadow-2xl transform rotate-x-12 rotate-y-[-12deg] group-hover:rotate-y-[-5deg] transition-all duration-700 relative z-10 flex flex-col overflow-hidden">
             {/* Screen Gloss */}
             <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-20" />
             
             {/* Header */}
             <div className="h-10 border-b border-white/10 bg-navy-900 flex items-center px-4 gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500" />
               <div className="w-3 h-3 rounded-full bg-yellow-500" />
               <div className="w-3 h-3 rounded-full bg-green-500" />
             </div>

             {/* Dashboard Mockup */}
             <div className="flex-1 p-4 grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-3">
                  <div className="h-20 bg-navy-900 rounded-lg border border-white/5 p-3 relative overflow-hidden">
                    <div className="text-xs text-slate-500">Revenue</div>
                    <div className="text-lg font-bold text-white">$124k</div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gold-400" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-16 bg-navy-900 rounded-lg border border-white/5" />
                    <div className="h-16 bg-navy-900 rounded-lg border border-white/5" />
                  </div>
                </div>
                <div className="col-span-1 bg-navy-900 rounded-lg border border-white/5 p-2 space-y-2">
                  {[1,2,3,4].map(i => <div key={i} className="h-1.5 bg-white/10 rounded-full w-full" />)}
                </div>
             </div>
           </div>

           {/* Floating Holographic Widgets */}
           {[
             { icon: <PieChart size={24} />, label: "Analytics", pos: "top-0 right-10", delay: "0s" },
             { icon: <CreditCard size={24} />, label: "Fees", pos: "bottom-10 left-0", delay: "2s" },
             { icon: <Users size={24} />, label: "Staff", pos: "top-20 left-10", delay: "4s" },
             { icon: <FileText size={24} />, label: "Results", pos: "bottom-20 right-0", delay: "1s" },
           ].map((item, i) => (
             <div 
               key={i}
               className={`absolute ${item.pos} bg-navy-900/90 backdrop-blur-md border border-gold-500/30 p-4 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center gap-3 animate-float-delayed z-20 hover:scale-110 transition-transform`}
               style={{ animationDelay: item.delay }}
             >
               <div className="p-2 bg-gold-500/10 rounded-lg text-gold-400">
                 {item.icon}
               </div>
               <span className="font-bold text-white text-sm">{item.label}</span>
             </div>
           ))}

           {/* Base Glow Ring */}
           <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[400px] h-[100px] bg-gold-500/20 rounded-[100%] blur-3xl -z-10 animate-pulse-slow" />

        </div>

      </div>
    </section>
  );
};