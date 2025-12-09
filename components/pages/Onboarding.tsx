import React, { useState, useEffect } from 'react';
import { User, School, ArrowRight, CheckCircle2, Loader2, Search, ShieldCheck, BrainCircuit, Activity, ChevronRight, Play, PenTool, GraduationCap, Upload, FileText, Building2, Layers, Users, CreditCard, LayoutDashboard, Network, BookOpen, FileCheck, Server, Landmark, Map, Cpu, ToggleLeft, ToggleRight, Laptop, Sparkles, Target, Zap } from 'lucide-react';
import { Logo } from '../ui/Logo';

interface OnboardingProps {
  userType: 'student' | 'teacher' | 'admin' | 'university' | 'gov';
  onComplete: () => void;
  onBack: () => void;
}

type Step = 'splash' | 'auth' | 'type-select' | 'school' | 'verify' | 'profile' | 'diagnostic' | 'tour' | 'subjects' | 'lesson-plan' | 'admin-school-id' | 'admin-verify' | 'structure' | 'students-setup' | 'staff-setup' | 'fees' | 'uni-splash' | 'uni-profile' | 'uni-verify' | 'uni-structure' | 'uni-courses' | 'uni-lecturers' | 'uni-sis' | 'uni-transcripts' | 'uni-exams' | 'gov-splash' | 'gov-profile' | 'gov-sync' | 'gov-ai' | 'gov-roles';

export const Onboarding = ({ userType, onComplete, onBack }: OnboardingProps) => {
  const [step, setStep] = useState<Step>('splash');
  
  // Interactive States
  const [profileSubStep, setProfileSubStep] = useState(0);
  const [studentData, setStudentData] = useState({ department: '', goal: '', persona: '' });
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [activeGovModels, setActiveGovModels] = useState<string[]>(["Dropout Risk", "Exam Forecasting", "Teacher Gap Analysis"]);

  // Splash Screen Timer
  useEffect(() => {
    if (step === 'splash') {
      const timer = setTimeout(() => {
        if (userType === 'teacher') setStep('type-select');
        else if (userType === 'admin') setStep('admin-school-id');
        else if (userType === 'university') setStep('uni-splash');
        else if (userType === 'gov') setStep('gov-splash');
        else setStep('auth');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step, userType]);

  // Specific Timers for specialized flows
  useEffect(() => {
    if (step === 'uni-splash') {
      const timer = setTimeout(() => setStep('uni-profile'), 3000);
      return () => clearTimeout(timer);
    }
    if (step === 'gov-splash') {
      const timer = setTimeout(() => setStep('gov-profile'), 3500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // --- SHARED / STUDENT STEPS ---

  const Splash = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-[#020B16] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(60,225,247,0.1),transparent_60%)] animate-pulse-slow" />
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-32 h-32 rounded-full flex items-center justify-center animate-bounce-subtle">
           <Logo className="w-24 h-24 drop-shadow-[0_0_30px_rgba(60,225,247,0.6)]" />
        </div>
        
        {/* Holographic Icons orbiting for Teacher Flow */}
        {userType === 'teacher' && (
          <div className="absolute inset-0 animate-spin-slow pointer-events-none">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 text-cyan-400/50"><PenTool /></div>
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-12 text-purple-400/50"><FileText /></div>
          </div>
        )}
        {/* Holographic Icons for Admin Flow */}
        {userType === 'admin' && (
          <div className="absolute inset-0 animate-spin-slow pointer-events-none">
             <div className="absolute top-1/2 left-10 -translate-y-1/2 text-gold-400/50"><Building2 /></div>
             <div className="absolute top-1/2 right-10 -translate-y-1/2 text-gold-400/50"><LayoutDashboard /></div>
          </div>
        )}
        <div className="mt-8 h-1 w-32 bg-navy-800 rounded-full overflow-hidden">
          <div className="h-full bg-cyan-400 animate-[draw-stroke_2s_ease-in-out_forwards] w-full origin-left scale-x-0" style={{ animationName: 'widthGrow', animationDuration: '2.5s' }} />
        </div>
      </div>
      <style>{`@keyframes widthGrow { 0% { width: 0% } 100% { width: 100% } }`}</style>
    </div>
  );

  const Auth = () => (
    <div className="grid lg:grid-cols-2 h-screen w-full">
      {/* Left: 3D Avatar/Visual */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-navy-900 relative overflow-hidden p-12">
        <div className="absolute inset-0 bg-holo-gradient opacity-30" />
        <div className="relative z-10 w-full max-w-md aspect-square bg-gradient-to-br from-cyan-900/20 to-purple-900/20 rounded-full flex items-center justify-center border border-white/5 backdrop-blur-3xl animate-float">
          <User size={120} className="text-cyan-400 opacity-80" strokeWidth={0.5} />
          <div className="absolute inset-0 border border-cyan-500/30 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
        </div>
        <h2 className="mt-8 text-2xl font-bold text-white font-display">Student Portal</h2>
        <p className="text-slate-400">Your personal AI learning companion.</p>
      </div>
      
      {/* Right: Form */}
      <div className="flex items-center justify-center bg-[#050A13] p-8">
        <div className="w-full max-w-md space-y-8 animate-in slide-in-from-right-8 fade-in duration-500">
          <div>
            <Logo className="w-10 h-10 mb-4" />
            <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
            <p className="text-slate-400">Sign in to continue your learning streak.</p>
          </div>
          <div className="space-y-4">
            <input className="w-full bg-navy-800 border border-white/10 rounded-xl p-4 text-white focus:border-cyan-400 outline-none" placeholder="Student Email" />
            <input type="password" className="w-full bg-navy-800 border border-white/10 rounded-xl p-4 text-white focus:border-cyan-400 outline-none" placeholder="Password" />
          </div>
          <button onClick={() => setStep('school')} className="w-full bg-cyan-400 text-navy-950 font-bold p-4 rounded-xl hover:bg-cyan-300 transition-all shadow-glow">Sign In</button>
          <button onClick={onBack} className="w-full text-slate-500 text-sm hover:text-white">Cancel</button>
        </div>
      </div>
    </div>
  );

  const SchoolSelector = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center pt-20 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full max-w-2xl space-y-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-white">Select Institution</h2>
          <p className="text-slate-400">Search for your university or high school to sync records.</p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-4 text-slate-500" />
          <input className="w-full bg-navy-800/50 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:border-cyan-400 outline-none backdrop-blur-md" placeholder="Search school name..." autoFocus />
        </div>

        <div className="grid gap-3 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
          {['University of Lagos', 'Nairobi Academy', 'Cape Town High', 'Cairo Tech', 'Accra Institute'].map((school, i) => (
            <div key={i} onClick={() => setStep('verify')} className="group flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-cyan-500/10 hover:border-cyan-500/30 cursor-pointer transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-800 border border-white/10 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                  <School size={20} />
                </div>
                <span className="font-medium text-slate-200 group-hover:text-white">{school}</span>
              </div>
              <ChevronRight size={16} className="text-slate-600 group-hover:text-cyan-400" />
            </div>
          ))}
        </div>
        
        {/* Independent Learner Option */}
        <div className="pt-4 border-t border-white/5">
           <button 
             onClick={() => setStep('profile')} 
             className="w-full p-4 rounded-xl border border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/10 transition-colors flex items-center justify-between group"
           >
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                   <Laptop size={20} />
                 </div>
                 <div className="text-left">
                    <div className="font-bold text-white">I am an Independent Learner</div>
                    <div className="text-xs text-slate-400">My school isn't listed (Personal Workspace)</div>
                 </div>
              </div>
              <ArrowRight size={16} className="text-purple-400" />
           </button>
        </div>
      </div>
    </div>
  );

  const Verification = () => (
    <div className="h-screen bg-[#050A13] flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 border border-white/10 flex items-center justify-center mx-auto animate-float">
            <ShieldCheck size={48} className="text-cyan-400" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-navy-900 text-xs font-bold px-2 py-1 rounded-full">Secure</div>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Verify Identity</h2>
          <p className="text-slate-400">Enter your Student ID to link your academic profile.</p>
        </div>

        <div className="space-y-4">
           <input className="w-full bg-navy-800 border border-white/10 rounded-xl p-4 text-center text-white tracking-widest text-lg focus:border-cyan-400 outline-none" placeholder="STU - 8829 - 2024" />
           <button onClick={() => setStep('profile')} className="w-full bg-white text-navy-900 font-bold p-4 rounded-xl hover:bg-cyan-400 transition-colors">
             Verify ID
           </button>
        </div>
      </div>
    </div>
  );

  // Student Wizard Profile Steps
  const Profile = () => {
    return (
      <div className="h-screen bg-[#050A13] flex flex-col pt-12 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto w-full space-y-8 animate-in fade-in duration-700">
          
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold text-white">Customize Profile</h2>
              <p className="text-slate-400">
                {profileSubStep === 0 && "What is your main area of study?"}
                {profileSubStep === 1 && "What is your primary goal this term?"}
                {profileSubStep === 2 && "Choose your AI learning companion."}
              </p>
            </div>
            <div className="text-sm text-cyan-400 font-mono">Step {profileSubStep + 1} of 3</div>
          </div>

          {/* Wizard Content */}
          <div className="min-h-[300px]">
            
            {/* Step 1: Department */}
            {profileSubStep === 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in slide-in-from-right-8 duration-500">
                {['Science & Tech', 'Arts & Humanities', 'Engineering', 'Social Sciences', 'Medical Sciences', 'Business'].map((dept) => (
                  <button 
                    key={dept}
                    onClick={() => {
                      setStudentData({...studentData, department: dept});
                      setProfileSubStep(1);
                    }}
                    className={`p-6 rounded-2xl border text-left transition-all hover:scale-105 group ${studentData.department === dept ? 'bg-cyan-500/10 border-cyan-400 ring-2 ring-cyan-400/20' : 'bg-navy-900 border-white/10 hover:border-cyan-400/50'}`}
                  >
                    <div className="w-12 h-12 rounded-lg bg-navy-800 border border-white/5 flex items-center justify-center mb-4 group-hover:bg-cyan-400 group-hover:text-navy-900 transition-colors">
                      <School size={24} className={studentData.department === dept ? 'text-cyan-400 group-hover:text-navy-900' : 'text-slate-400'} />
                    </div>
                    <span className={`font-bold text-lg ${studentData.department === dept ? 'text-cyan-400' : 'text-white'}`}>{dept}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: Goal */}
            {profileSubStep === 1 && (
              <div className="grid md:grid-cols-3 gap-6 animate-in slide-in-from-right-8 duration-500">
                {[
                  { title: "Boost GPA", desc: "Focus on grades & exams", icon: <Target /> },
                  { title: "Learn Skills", desc: "Coding, Design, etc.", icon: <Laptop /> },
                  { title: "Exam Prep", desc: "JAMB, WAEC, SAT", icon: <FileCheck /> }
                ].map((item) => (
                  <button 
                    key={item.title}
                    onClick={() => {
                      setStudentData({...studentData, goal: item.title});
                      setProfileSubStep(2);
                    }}
                    className="p-8 rounded-2xl bg-navy-900 border border-white/10 hover:border-purple-400 hover:bg-purple-500/5 transition-all text-left group"
                  >
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-purple-400">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400">{item.desc}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Step 3: Persona */}
            {profileSubStep === 2 && (
              <div className="grid md:grid-cols-3 gap-6 animate-in slide-in-from-right-8 duration-500">
                {[
                  { name: "Socratic", desc: "Asks questions to help you think.", color: "border-gold-400", bg: "bg-gold-500/10", text: "text-gold-400" },
                  { name: "Strict", desc: "Focused, no-nonsense drill sergeant.", color: "border-red-400", bg: "bg-red-500/10", text: "text-red-400" },
                  { name: "Friendly", desc: "Encouraging and patient guide.", color: "border-green-400", bg: "bg-green-500/10", text: "text-green-400" }
                ].map((p) => (
                  <button 
                    key={p.name}
                    onClick={() => {
                      setStudentData({...studentData, persona: p.name});
                      setStep('diagnostic');
                    }}
                    className={`p-6 rounded-2xl border-2 bg-navy-900 hover:scale-105 transition-all text-center flex flex-col items-center ${p.color}`}
                  >
                    <div className={`w-20 h-20 rounded-full ${p.bg} ${p.text} flex items-center justify-center mb-6`}>
                      <BrainCircuit size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{p.name}</h3>
                    <p className="text-slate-400 text-sm">{p.desc}</p>
                  </button>
                ))}
              </div>
            )}

          </div>

          <div className="flex justify-between pt-8 border-t border-white/5">
            {profileSubStep > 0 && (
              <button onClick={() => setProfileSubStep(profileSubStep - 1)} className="text-slate-500 hover:text-white transition-colors">
                Back
              </button>
            )}
            <div className="flex gap-2 ml-auto">
              {[0, 1, 2].map(i => (
                <div key={i} className={`h-1 w-8 rounded-full transition-colors ${i <= profileSubStep ? 'bg-cyan-400' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const Diagnostic = () => (
    <div className="h-screen bg-[#050A13] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl glass-panel p-8 rounded-2xl relative overflow-hidden animate-in zoom-in-95 duration-500">
        <div className="absolute top-0 left-0 w-full h-1 bg-navy-800">
          <div className="h-full bg-cyan-400 w-1/5" />
        </div>
        <div className="flex justify-between items-center mb-8">
           <span className="text-xs font-bold text-slate-500 uppercase">Diagnostic Test • Q1/5</span>
           <span className="text-cyan-400 font-mono text-sm">04:52</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-white mb-6 leading-relaxed">Which data structure is most efficient for implementing a LIFO (Last In, First Out) system?</h2>
        <div className="space-y-3 mb-8">
          {['Queue', 'Stack', 'Linked List', 'Binary Tree'].map((opt, i) => (
            <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-cyan-500/10 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center gap-4 group">
              <div className="w-6 h-6 rounded-full border border-slate-500 group-hover:border-cyan-400 flex items-center justify-center text-xs text-transparent group-hover:text-cyan-400">
                <div className="w-3 h-3 bg-current rounded-full" />
              </div>
              <span className="text-slate-300 group-hover:text-white font-medium">{opt}</span>
            </div>
          ))}
        </div>
        <button onClick={() => setStep('tour')} className="w-full py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-cyan-400 hover:text-navy-900 transition-all">Submit Answer</button>
      </div>
    </div>
  );

  const Tour = () => (
    <div className="h-screen bg-[#050A13] relative overflow-hidden flex flex-col items-center justify-center text-center p-6">
      <div className="absolute inset-0 opacity-20 blur-sm scale-105 pointer-events-none">
        <div className="grid grid-cols-12 gap-4 p-8 h-full">
           <div className="col-span-2 bg-navy-800 rounded-xl h-full" />
           <div className="col-span-7 bg-navy-800 rounded-xl h-full" />
           <div className="col-span-3 bg-navy-800 rounded-xl h-full" />
        </div>
      </div>
      <div className="relative z-10 max-w-lg space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center mx-auto shadow-glow">
           <CheckCircle2 size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-bold text-white">You're Ready!</h2>
          <p className="text-slate-400 text-lg">Your dashboard has been personalized.</p>
        </div>
        {userType === 'student' && (
          <div className="grid grid-cols-3 gap-4 text-sm text-slate-300">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="text-cyan-400 font-bold text-lg mb-1">{studentData.department || "CS 101"}</div>
              <div>Enrolled</div>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="text-purple-400 font-bold text-lg mb-1">B+</div>
              <div>Projected</div>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="text-gold-400 font-bold text-lg mb-1">{studentData.persona || "Active"}</div>
              <div>AI Coach</div>
            </div>
          </div>
        )}
        <button onClick={onComplete} className="px-12 py-4 bg-cyan-400 text-navy-900 font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-glow">Enter Dashboard</button>
      </div>
    </div>
  );

  // --- TEACHER SPECIFIC STEPS ---

  const TeacherTypeSelect = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 animate-in zoom-in-95 duration-500">
        {[
          { id: 'teacher', title: "Teacher", sub: "Primary & Secondary", icon: <PenTool size={48} />, color: "border-cyan-500" },
          { id: 'lecturer', title: "Lecturer", sub: "University & College", icon: <GraduationCap size={48} />, color: "border-purple-500" }
        ].map((type) => (
          <div 
            key={type.id}
            onClick={() => setStep('school')}
            className={`group bg-navy-900 border border-white/10 hover:${type.color} p-12 rounded-3xl flex flex-col items-center text-center cursor-pointer transition-all hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(0,0,0,0.5)]`}
          >
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:scale-110 transition-transform mb-6">
              {type.icon}
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">{type.title}</h3>
            <p className="text-slate-400">{type.sub}</p>
          </div>
        ))}
      </div>
      <button onClick={onBack} className="mt-12 text-slate-500 hover:text-white">Back</button>
    </div>
  );

  const TeacherSchool = () => (
     <div className="h-screen bg-[#050A13] flex flex-col items-center pt-20 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="w-full max-w-2xl space-y-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-white">Find Your Institution</h2>
          <p className="text-slate-400">Link your account to your school's database.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-4 text-slate-500" />
          <input className="w-full bg-navy-800/50 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:border-cyan-400 outline-none backdrop-blur-md" placeholder="Search school name..." autoFocus />
        </div>
        <div className="grid gap-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
          {['Lincoln High School', 'Heritage College', 'University of Lagos', 'Queens College'].map((school, i) => (
            <div key={i} onClick={() => setStep('verify')} className="group flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-cyan-500/10 hover:border-cyan-500/30 cursor-pointer transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-800 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-cyan-400">
                  <School size={20} />
                </div>
                <span className="font-medium text-slate-200 group-hover:text-white">{school}</span>
              </div>
              <ChevronRight size={16} className="text-slate-600 group-hover:text-cyan-400" />
            </div>
          ))}
          <button className="text-center text-cyan-400 text-sm font-bold py-2 hover:underline">Request New Institution +</button>
        </div>
      </div>
    </div>
  );

  const TeacherVerify = () => (
    <div className="h-screen bg-[#050A13] flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-purple-500/20 to-blue-600/20 border border-white/10 flex items-center justify-center mx-auto animate-float">
            <User size={48} className="text-purple-400" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Staff Verification</h2>
          <p className="text-slate-400">Enter your Staff ID.</p>
        </div>
        <div className="space-y-4">
           <input className="w-full bg-navy-800 border border-white/10 rounded-xl p-4 text-center text-white tracking-widest text-lg focus:border-cyan-400 outline-none" placeholder="TEA - 9920 - 2024" />
           <button onClick={() => setStep('subjects')} className="w-full bg-white text-navy-900 font-bold p-4 rounded-xl hover:bg-cyan-400 transition-colors">
             Verify ID
           </button>
        </div>
      </div>
    </div>
  );

  const TeacherSubjects = () => (
    <div className="h-screen bg-[#050A13] flex flex-col pt-12 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto w-full space-y-8 animate-in fade-in duration-700">
        <div className="text-center mb-8">
           <h2 className="text-3xl font-bold text-white">What do you teach?</h2>
           <p className="text-slate-400">Select subjects and classes to configure your dashboard.</p>
        </div>
        
        {/* Horizontal Scroll Cards */}
        <div className="flex gap-4 overflow-x-auto pb-8 snap-x custom-scrollbar">
          {[
            { name: "Mathematics", icon: "📐" },
            { name: "Physics", icon: "⚛️" },
            { name: "Chemistry", icon: "🧪" },
            { name: "English", icon: "📚" },
            { name: "History", icon: "🏺" },
            { name: "Biology", icon: "🧬" }
          ].map((sub, i) => {
             const isSelected = selectedSubjects.includes(sub.name);
             return (
               <div 
                 key={i} 
                 onClick={() => {
                   if (isSelected) setSelectedSubjects(selectedSubjects.filter(s => s !== sub.name));
                   else setSelectedSubjects([...selectedSubjects, sub.name]);
                 }}
                 className={`snap-center min-w-[200px] h-[240px] bg-navy-900 border rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all group ${isSelected ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/10 hover:border-cyan-400 hover:bg-cyan-400/5'}`}
               >
                  <div className="text-4xl mb-4 group-hover:scale-125 transition-transform">{sub.icon}</div>
                  <div className={`font-bold text-lg ${isSelected ? 'text-cyan-400' : 'text-white'}`}>{sub.name}</div>
                  <div className={`mt-4 w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${isSelected ? 'bg-cyan-400 border-cyan-400' : 'border-slate-500'}`}>
                    {isSelected && <CheckCircle2 size={16} className="text-navy-900" />}
                  </div>
               </div>
             )
          })}
        </div>

        <div className="flex justify-end">
          <button onClick={() => setStep('lesson-plan')} className="px-8 py-4 bg-cyan-400 text-navy-900 font-bold rounded-xl hover:bg-cyan-300 transition-colors shadow-glow flex items-center gap-2">
            Next Step <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );

  const TeacherLessonPlan = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center justify-center p-6">
       <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 h-[500px] animate-in slide-in-from-bottom-8 duration-700">
          
          {/* Left: Input */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-center space-y-6">
             <div className="w-12 h-12 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center"><BrainCircuit /></div>
             <h2 className="text-3xl font-bold text-white">AI Lesson Planner</h2>
             <p className="text-slate-400">Upload your curriculum or notes, and we'll generate a full weekly schedule with micro-tasks and assessments.</p>
             <div className="border-2 border-dashed border-white/20 rounded-xl h-32 flex flex-col items-center justify-center text-slate-500 hover:border-cyan-400 hover:text-cyan-400 transition-colors cursor-pointer bg-navy-900/50">
                <Upload size={24} className="mb-2" />
                <span className="text-sm">Drop syllabus PDF here</span>
             </div>
             <button onClick={() => setStep('tour')} className="w-full py-4 bg-purple-500 text-white font-bold rounded-xl hover:bg-purple-400 transition-colors">
               Generate Plan
             </button>
          </div>

          {/* Right: Preview (Animated) */}
          <div className="glass-panel p-8 rounded-2xl relative overflow-hidden bg-white/5">
             <div className="space-y-4 opacity-50">
               <div className="h-4 bg-slate-600 rounded w-1/3" />
               <div className="h-2 bg-slate-700 rounded w-full" />
               <div className="h-2 bg-slate-700 rounded w-5/6" />
               <div className="h-32 bg-navy-900 rounded border border-white/5" />
             </div>
             
             {/* Scanning Effect */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent h-[50%] w-full animate-[scan_3s_ease-in-out_infinite] border-b border-cyan-400/50" style={{top: '-50%'}} />
             
             <div className="absolute bottom-8 left-8 right-8 bg-navy-900/90 backdrop-blur-md p-4 rounded-xl border border-cyan-500/30 flex items-center gap-3">
               <Loader2 className="animate-spin text-cyan-400" />
               <span className="text-sm text-cyan-400 font-mono">Analyzing curriculum standards...</span>
             </div>
          </div>
       </div>
       <style>{`@keyframes scan { 0% { top: -50% } 100% { top: 150% } }`}</style>
    </div>
  );

  // --- ADMIN SPECIFIC STEPS ---

  const AdminSchoolID = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="text-center">
           <div className="w-20 h-20 bg-gold-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-gold-500/30">
             <Building2 size={40} className="text-gold-400" />
           </div>
           <h2 className="text-2xl font-bold text-white mb-2">School Registration</h2>
           <p className="text-slate-400">Create your institution's digital profile.</p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">School Name</label>
            <input className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 focus:border-gold-400 outline-none" placeholder="e.g. Lincoln High School" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
            <select className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 outline-none">
              <option>Secondary School</option>
              <option>Primary School</option>
              <option>University / College</option>
            </select>
          </div>
          <button onClick={() => setStep('admin-verify')} className="w-full py-4 bg-gold-500 text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors mt-4">
             Continue
          </button>
        </div>
      </div>
    </div>
  );

  const AdminVerify = () => (
    <div className="h-screen bg-[#050A13] flex items-center justify-center p-6">
       <div className="max-w-md w-full space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
         <div className="text-center">
           <h2 className="text-2xl font-bold text-white mb-2">Admin Verification</h2>
           <p className="text-slate-400">Secure your administrative access.</p>
         </div>
         <div className="space-y-4">
            <input className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white focus:border-gold-400 outline-none" placeholder="Official Email" />
            <input className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white focus:border-gold-400 outline-none" placeholder="Phone Number" />
            <button onClick={() => setStep('structure')} className="w-full py-4 bg-white text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors">
              Verify Account
            </button>
         </div>
       </div>
    </div>
  );

  const AdminStructure = () => (
    <div className="h-screen bg-[#050A13] flex flex-col pt-20 px-6">
      <div className="max-w-4xl mx-auto w-full space-y-8 animate-in fade-in duration-700">
         <div className="text-center mb-8">
           <h2 className="text-3xl font-bold text-white">Academic Structure</h2>
           <p className="text-slate-400">Define your class levels and sections.</p>
         </div>
         
         <div className="grid md:grid-cols-3 gap-4">
           {['JSS 1', 'JSS 2', 'JSS 3', 'SS 1', 'SS 2', 'SS 3'].map((cls, i) => {
             const isSelected = selectedClasses.includes(cls);
             return (
               <div 
                 key={i} 
                 onClick={() => {
                    if(isSelected) setSelectedClasses(selectedClasses.filter(c => c !== cls));
                    else setSelectedClasses([...selectedClasses, cls]);
                 }}
                 className={`bg-navy-900 border p-6 rounded-xl flex items-center justify-between group cursor-pointer transition-all ${isSelected ? 'border-gold-400 bg-gold-500/10' : 'border-white/10 hover:border-gold-400/50'}`}
               >
                 <span className={`font-bold text-lg ${isSelected ? 'text-gold-400' : 'text-white'}`}>{cls}</span>
                 <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${isSelected ? 'bg-gold-400 border-gold-400' : 'border-slate-600'}`}>
                   {isSelected && <CheckCircle2 size={16} className="text-navy-900" />}
                 </div>
               </div>
             );
           })}
         </div>

         <div className="flex justify-end">
           <button onClick={() => setStep('students-setup')} className="px-8 py-4 bg-gold-500 text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors flex items-center gap-2">
             Next: Students <ArrowRight size={18} />
           </button>
         </div>
      </div>
    </div>
  );

  const AdminStudents = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center justify-center p-6">
       <div className="max-w-2xl w-full text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10 animate-float">
             <Users size={48} className="text-cyan-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">Onboard Students</h2>
          <p className="text-slate-400">Upload your student database or add manually.</p>
          
          <div className="grid md:grid-cols-2 gap-6">
             <div className="p-8 border-2 border-dashed border-white/20 rounded-2xl hover:border-gold-400 hover:bg-gold-500/5 cursor-pointer transition-all group">
                <FileText size={32} className="text-slate-500 group-hover:text-gold-400 mx-auto mb-4" />
                <h3 className="text-white font-bold mb-1">Upload CSV</h3>
                <p className="text-xs text-slate-500">Excel or CSV Template</p>
             </div>
             <div className="p-8 border border-white/10 bg-navy-900 rounded-2xl hover:border-gold-400 cursor-pointer transition-all group" onClick={() => setStep('fees')}>
                <div className="text-3xl mb-4">✨</div>
                <h3 className="text-white font-bold mb-1">Use AI Agent</h3>
                <p className="text-xs text-slate-500">"Import 50 students to JSS1"</p>
             </div>
          </div>
          <button onClick={() => setStep('fees')} className="text-slate-500 text-sm hover:text-white mt-4">Skip for now</button>
       </div>
    </div>
  );

  const AdminFees = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
         <div className="text-center">
            <div className="w-20 h-20 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-green-500/30">
               <CreditCard size={40} className="text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Fee Structure</h2>
            <p className="text-slate-400">Set up termly fees and automated billing.</p>
         </div>

         <div className="bg-navy-900 p-6 rounded-xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <span className="text-white font-bold">Tuition (Termly)</span>
              <span className="text-gold-400 font-mono font-bold">$120.00</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <span className="text-white font-bold">Development Levy</span>
              <span className="text-gold-400 font-mono font-bold">$50.00</span>
            </div>
            <div className="flex items-center gap-3">
               <div className="w-10 h-6 bg-green-500/20 rounded-full border border-green-500/50 relative">
                 <div className="absolute right-1 top-1 bottom-1 w-4 bg-green-500 rounded-full" />
               </div>
               <span className="text-xs text-slate-400">Auto-send reminders to parents</span>
            </div>
         </div>

         <button onClick={() => setStep('tour')} className="w-full py-4 bg-gold-500 text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors shadow-glow">
            Launch Dashboard
         </button>
      </div>
    </div>
  );

  // --- UNIVERSITY SPECIFIC STEPS ---

  const UniSplash = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-[#020B16] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_60%)] animate-pulse-slow" />
      <div className="relative z-10 flex flex-col items-center">
         <div className="w-40 h-40 rounded-full flex items-center justify-center relative">
           <Building2 size={80} className="text-indigo-400" strokeWidth={1} />
           <div className="absolute inset-0 border border-indigo-500/30 rounded-full animate-spin-slow" />
           <div className="absolute inset-[-10px] border border-cyan-500/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
         </div>
         <h1 className="mt-8 text-3xl font-bold text-white font-display tracking-widest uppercase">CampusOS</h1>
         <p className="text-indigo-400 text-sm mt-2">Initializing University Protocol...</p>
         
         <div className="mt-8 flex gap-4">
           {['Faculties', 'SIS', 'Research', 'Exams'].map((label, i) => (
             <div key={i} className="flex flex-col items-center gap-2 animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${i * 200}ms` }}>
               <div className="w-2 h-2 rounded-full bg-indigo-500" />
               <span className="text-[10px] text-slate-500 uppercase">{label}</span>
             </div>
           ))}
         </div>
      </div>
    </div>
  );

  const UniProfile = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8 animate-in zoom-in-95 duration-500">
         <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-2">University Profile</h2>
            <p className="text-slate-400">Establish your digital campus identity.</p>
         </div>
         
         <div className="glass-panel p-8 rounded-2xl grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
               <div className="col-span-2">
                 <label className="text-xs text-slate-500 uppercase font-bold">Institution Name</label>
                 <input className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 focus:border-indigo-400 outline-none" placeholder="e.g. University of Lagos" />
               </div>
               <div>
                 <label className="text-xs text-slate-500 uppercase font-bold">Category</label>
                 <select className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 outline-none">
                   <option>University</option>
                   <option>Polytechnic</option>
                   <option>College of Education</option>
                 </select>
               </div>
               <div>
                 <label className="text-xs text-slate-500 uppercase font-bold">Establishment Year</label>
                 <input className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 outline-none" placeholder="1962" />
               </div>
            </div>
            
            <button onClick={() => setStep('uni-structure')} className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors shadow-[0_0_20px_rgba(79,70,229,0.3)]">
               Initialize Campus Structure
            </button>
         </div>
      </div>
    </div>
  );

  const UniStructure = () => (
     <div className="h-screen bg-[#050A13] flex flex-col pt-12 px-6">
       <div className="max-w-5xl mx-auto w-full h-full flex flex-col">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white">Faculty Structure</h2>
            <p className="text-slate-400">Drag to organize your faculties and departments.</p>
          </div>
          
          <div className="flex-1 glass-panel rounded-2xl p-8 relative overflow-hidden flex items-center justify-center">
             {/* Visual Tree Builder */}
             <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #4f46e5 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
             
             <div className="relative z-10 flex flex-col items-center gap-8 w-full">
                {/* Root */}
                <div className="p-4 bg-indigo-600 rounded-xl text-white font-bold shadow-[0_0_30px_rgba(79,70,229,0.5)]">
                  University Senate
                </div>
                
                {/* Branches */}
                <div className="w-full h-8 border-l-2 border-r-2 border-t-2 border-indigo-500/30 rounded-t-xl w-3/4" />
                
                {/* Faculties */}
                <div className="grid grid-cols-4 gap-4 w-full">
                  {['Science', 'Engineering', 'Arts', 'Law'].map((fac, i) => (
                    <div key={i} className="flex flex-col items-center gap-4 group cursor-pointer">
                      <div className="w-32 py-3 bg-navy-800 border border-indigo-500/30 rounded-lg text-center text-sm font-bold text-white group-hover:bg-indigo-500/20 transition-colors">
                        Faculty of {fac}
                      </div>
                      <div className="h-4 w-0.5 bg-indigo-500/30" />
                      <div className="w-28 py-2 bg-navy-900 border border-white/5 rounded text-xs text-slate-400 group-hover:text-indigo-300">
                        + Add Dept
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
          
          <div className="py-8 flex justify-end">
            <button onClick={() => setStep('uni-sis')} className="px-8 py-4 bg-white text-navy-900 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
              Save Structure
            </button>
          </div>
       </div>
     </div>
  );

  const UniSIS = () => (
    <div className="h-screen bg-[#050A13] flex flex-col items-center justify-center p-6">
       <div className="max-w-2xl w-full text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-500/30 animate-pulse">
             <Server size={48} className="text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">Student Information System (SIS)</h2>
          <p className="text-slate-400">Migrate your existing student database.</p>
          
          <div className="glass-panel p-8 rounded-2xl border-dashed border-2 border-indigo-500/30 flex flex-col items-center justify-center gap-4 hover:bg-indigo-500/5 transition-colors cursor-pointer group">
             <Upload size={32} className="text-indigo-400 group-hover:scale-110 transition-transform" />
             <div>
               <h3 className="text-white font-bold">Upload Master Record</h3>
               <p className="text-xs text-slate-500">CSV, SQL Dump, or Excel</p>
             </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button onClick={() => setStep('uni-transcripts')} className="text-indigo-400 text-sm font-bold hover:underline">Connect via API</button>
            <span className="text-slate-600">|</span>
            <button onClick={() => setStep('uni-transcripts')} className="text-slate-400 text-sm hover:text-white">Skip Import</button>
          </div>
       </div>
    </div>
  );

  const UniTranscripts = () => (
    <div className="h-screen bg-[#050A13] flex items-center justify-center p-6">
       <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-400 mb-4">
               <FileCheck size={32} />
            </div>
            <h2 className="text-3xl font-bold text-white">Transcript Automation</h2>
            <p className="text-slate-400 text-lg">Set up digital signatures and blockchain verification for instant transcript processing.</p>
            <div className="space-y-4">
              {['Digital Seal Configuration', 'Registrar Signature Upload', 'Alumni Portal Access'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                   <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center">
                     <CheckCircle2 size={12} />
                   </div>
                   <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setStep('tour')} className="w-full py-4 bg-gold-500 text-navy-900 font-bold rounded-xl hover:bg-gold-400 transition-colors">
              Enable System
            </button>
          </div>
          
          {/* Visual Preview */}
          <div className="relative h-[400px] bg-white rounded-lg shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
             <div className="absolute top-4 right-4 w-24 h-24 border-4 border-slate-200 rounded-full flex items-center justify-center opacity-20">
               <span className="text-xs font-black uppercase -rotate-12">Official Seal</span>
             </div>
             <div className="h-8 w-1/2 bg-slate-800 mb-8" />
             <div className="space-y-4 opacity-50">
               {[1,2,3,4,5,6].map(i => <div key={i} className="h-2 bg-slate-300 rounded w-full" />)}
             </div>
             <div className="absolute bottom-8 right-8">
               <div className="text-xs font-serif italic">Registrar's Signature</div>
               <div className="h-px w-32 bg-black mt-8" />
             </div>
          </div>
       </div>
    </div>
  );

  // --- GOVERNMENT SPECIFIC STEPS ---

  const GovSplash = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-[#02060C] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.15),transparent_70%)] animate-pulse-slow" />
      <div className="relative z-10 flex flex-col items-center text-center">
         {/* 3D Map Wireframe */}
         <div className="w-64 h-48 relative mb-8 animate-float">
            <div className="absolute inset-0 border-2 border-emerald-500/30 rounded-lg transform perspective-1000 rotate-x-60 scale-75 flex items-center justify-center bg-emerald-900/10 backdrop-blur-sm">
               <Map size={64} className="text-emerald-400 opacity-50" />
            </div>
            {/* Beams */}
            <div className="absolute left-1/2 bottom-1/2 w-1 h-32 bg-gradient-to-t from-emerald-400/50 to-transparent transform -translate-x-1/2 origin-bottom scale-y-0 animate-[growUp_2s_ease-out_forwards]" />
         </div>
         
         <h1 className="text-4xl font-bold text-white font-display tracking-widest uppercase mb-2">State Command</h1>
         <div className="h-1 w-48 bg-navy-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-full animate-[progress_3s_ease-in-out_infinite]" />
         </div>
         <p className="text-emerald-400 text-sm mt-4 font-mono">INITIALIZING EDUCATION GRID...</p>
      </div>
      <style>{`
        @keyframes growUp { to { transform: translateX(-50%) scaleY(1); } }
        @keyframes progress { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
      `}</style>
    </div>
  );

  const GovProfile = () => (
    <div className="h-screen bg-[#02060C] flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full space-y-8 animate-in zoom-in-95 duration-500">
         <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-900/30 border border-emerald-500/30 mb-4 text-emerald-400">
              <Landmark size={32} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Ministry Setup</h2>
            <p className="text-slate-400">Configure the state-level command center.</p>
         </div>
         
         <div className="glass-panel p-8 rounded-2xl border border-emerald-500/20 space-y-6">
            <div>
               <label className="text-xs text-slate-500 uppercase font-bold">State Name</label>
               <input className="w-full bg-navy-950 border border-white/10 rounded-lg p-3 text-white mt-1 focus:border-emerald-400 outline-none" placeholder="e.g. Lagos State" />
            </div>
            <div>
               <label className="text-xs text-slate-500 uppercase font-bold">Ministry Email</label>
               <input className="w-full bg-navy-950 border border-white/10 rounded-lg p-3 text-white mt-1 focus:border-emerald-400 outline-none" placeholder="commissioner@moe.lg.gov.ng" />
            </div>
            <div className="pt-2">
               <label className="text-xs text-slate-500 uppercase font-bold mb-2 block">Data Import</label>
               <div className="border-2 border-dashed border-white/10 rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 hover:border-emerald-500/50 hover:bg-emerald-500/5 cursor-pointer transition-colors">
                  <Upload size={24} className="mb-2" />
                  <span className="text-xs">Upload LGA & School List (CSV)</span>
               </div>
            </div>
            
            <button onClick={() => setStep('gov-sync')} className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)]">
               Initialize State Grid
            </button>
         </div>
      </div>
    </div>
  );

  const GovSync = () => (
    <div className="h-screen bg-[#02060C] flex flex-col items-center justify-center p-6 relative overflow-hidden">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem] perspective-1000 transform rotate-x-60 pointer-events-none" />
       
       <div className="relative z-10 max-w-2xl w-full text-center space-y-8">
          <h2 className="text-3xl font-bold text-white">Syncing Schools</h2>
          <div className="relative h-64 w-full bg-navy-900/50 border border-emerald-500/30 rounded-2xl overflow-hidden backdrop-blur-sm">
             {/* Simulated Map Points */}
             {Array.from({length: 20}).map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-2 h-2 bg-emerald-400 rounded-full animate-ping"
                  style={{ 
                    top: `${Math.random() * 80 + 10}%`, 
                    left: `${Math.random() * 80 + 10}%`,
                    animationDuration: `${Math.random() * 2 + 1}s`,
                    animationDelay: `${Math.random() * 2}s`
                  }} 
                />
             ))}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/60 px-6 py-3 rounded-xl border border-emerald-500/30 backdrop-blur-md flex items-center gap-3">
                   <Loader2 className="animate-spin text-emerald-400" />
                   <span className="text-white font-mono">Connecting 14,203 Nodes...</span>
                </div>
             </div>
          </div>
          
          <button onClick={() => setStep('gov-ai')} className="text-emerald-400 hover:text-white font-bold transition-colors">
             Skip Visualization &gt;
          </button>
       </div>
    </div>
  );

  const GovAI = () => (
    <div className="h-screen bg-[#02060C] flex flex-col items-center justify-center p-6">
       <div className="max-w-3xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="flex items-center gap-4 mb-8">
             <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30 text-emerald-400">
                <BrainCircuit size={32} />
             </div>
             <div>
               <h2 className="text-3xl font-bold text-white">Predictive Engine</h2>
               <p className="text-slate-400">Select which AI models to deploy across the state.</p>
             </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
             {[
               { title: "Dropout Risk", desc: "Identify students at risk of leaving based on attendance & grades." },
               { title: "Exam Forecasting", desc: "Predict WAEC/NECO pass rates per LGA." },
               { title: "Infrastructure Scan", desc: "Detect overcrowding and facility decay alerts." },
               { title: "Teacher Gap Analysis", desc: "Map teacher-student ratios in rural areas." }
             ].map((model, i) => {
               const isActive = activeGovModels.includes(model.title);
               return (
                 <div 
                   key={i} 
                   onClick={() => {
                     if (isActive) setActiveGovModels(activeGovModels.filter(m => m !== model.title));
                     else setActiveGovModels([...activeGovModels, model.title]);
                   }}
                   className={`p-6 rounded-xl border transition-all cursor-pointer flex justify-between items-start gap-4 ${isActive ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-navy-900 border-white/5 hover:border-white/20'}`}
                 >
                    <div>
                      <h3 className={`font-bold mb-1 ${isActive ? 'text-white' : 'text-slate-400'}`}>{model.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{model.desc}</p>
                    </div>
                    <div className={`w-10 h-6 rounded-full relative transition-colors ${isActive ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                       <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isActive ? 'right-1' : 'left-1'}`} />
                    </div>
                 </div>
               )
             })}
          </div>
          
          <div className="flex justify-end pt-4">
             <button onClick={() => setStep('gov-roles')} className="px-8 py-4 bg-white text-navy-900 font-bold rounded-xl hover:bg-emerald-50 transition-colors">
               Configure Access
             </button>
          </div>
       </div>
    </div>
  );

  const GovRoles = () => (
    <div className="h-screen bg-[#02060C] flex flex-col items-center justify-center p-6">
       <div className="max-w-xl w-full text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 mx-auto bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/30">
             <ShieldCheck size={40} className="text-emerald-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">Secure Command Access</h2>
          <p className="text-slate-400">Assign top-level clearance roles.</p>
          
          <div className="space-y-4 text-left">
             <div className="bg-navy-900 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                   <div className="text-white font-bold">Commissioner of Education</div>
                   <div className="text-xs text-emerald-400">Root Access</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-navy-900 flex items-center justify-center font-bold">C</div>
             </div>
             <div className="bg-navy-900 p-4 rounded-xl border border-white/5 flex items-center justify-between opacity-50">
                <div>
                   <div className="text-white font-bold">Permanent Secretary</div>
                   <div className="text-xs text-slate-500">Admin Access</div>
                </div>
                <button className="text-xs text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded hover:bg-emerald-500/10">Invite</button>
             </div>
          </div>
          
          <button onClick={() => setStep('tour')} className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500 transition-colors shadow-[0_0_30px_rgba(16,185,129,0.4)]">
             Enter War Room
          </button>
       </div>
    </div>
  );

  // Render Logic
  switch (step) {
    case 'splash': return <Splash />;
    
    // Student Flow
    case 'auth': return <Auth />;
    case 'school': return userType === 'teacher' ? <TeacherSchool /> : <SchoolSelector />;
    case 'verify': return userType === 'teacher' ? <TeacherVerify /> : <Verification />;
    case 'profile': return <Profile />;
    case 'diagnostic': return <Diagnostic />;
    
    // Teacher Flow
    case 'type-select': return <TeacherTypeSelect />;
    case 'subjects': return <TeacherSubjects />;
    case 'lesson-plan': return <TeacherLessonPlan />;

    // Admin Flow
    case 'admin-school-id': return <AdminSchoolID />;
    case 'admin-verify': return <AdminVerify />;
    case 'structure': return <AdminStructure />;
    case 'students-setup': return <AdminStudents />;
    case 'fees': return <AdminFees />;

    // University Flow
    case 'uni-splash': return <UniSplash />;
    case 'uni-profile': return <UniProfile />;
    case 'uni-structure': return <UniStructure />;
    case 'uni-sis': return <UniSIS />;
    case 'uni-transcripts': return <UniTranscripts />;

    // Government Flow
    case 'gov-splash': return <GovSplash />;
    case 'gov-profile': return <GovProfile />;
    case 'gov-sync': return <GovSync />;
    case 'gov-ai': return <GovAI />;
    case 'gov-roles': return <GovRoles />;

    // Shared End
    case 'tour': return <Tour />;
    default: return null;
  }
};