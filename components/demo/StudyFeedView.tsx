import React from 'react';
import { PlayCircle, HelpCircle, Bell, Clock, MoreHorizontal, MessageSquare, Heart } from 'lucide-react';

export const StudyFeedView = () => {
  return (
    <div className="h-full flex justify-center overflow-y-auto p-1 scrollbar-hide">
      <div className="w-full max-w-md space-y-4">
        
        <h2 className="text-xl font-bold text-white mb-6 sticky top-0 bg-[#050A13]/80 backdrop-blur-md py-4 z-20 border-b border-white/5 flex justify-between items-center">
          StudyFeed
          <div className="text-xs font-normal text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full border border-cyan-500/20">Live</div>
        </h2>

        {/* Micro-Lesson Card */}
        <div className="glass-panel p-0 rounded-2xl overflow-hidden group">
          <div className="h-40 bg-gradient-to-br from-blue-600 to-purple-600 relative p-4 flex flex-col justify-end">
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-2 py-1 rounded text-xs text-white font-medium flex items-center gap-1">
              <Clock size={12} /> 5 min
            </div>
            <div className="relative z-10">
              <div className="text-xs text-white/80 font-medium mb-1 uppercase tracking-wide">Computer Science</div>
              <h3 className="text-lg font-bold text-white">Intro to Python: Lists & Dictionaries</h3>
            </div>
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center">
               <PlayCircle size={48} className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" />
            </div>
          </div>
          <div className="p-4 flex items-center justify-between bg-navy-800/50">
             <div className="flex items-center gap-2">
               <div className="w-6 h-6 rounded-full bg-cyan-500" />
               <span className="text-xs text-slate-300">Prof. David K.</span>
             </div>
             <button className="text-sm font-bold text-cyan-400 hover:text-white transition-colors">Start Lesson</button>
          </div>
        </div>

        {/* Quiz Card */}
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-orange-400 relative overflow-hidden hover:translate-y-[-2px] transition-transform duration-300">
           <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-[40px] pointer-events-none" />
           <div className="flex justify-between items-start mb-3 relative z-10">
             <div className="flex items-center gap-2">
               <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400">
                 <HelpCircle size={18} />
               </div>
               <div>
                 <h3 className="text-white font-bold">Calculus Week 3 Quiz</h3>
                 <p className="text-xs text-slate-400">Derivatives & Limits</p>
               </div>
             </div>
             <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-2 py-1 rounded">Hard</span>
           </div>
           
           <div className="w-full bg-navy-900 rounded-lg p-3 mb-3 border border-white/5 relative z-10">
             <p className="text-sm text-slate-300">What is the derivative of <span className="font-mono text-cyan-400">sin(x)</span>?</p>
           </div>
           
           <button className="w-full py-2 bg-white/5 border border-white/10 hover:bg-orange-500 hover:border-orange-500 hover:text-navy-900 text-white text-sm font-bold rounded-lg transition-all relative z-10">
             Take Quiz
           </button>
        </div>

        {/* Update Card */}
        <div className="glass-panel p-5 rounded-2xl hover:bg-white/[0.02] transition-colors">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-700 border border-white/10" />
              <div>
                <div className="text-sm font-bold text-white">University Admin</div>
                <div className="text-xs text-slate-500">2 hours ago</div>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white"><MoreHorizontal size={16} /></button>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            📢 <span className="font-bold text-white">Campus Announcement:</span> Library maintenance is scheduled for this Saturday. Online resources remain available 24/7 via the portal.
          </p>
          <div className="flex items-center gap-6 border-t border-white/5 pt-3">
            <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-pink-400 transition-colors">
              <Heart size={14} /> 24
            </button>
            <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors">
              <MessageSquare size={14} /> 5 Comments
            </button>
          </div>
        </div>

        {/* Loading Skeleton for infinite scroll */}
        <div className="w-full h-24 rounded-2xl bg-white/5 animate-pulse" />

      </div>
    </div>
  );
};