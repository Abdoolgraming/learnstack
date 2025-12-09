import React from 'react';
import { CloudCog, BrainCircuit, LineChart, BookOpen, UserCheck, Trophy } from 'lucide-react';

const steps = [
  {
    title: "Personalized StudyFeed",
    desc: "Your daily feed of micro-lessons and quizzes, tailored to your exact course syllabus.",
    icon: <BookOpen size={32} strokeWidth={1.25} className="icon-animate-draw" />
  },
  {
    title: "Socratic AI Coach",
    desc: "An AI tutor that asks you questions to build reasoning, rather than just giving answers.",
    icon: <BrainCircuit size={32} strokeWidth={1.25} className="icon-animate-draw" />
  },
  {
    title: "Exam Engine & Analytics",
    desc: "Practice with CBT simulations and track your readiness with real-time performance data.",
    icon: <Trophy size={32} strokeWidth={1.25} className="icon-animate-draw" />
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 bg-[#0A1321] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">How LearnStack Works</h2>
          <p className="text-slate-400">Master your subjects in three simple steps.</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-white/10">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-cyan-400 shadow-[0_0_15px_#3CE1F7] animate-[moveRight_3s_linear_infinite]" />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-2xl bg-navy-800 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-8 relative z-10 group-hover:-translate-y-2 transition-transform duration-300 shadow-[0_0_30px_rgba(60,225,247,0.1)] overflow-hidden">
                  <div className="absolute inset-0 bg-holo-gradient opacity-20 group-hover:opacity-40 transition-opacity" />
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-navy-900 border border-white/10 flex items-center justify-center text-sm font-bold text-white">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes moveRight {
          0% { left: 0; width: 0; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 100%; width: 0; opacity: 0; }
        }
      `}</style>
    </section>
  );
};