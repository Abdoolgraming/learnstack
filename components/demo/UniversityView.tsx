import React, { useState } from 'react';
import { FileText, CheckSquare, Download, ChevronRight, Search, BookOpen, ShieldCheck } from 'lucide-react';

export const UniversityView = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState([
    { id: 1, code: "CS 301", name: "Data Structures & Algorithms", credits: 4, selected: true },
    { id: 2, code: "MAT 202", name: "Linear Algebra II", credits: 3, selected: true },
    { id: 3, code: "PHY 104", name: "Quantum Mechanics Intro", credits: 4, selected: false },
    { id: 4, code: "HIS 201", name: "African Political Systems", credits: 2, selected: false },
    { id: 5, code: "ENG 305", name: "Technical Writing", credits: 2, selected: false },
    { id: 6, code: "CS 302", name: "Database Systems", credits: 3, selected: false },
    { id: 7, code: "BUS 101", name: "Intro to Microeconomics", credits: 2, selected: false },
  ]);

  const toggleCourse = (id: number) => {
    setCourses(courses.map(c => c.id === id ? { ...c, selected: !c.selected } : c));
  };

  const filteredCourses = courses.filter(course => 
    course.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
    course.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col p-1 space-y-6 overflow-y-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
        <span>Home</span>
        <ChevronRight size={14} />
        <span className="text-white">CampusOS</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Course Registration Panel */}
        <div className="glass-panel p-6 rounded-xl flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <div>
               <h3 className="text-lg font-bold text-white flex items-center gap-2">
                 <CheckSquare size={20} className="text-cyan-400" /> Course Registration
               </h3>
               <p className="text-xs text-slate-400">Select courses for Fall Semester 2024</p>
            </div>
            <div className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold rounded-full border border-cyan-500/20">
              {courses.filter(c => c.selected).reduce((acc, curr) => acc + curr.credits, 0)} Credits Selected
            </div>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
            <input 
              type="text" 
              placeholder="Search course code or name..." 
              className="w-full bg-navy-900 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:border-cyan-400 focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="space-y-2 flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-[300px]">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <div 
                  key={course.id}
                  onClick={() => toggleCourse(course.id)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer flex items-center justify-between group ${
                    course.selected 
                      ? 'bg-cyan-500/10 border-cyan-500/50' 
                      : 'bg-white/5 border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                     <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                       course.selected ? 'bg-cyan-400 border-cyan-400' : 'border-slate-500 group-hover:border-slate-300'
                     }`}>
                       {course.selected && <CheckSquare size={14} className="text-navy-900" />}
                     </div>
                     <div>
                       <div className={`font-bold ${course.selected ? 'text-cyan-400' : 'text-white'}`}>{course.code}</div>
                       <div className="text-xs text-slate-400">{course.name}</div>
                     </div>
                  </div>
                  <div className="text-xs font-mono text-slate-500">{course.credits} CR</div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-40 text-slate-500">
                <Search size={24} className="mb-2 opacity-50" />
                <p className="text-sm">No courses found matching "{searchQuery}"</p>
              </div>
            )}
          </div>

          <button className="w-full mt-6 py-3 bg-cyan-400 text-navy-900 font-bold rounded-lg hover:bg-cyan-300 transition-colors shadow-[0_0_20px_rgba(60,225,247,0.2)]">
            Confirm Registration
          </button>
        </div>

        {/* Transcript Generator Panel */}
        <div className="glass-panel p-6 rounded-xl flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="mb-6 relative z-10">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText size={20} className="text-purple-400" /> Academic Transcript
            </h3>
            <p className="text-xs text-slate-400">Generate official tamper-proof records.</p>
          </div>

          <div className="flex-1 bg-white rounded-lg p-8 relative shadow-inner mb-6 transform transition-transform hover:scale-[1.02] duration-500">
             {/* Paper Texture/Look */}
             <div className="absolute top-0 left-0 w-full h-2 bg-purple-500/20" />
             
             <div className="flex justify-between items-start mb-8">
               <div className="w-12 h-12 rounded-full bg-navy-900 flex items-center justify-center">
                 <ShieldCheck size={24} className="text-white" />
               </div>
               <div className="text-right">
                 <div className="text-navy-900 font-bold text-lg">OFFICIAL TRANSCRIPT</div>
                 <div className="text-xs text-slate-500 font-mono">ID: 884-293-992</div>
               </div>
             </div>

             <div className="space-y-4">
               <div className="h-4 bg-slate-100 rounded w-1/3" />
               <div className="space-y-2">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="flex justify-between border-b border-slate-100 pb-1">
                     <div className="h-3 bg-slate-100 rounded w-1/2" />
                     <div className="h-3 bg-slate-100 rounded w-8" />
                   </div>
                 ))}
               </div>
               <div className="pt-4 flex justify-end">
                  <div className="w-24 h-24 border-4 border-slate-200 rounded-full flex items-center justify-center opacity-50 rotate-[-15deg]">
                    <span className="text-xs font-black text-slate-300 uppercase">Verified</span>
                  </div>
               </div>
             </div>
          </div>

          <button className="w-full py-3 bg-white/5 border border-white/10 text-white font-bold rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2 group relative z-10">
            <Download size={18} className="group-hover:translate-y-1 transition-transform" />
            Download PDF
          </button>

        </div>

      </div>
    </div>
  );
};