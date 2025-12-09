import React, { useState, useRef } from 'react';
import { FileWarning, AlertCircle, XCircle, CheckCircle, Smartphone, MessageSquare } from 'lucide-react';

export const ProblemSolution = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section className="py-24 bg-[#0A1321] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">
          Cut Through the <span className="text-cyan-400">Noise</span>
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Students are overwhelmed by distractions. LearnStack replaces chaos with clarity.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div 
          ref={containerRef}
          className="relative w-full h-[500px] rounded-2xl overflow-hidden cursor-ew-resize border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] select-none group"
          onMouseMove={handleMouseMove}
          onTouchMove={handleMouseMove}
        >
          {/* Right Image (Solution - Clarity - Bottom Layer) */}
          <div className="absolute inset-0 bg-navy-900 flex items-center justify-center overflow-hidden">
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/20 via-navy-900 to-navy-900 relative">
               <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-4 p-8 opacity-80">
                 {/* Organized Dashboard Grid */}
                 <div className="col-span-2 row-span-4 bg-navy-800 border border-cyan-500/20 rounded-xl p-4 flex flex-col gap-4">
                   <div className="w-full h-32 bg-cyan-500/10 rounded-lg animate-pulse-slow"></div>
                   <div className="w-full h-full bg-navy-900/50 rounded-lg border border-white/5"></div>
                 </div>
                 <div className="col-span-4 row-span-2 bg-navy-800 border border-cyan-500/20 rounded-xl p-4 flex gap-4">
                   <div className="flex-1 bg-navy-900/50 rounded-lg"></div>
                   <div className="flex-1 bg-navy-900/50 rounded-lg"></div>
                   <div className="flex-1 bg-navy-900/50 rounded-lg"></div>
                 </div>
               </div>
               
               {/* Focus Badge */}
               <div className="absolute top-12 right-12 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 backdrop-blur-md shadow-[0_0_20px_rgba(60,225,247,0.2)]">
                 <CheckCircle size={16} /> Deep Focus
               </div>
            </div>
          </div>

          {/* Left Image (Problem - Distraction - Top Layer with Clip Path) */}
          <div 
            className="absolute inset-0 bg-[#1A1512] overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
             {/* Distraction Background */}
             <div className="w-full h-full relative opacity-60">
               {/* Floating Social Media & Chat Bubbles */}
               <div className="absolute inset-0 flex flex-wrap content-center justify-center gap-8 rotate-6 scale-110">
                 {Array.from({length: 12}).map((_, i) => (
                   <div 
                    key={i} 
                    className="w-40 h-48 bg-[#2A201C] border border-orange-500/20 p-4 shadow-xl flex flex-col gap-2 transform"
                    style={{ transform: `rotate(${Math.random() * 30 - 15}deg)` }}
                   >
                     <div className="flex justify-between text-orange-500/50"><Smartphone size={16} /><MessageSquare size={16} /></div>
                     <div className="w-full h-24 bg-white/5 rounded mt-2 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/20 animate-pulse" />
                     </div>
                     <div className="mt-auto w-full h-8 bg-red-500/10 rounded flex items-center justify-center text-xs text-red-400 font-mono">NOTIFICATION</div>
                   </div>
                 ))}
               </div>
               <div className="absolute inset-0 bg-orange-900/20 mix-blend-overlay"></div>
               <div className="absolute top-12 left-12 bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 backdrop-blur-md">
                 <XCircle size={16} /> Info Overload
               </div>
             </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-cyan-400 shadow-[0_0_30px_rgba(60,225,247,0.8)] z-30 cursor-ew-resize"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(60,225,247,0.5)] border-4 border-navy-900">
              <div className="flex gap-1">
                <div className="w-0.5 h-4 bg-navy-900 rounded-full"></div>
                <div className="w-0.5 h-4 bg-navy-900 rounded-full"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};