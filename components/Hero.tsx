import React from 'react';
import { Activity, BarChart2, Users, Layers, Zap, Search, Bell, Settings, LayoutDashboard, Globe2, Radio, PlayCircle } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { name: 'Mon', val: 45 },
  { name: 'Tue', val: 52 },
  { name: 'Wed', val: 38 },
  { name: 'Thu', val: 65 },
  { name: 'Fri', val: 58 },
  { name: 'Sat', val: 48 },
  { name: 'Sun', val: 62 },
];

interface HeroProps {
  onStart: () => void;
}

export const Hero = ({ onStart }: HeroProps) => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Dynamic Background Ambience */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Content */}
        <div className="space-y-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-900/30 border border-cyan-500/30 text-xs font-semibold text-cyan-400 uppercase tracking-widest backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Live for Students & Schools
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-[1.05] tracking-tight">
            Your Personal <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-200 to-blue-500 drop-shadow-[0_0_30px_rgba(60,225,247,0.3)]">Study Coach.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed font-light">
            Built for real students. Learn faster, prepare smarter, and stay focused with Africa's unified education OS.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto group relative px-8 py-4 bg-cyan-400 text-navy-900 font-bold rounded-xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(60,225,247,0.4)]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:animate-shimmer" />
              <span className="relative flex items-center justify-center gap-2">
                Start Learning — It's Free
                <PlayCircle className="w-5 h-5 fill-current" />
              </span>
            </button>
            
            <button className="w-full sm:w-auto px-8 py-4 bg-white/[0.03] border border-white/10 text-white font-semibold rounded-xl hover:bg-white/[0.08] transition-all flex items-center justify-center gap-2 group">
              For Schools
              <div className="w-1.5 h-1.5 rounded-full bg-gold-400 group-hover:scale-125 transition-transform shadow-[0_0_10px_#F2C94C]" />
            </button>
          </div>

          <div className="pt-8 flex items-center gap-4 text-sm text-slate-500 border-t border-white/5">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-navy-900 bg-slate-800 flex items-center justify-center text-xs text-white ring-2 ring-transparent">
                  <Users size={14} className="text-slate-400" strokeWidth={1.5} />
                </div>
              ))}
            </div>
            <span className="font-medium">Trusted by <span className="text-white">500k+ Students</span></span>
          </div>
        </div>

        {/* Right 3D Visual - High Fidelity UI Mockup */}
        <div className="relative perspective-1000 h-[600px] w-full flex items-center justify-center">
          
          {/* Main Dashboard Panel */}
          <div className="absolute w-[95%] md:w-[650px] bg-[#0F1623] rounded-2xl border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] transform rotate-y-[-12deg] rotate-x-[8deg] hover:rotate-y-[-5deg] hover:rotate-x-[4deg] transition-transform duration-1000 ease-out z-20 animate-float overflow-hidden">
            
            {/* Holographic Overlay Layer */}
            <div className="absolute inset-0 bg-holo-gradient opacity-50 pointer-events-none z-30" />
            <div className="absolute inset-0 holo-shimmer-bg opacity-10 animate-holo-shimmer pointer-events-none z-30" />
            
            {/* Reflection/Sheen */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-40" />

            {/* App Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#131b2c] rounded-t-2xl relative z-20">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex items-center gap-4 bg-navy-900/50 px-4 py-1.5 rounded-lg border border-white/5 w-64">
                <Search size={14} className="text-slate-500" />
                <div className="h-2 w-24 bg-white/5 rounded-full" />
              </div>
              <div className="flex gap-4 text-slate-500">
                <Bell size={16} strokeWidth={1.5} className="hover:text-cyan-400 transition-colors" />
                <Settings size={16} strokeWidth={1.5} className="hover:text-cyan-400 transition-colors" />
              </div>
            </div>

            {/* App Body */}
            <div className="p-6 grid grid-cols-12 gap-6 h-[380px] relative z-20">
              
              {/* Sidebar */}
              <div className="hidden md:block col-span-3 space-y-4">
                 {[
                   { icon: LayoutDashboard, label: 'Dash' },
                   { icon: Globe2, label: 'Net' },
                   { icon: Users, label: 'User' },
                   { icon: Layers, label: 'Stack' },
                   { icon: BarChart2, label: 'Stats' }
                 ].map((item, i) => (
                   <div key={i} className={`flex items-center gap-3 p-2 rounded-lg ${i === 0 ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-500'}`}>
                     <item.icon size={16} strokeWidth={1.5} className={`${i === 0 ? 'icon-animate-draw icon-glow' : ''}`} />
                     <div className={`h-2 rounded-full w-full ${i === 0 ? 'bg-cyan-400/20' : 'bg-slate-800'}`} />
                   </div>
                 ))}
              </div>

              {/* Main Area */}
              <div className="col-span-12 md:col-span-9 grid grid-cols-2 gap-4">
                {/* Chart Widget */}
                <div className="col-span-2 bg-navy-800/50 rounded-xl p-5 border border-white/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                  <div className="flex justify-between items-center mb-6 relative z-10">
                    <div>
                      <h3 className="text-sm font-medium text-white">Engagement Overview</h3>
                      <p className="text-xs text-slate-500 mt-1">Weekly student activity</p>
                    </div>
                    <div className="text-sm font-bold text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">+12.5%</div>
                  </div>
                  <div className="h-32 w-full relative z-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data} barGap={4}>
                         <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
                         <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                        <Bar dataKey="val" fill="#3CE1F7" radius={[4, 4, 4, 4]} barSize={24} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Stat 1 */}
                <div className="bg-gradient-to-br from-purple-500/10 via-navy-800/50 to-navy-800/50 rounded-xl p-5 border border-white/5 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-holo-gradient opacity-10" />
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 mb-3 relative z-10 group-hover:scale-110 transition-transform">
                    <Activity size={18} strokeWidth={1.5} className="icon-animate-draw" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1 relative z-10">98.2%</div>
                  <div className="text-xs text-slate-400 relative z-10">Attendance Rate</div>
                </div>

                {/* Stat 2 */}
                <div className="bg-gradient-to-br from-orange-500/10 via-navy-800/50 to-navy-800/50 rounded-xl p-5 border border-white/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-holo-gradient opacity-10" />
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 mb-3 relative z-10 group-hover:scale-110 transition-transform">
                    <Users size={18} strokeWidth={1.5} className="icon-animate-draw" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1 relative z-10">14.5k</div>
                  <div className="text-xs text-slate-400 relative z-10">Active Students</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating UI Card - Status */}
          <div className="absolute -right-4 top-24 w-48 p-4 glass-panel rounded-xl transform translate-z-10 animate-float-delayed z-30 overflow-hidden">
             <div className="absolute inset-0 bg-holo-gradient opacity-30" />
             <div className="flex items-center gap-3 relative z-10">
               <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 ring-2 ring-green-500/20">
                 <Radio size={18} className="animate-pulse icon-glow" strokeWidth={2} />
               </div>
               <div>
                 <div className="text-xs text-slate-400 font-medium">System Status</div>
                 <div className="text-sm font-bold text-white">All Operational</div>
               </div>
             </div>
          </div>

          {/* Floating UI Card - Live Feed */}
          <div className="absolute -left-8 bottom-32 w-60 p-4 bg-[#0F1623] rounded-xl border border-cyan-500/30 transform translate-z-20 animate-float z-40 shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden">
             <div className="absolute inset-0 bg-holo-gradient opacity-20" />
             <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2 relative z-10">
               <span className="text-[10px] tracking-wider text-cyan-400 font-bold uppercase">Live Activity</span>
               <div className="flex gap-1">
                 <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
                 <span className="w-1 h-1 rounded-full bg-cyan-400/50" />
                 <span className="w-1 h-1 rounded-full bg-cyan-400/20" />
               </div>
             </div>
             <div className="space-y-3 relative z-10">
               {[1, 2].map(i => (
                 <div key={i} className="flex gap-2 items-center">
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                        <Activity size={12} className="text-slate-500" strokeWidth={1} />
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 w-24 bg-white/20 rounded-full" />
                      <div className="h-1.5 w-16 bg-white/10 rounded-full" />
                    </div>
                 </div>
               ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};