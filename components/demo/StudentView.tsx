import React, { useState } from 'react';
import { BookOpen, CheckCircle, Clock, PlayCircle, Award, BrainCircuit, ShieldCheck, Globe, Lock, Target, Zap, FileText, ChevronRight, Layers, Layout, Video } from 'lucide-react';

// Mock Data for Onboarded (Linked to University)
const universityCourses = [
  { title: "Advanced Mathematics", progress: 75, next: "Calculus II", color: "border-cyan-500/50" },
  { title: "Computer Science", progress: 90, next: "Data Structures", color: "border-purple-500/50" },
  { title: "African History", progress: 45, next: "Post-Colonial Era", color: "border-gold-400/50" },
  { title: "Physics", progress: 60, next: "Quantum Mechanics", color: "border-blue-500/50" }
];

const universityTasks = [
  { id: 1, text: "Submit Calculus Assignment", due: "2 hrs", done: false, type: "school" },
  { id: 2, text: "Watch Physics Module 4", due: "Tomorrow", done: true, type: "school" },
  { id: 3, text: "Group Project Meeting", due: "Wed", done: false, type: "school" },
];

// Mock Data for Non-Onboarded (Independent Learner)
const personalSkills = [
  { title: "Python Programming", progress: 30, next: "Loops & Functions", color: "border-green-500/50" },
  { title: "Digital Marketing", progress: 15, next: "SEO Basics", color: "border-orange-500/50" },
  { title: "Project Management", progress: 0, next: "Intro to Agile", color: "border-pink-500/50" },
];

const personalGoals = [
  { id: 1, text: "Complete Python Chapter 3", due: "Today", done: false, type: "personal" },
  { id: 2, text: "Read 2 Research Papers", due: "Fri", done: false, type: "personal" },
  { id: 3, text: "Join 'Tech in Africa' Community", due: "Anytime", done: true, type: "personal" },
];

export const StudentView = () => {
  // Toggle for Demo purposes: Switch between "Onboarded" and "Independent" modes
  const [isLinked, setIsLinked] = useState(true);

  const courses = isLinked ? universityCourses : personalSkills;
  const tasks = isLinked ? universityTasks : personalGoals;

  return (
    <div className="grid grid-cols-12 gap-6 h-full overflow-y-auto p-1">
      
      {/* Mode Switcher (Demo Only) */}
      <div className="col-span-12 flex justify-between items-center bg-navy-900/50 p-4 rounded-xl border border-white/5">
        <div>
           <h2 className="text-xl font-bold text-white">
             {isLinked ? "University Dashboard" : "Personal Workspace"}
           </h2>
           <p className="text-xs text-slate-400">
             {isLinked ? "Synced with University of Lagos" : "Independent Learning Mode"}
           </p>
        </div>
        <div className="flex items-center gap-3 bg-navy-900 border border-white/10 rounded-full px-4 py-1.5">
          <span className="text-xs text-slate-500 uppercase font-bold hidden sm:block">Simulate Mode:</span>
          <button 
            onClick={() => setIsLinked(true)}
            className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${isLinked ? 'bg-cyan-500 text-navy-900' : 'text-slate-400 hover:text-white'}`}
          >
            University
          </button>
          <button 
            onClick={() => setIsLinked(false)}
            className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${!isLinked ? 'bg-purple-500 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Independent
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="col-span-12 lg:col-span-8 space-y-6">
        
        {/* Dynamic Header Stats */}
        <div className="grid grid-cols-3 gap-4">
           {isLinked ? (
             // University Stats
             <>
               <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-gold-500/10 rounded-lg text-gold-400"><Award /></div>
                  <div><div className="text-xs text-slate-400">CGPA</div><div className="text-lg font-bold text-white">4.2/5.0</div></div>
               </div>
               <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400"><Clock /></div>
                  <div><div className="text-xs text-slate-400">Assignments</div><div className="text-lg font-bold text-white">2 Pending</div></div>
               </div>
               <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 rounded-lg text-green-400"><ShieldCheck /></div>
                  <div><div className="text-xs text-slate-400">Attendance</div><div className="text-lg font-bold text-white">96%</div></div>
               </div>
             </>
           ) : (
             // Independent Stats
             <>
               <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400"><Zap /></div>
                  <div><div className="text-xs text-slate-400">Study Streak</div><div className="text-lg font-bold text-white">5 Days</div></div>
               </div>
               <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400"><Target /></div>
                  <div><div className="text-xs text-slate-400">Goals Met</div><div className="text-lg font-bold text-white">12/15</div></div>
               </div>
               <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-pink-500/10 rounded-lg text-pink-400"><Globe /></div>
                  <div><div className="text-xs text-slate-400">Global Rank</div><div className="text-lg font-bold text-white">Top 10%</div></div>
               </div>
             </>
           )}
        </div>

        {/* Course/Skill Grid */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen size={20} className={isLinked ? "text-cyan-400" : "text-purple-400"} /> 
              {isLinked ? "My Semester Courses" : "My Personal Learning Path"}
            </h3>
            {!isLinked && <span className="text-xs text-purple-400 font-bold bg-purple-500/10 px-2 py-1 rounded">Self-Paced</span>}
          </div>
          
          {!isLinked && (
             <div className="mb-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-between">
               <div>
                 <h4 className="text-purple-400 font-bold text-sm">School not connected? No problem.</h4>
                 <p className="text-slate-400 text-xs mt-1">You are in Personal Workspace mode. Your progress is saved locally.</p>
               </div>
               <button className="px-3 py-1.5 bg-purple-500 text-white text-xs font-bold rounded-lg hover:bg-purple-400">Link School</button>
             </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {courses.map((course, i) => (
              <div key={i} className={`p-5 rounded-xl bg-navy-800/50 border ${course.color} relative overflow-hidden group hover:bg-navy-800 transition-colors`}>
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div>
                    <h4 className="font-bold text-white">{course.title}</h4>
                    <p className="text-xs text-slate-400">Next: {course.next}</p>
                  </div>
                  <div className={`p-2 bg-white/5 rounded-full transition-colors cursor-pointer ${isLinked ? 'group-hover:bg-cyan-400/20' : 'group-hover:bg-purple-500/20'}`}>
                    <PlayCircle size={20} className={`text-slate-300 ${isLinked ? 'group-hover:text-cyan-400' : 'group-hover:text-purple-400'}`} />
                  </div>
                </div>
                <div className="w-full h-1.5 bg-navy-950 rounded-full overflow-hidden relative z-10">
                  <div className={`h-full ${isLinked ? 'bg-cyan-400' : 'bg-purple-400'}`} style={{ width: `${course.progress}%` }} />
                </div>
                <div className={`mt-2 text-right text-xs font-mono ${isLinked ? 'text-cyan-400' : 'text-purple-400'}`}>{course.progress}% Complete</div>
                
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
              </div>
            ))}
            
            {/* Add New Card */}
            <div className="p-5 rounded-xl border border-white/5 border-dashed flex flex-col items-center justify-center gap-2 hover:bg-white/5 cursor-pointer transition-colors text-slate-500 hover:text-white h-full min-h-[140px]">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-1">
                 <span className="text-2xl font-light">+</span>
               </div>
               <span className="text-sm font-medium">{isLinked ? "Register Course" : "Add Skill"}</span>
            </div>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="glass-panel p-6 rounded-xl">
           <h3 className="text-lg font-bold text-white mb-4">
             {isLinked ? "Due Assignments" : "My Goals"}
           </h3>
           <div className="space-y-3">
             {tasks.map((task) => (
               <div key={task.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group">
                 <div className="flex items-center gap-3">
                   <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${task.done ? 'border-green-400 bg-green-400/20' : 'border-slate-500'}`}>
                     {task.done && <CheckCircle size={12} className="text-green-400" />}
                   </div>
                   <span className={task.done ? "text-slate-500 line-through" : "text-slate-200"}>{task.text}</span>
                 </div>
                 <span className={`text-xs px-2 py-1 rounded ${task.done ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'}`}>
                   {task.due}
                 </span>
               </div>
             ))}
           </div>
        </div>

      </div>

      {/* Right Sidebar */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        
        {/* AI Coach Widget */}
        <div className={`glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col items-center text-center border-t ${isLinked ? 'border-cyan-500/50' : 'border-purple-500/50'}`}>
           <div className={`absolute inset-0 opacity-10 ${isLinked ? 'bg-cyan-500/10' : 'bg-purple-500/10'}`} />
           
           <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 relative z-10 ${isLinked ? 'bg-cyan-500/20 text-cyan-400' : 'bg-purple-500/20 text-purple-400'}`}>
             <BrainCircuit size={32} />
             <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-current" />
           </div>
           
           <h3 className="text-lg font-bold text-white relative z-10">AI Study Coach</h3>
           <p className="text-slate-400 text-sm mb-6 relative z-10">
             {isLinked 
               ? "I've analyzed your Calculus assignment. You seem stuck on derivatives. Want a quick review?" 
               : "Great progress on Python! I recommend trying a mini-project to solidify your knowledge."}
           </p>
           
           <button className={`w-full py-3 font-bold rounded-lg relative z-10 transition-colors ${isLinked ? 'bg-cyan-400 text-navy-900 hover:bg-cyan-300' : 'bg-purple-500 text-white hover:bg-purple-400'}`}>
             Start Session
           </button>
        </div>

        {/* Resources / Library */}
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Layers size={18} className="text-slate-400" /> Knowledge Hub
          </h3>
          <div className="space-y-3">
             <div className="flex items-center gap-3 p-3 rounded-lg bg-navy-900 border border-white/5 hover:border-white/20 cursor-pointer">
               <div className="p-2 bg-red-500/10 rounded text-red-400"><Video size={16} /></div>
               <div>
                 <div className="text-sm font-bold text-white">Video Library</div>
                 <div className="text-xs text-slate-500">12 New Uploads</div>
               </div>
             </div>
             <div className="flex items-center gap-3 p-3 rounded-lg bg-navy-900 border border-white/5 hover:border-white/20 cursor-pointer">
               <div className="p-2 bg-blue-500/10 rounded text-blue-400"><FileText size={16} /></div>
               <div>
                 <div className="text-sm font-bold text-white">Past Questions</div>
                 <div className="text-xs text-slate-500">JAMB, WAEC, & Uni</div>
               </div>
             </div>
          </div>
        </div>

        {/* Community Teaser */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 border border-white/5">
           <h3 className="font-bold text-white text-sm mb-2">Community Trending</h3>
           <p className="text-xs text-slate-400 mb-4">What students are discussing right now.</p>
           <div className="space-y-2">
             <div className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded w-fit">#ExamPrep2024</div>
             <div className="text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded w-fit">#TechScholarships</div>
           </div>
        </div>

      </div>
    </div>
  );
};