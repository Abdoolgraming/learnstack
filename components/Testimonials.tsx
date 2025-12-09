import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  return (
    <section className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left: 3D Student Avatar Visual */}
        <div className="relative h-[500px] w-full flex items-center justify-center bg-navy-900 rounded-3xl border border-white/5 overflow-hidden group">
          <div className="absolute inset-0 bg-holo-gradient opacity-20" />
          
          {/* Decorative Elements */}
          <div className="absolute top-10 right-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-pulse-slow" />
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-xl animate-pulse-slow delay-1000" />
          
          {/* Avatar Container */}
          <div className="relative z-10 w-64 h-64 bg-gradient-to-tr from-navy-800 to-navy-700 rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-float border border-white/10">
             <div className="text-8xl">👩‍🎓</div>
             
             {/* Orbiting Elements */}
             <div className="absolute w-full h-full border border-cyan-500/20 rounded-full animate-spin" style={{ animationDuration: '10s' }} />
             <div className="absolute w-[120%] h-[120%] border border-purple-500/10 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
             
             {/* Stats Badge */}
             <div className="absolute -bottom-4 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2">
               <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
               <span className="text-xs font-bold text-white">Top 1% Student</span>
             </div>
          </div>
        </div>

        {/* Right: Testimonial Content */}
        <div className="space-y-8">
          <Quote className="text-cyan-400 w-12 h-12 opacity-50" />
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white leading-tight">
            "LearnStack didn't just help me pass. It helped me <span className="text-cyan-400">understand</span>."
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed">
            I used to drown in PDFs and missed lectures. The personalized StudyFeed and AI Coach helped me identify my weak spots in Calculus immediately.
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-white/5">
             <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center text-navy-900 font-bold text-lg">Z</div>
             <div>
               <div className="text-white font-bold">Zainab A.</div>
               <div className="text-cyan-400 text-sm">Computer Science Student, UNILAG</div>
             </div>
             <div className="ml-auto flex gap-1">
               {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-gold-400 fill-current" />)}
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};