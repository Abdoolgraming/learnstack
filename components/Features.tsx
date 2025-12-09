import React from 'react';
import { FileText, Users, Globe, Smartphone, Lock, Award, ShieldCheck, CreditCard } from 'lucide-react';

const features = [
  {
    title: "Digital Transcripts",
    desc: "Tamper-proof, blockchain-verified academic records accessible instantly.",
    icon: <FileText className="text-cyan-400 icon-animate-draw" strokeWidth={1.5} />,
    size: "large",
    bg: "from-cyan-900/10 to-transparent"
  },
  {
    title: "Parent Connect",
    desc: "Real-time updates on attendance and performance.",
    icon: <Smartphone className="text-purple-400 icon-animate-draw" strokeWidth={1.5} />,
    size: "small",
    bg: "from-purple-900/10 to-transparent"
  },
  {
    title: "Nationwide Analytics",
    desc: "Aggregated data for ministry-level decision making.",
    icon: <Globe className="text-gold-400 icon-animate-draw" strokeWidth={1.5} />,
    size: "small",
    bg: "from-amber-900/10 to-transparent"
  },
  {
    title: "Secure Payments",
    desc: "Integrated tuition processing with reconciliation.",
    icon: <Lock className="text-green-400 icon-animate-draw" strokeWidth={1.5} />,
    size: "small",
    bg: "from-green-900/10 to-transparent"
  },
  {
    title: "Teacher Training",
    desc: "Built-in professional development modules and certification tracking.",
    icon: <Award className="text-pink-400 icon-animate-draw" strokeWidth={1.5} />,
    size: "large",
    bg: "from-pink-900/10 to-transparent"
  },
  {
    title: "Student ID Cards",
    desc: "Digital NFC-enabled IDs for campus access.",
    icon: <Users className="text-blue-400 icon-animate-draw" strokeWidth={1.5} />,
    size: "small",
    bg: "from-blue-900/10 to-transparent"
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-navy-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
             <h2 className="text-4xl font-bold font-display text-white mb-4">Complete Ecosystem</h2>
             <p className="text-slate-400 text-lg">
               Everything an educational institution needs to operate in the digital age, unified in one secure platform.
             </p>
          </div>
          <button className="px-6 py-3 border border-white/10 rounded-lg text-white hover:bg-white/5 transition-colors text-sm font-semibold whitespace-nowrap relative overflow-hidden group">
            <div className="absolute inset-0 bg-holo-shine opacity-0 group-hover:opacity-20 animate-holo-shimmer" />
            <span className="relative z-10">View All Features</span>
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-4 grid-auto-rows-[minmax(180px,auto)]">
          {features.map((feature, i) => (
            <div 
              key={i}
              className={`
                group relative p-8 rounded-2xl bg-navy-900/50 border border-white/5 hover:border-cyan-500/20 transition-all duration-300 overflow-hidden
                ${feature.size === 'large' ? 'md:col-span-2 md:row-span-2' : 'md:col-span-1 md:row-span-1'}
              `}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Subtle Holo Overlay on Hover */}
              <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  {React.cloneElement(feature.icon as React.ReactElement, { size: 28 })}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>

              {/* Decorative Corner Glow */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};