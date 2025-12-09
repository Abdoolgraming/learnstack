import React from 'react';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: "Schools",
    price: "$2",
    period: "/student/term",
    features: ["Attendance Tracking", "Gradebook", "Parent App", "Fee Management", "Email Support"],
    highlight: false,
    border: "border-white/10",
    button: "bg-white/5 text-white hover:bg-white/10"
  },
  {
    name: "Universities",
    price: "$5",
    period: "/student/semester",
    features: ["Transcript Generation", "Course Registration", "Alumni Network", "Research Portal", "API Access", "24/7 Priority Support"],
    highlight: true,
    border: "border-cyan-500/50",
    button: "bg-cyan-400 text-navy-900 hover:bg-cyan-300 shadow-[0_0_20px_rgba(60,225,247,0.3)]"
  },
  {
    name: "Government",
    price: "Custom",
    period: "/state license",
    features: ["National Dashboard", "Resource Allocation", "Census Data", "Unified Reporting", "Dedicated Support", "On-premise Deployment"],
    highlight: false,
    border: "border-gold-400/30",
    button: "bg-transparent border border-gold-400 text-gold-400 hover:bg-gold-400/10"
  }
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-navy-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(60,225,247,0.05),transparent_60%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-display text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-slate-400">Choose the license that fits your institution size.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {tiers.map((tier, idx) => (
            <div 
              key={idx}
              className={`relative p-8 rounded-3xl backdrop-blur-md transition-all duration-300 hover:-translate-y-2 group overflow-hidden ${
                tier.highlight 
                  ? 'bg-navy-800/80 border-2 shadow-[0_0_50px_rgba(60,225,247,0.1)] z-10 scale-105' 
                  : 'bg-navy-900/40 border hover:bg-navy-800/60'
              } ${tier.border}`}
            >
              {tier.highlight && (
                <>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-400 text-navy-900 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg z-20">
                    Most Popular
                  </div>
                  {/* Holographic Overlay for Highlight Card */}
                  <div className="absolute inset-0 bg-holo-gradient opacity-30 pointer-events-none mix-blend-overlay" />
                  <div className="absolute inset-0 holo-shimmer-bg opacity-10 animate-holo-shimmer pointer-events-none" />
                </>
              )}
              
              {/* Internal Glow for highlight card */}
              {tier.highlight && <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-cyan-500/10 to-transparent rounded-t-3xl pointer-events-none" />}

              <h3 className="text-xl font-bold text-white mb-2 font-display relative z-10">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-6 relative z-10">
                <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">{tier.price}</span>
                <span className="text-sm text-slate-500 font-medium">{tier.period}</span>
              </div>

              <div className="w-full h-px bg-white/5 mb-8 relative z-10" />

              <ul className="space-y-4 mb-8 relative z-10">
                {tier.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300 group/item">
                    <Check size={18} className="text-cyan-400 shrink-0 mt-0.5 group-hover/item:icon-animate-draw" strokeWidth={2} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 relative z-10 ${tier.button}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};