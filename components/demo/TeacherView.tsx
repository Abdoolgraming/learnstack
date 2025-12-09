import React, { useState } from 'react';
import { CheckSquare, MoreHorizontal, Plus, Search, BrainCircuit, Users, FileText, Download, Printer, AlertCircle } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer } from 'recharts';

const attendanceData = [
  { time: '8:00', count: 12 },
  { time: '8:05', count: 28 },
  { time: '8:10', count: 42 },
  { time: '8:15', count: 45 },
];

const students = [
  { id: 1, name: "Zainab A.", id_num: "STU-001", score: 92, status: "Excellent" },
  { id: 2, name: "David K.", id_num: "STU-002", score: 78, status: "Good" },
  { id: 3, name: "Emmanuel O.", id_num: "STU-003", score: 45, status: "At Risk" },
  { id: 4, name: "Grace M.", id_num: "STU-004", score: 88, status: "Excellent" },
  { id: 5, name: "Samuel T.", id_num: "STU-005", score: 65, status: "Average" },
];

export const TeacherView = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'gradebook'>('dashboard');

  return (
    <div className="h-full flex flex-col p-1 space-y-6 overflow-y-auto">
      
      {/* Top Navigation / Mode Switch */}
      <div className="flex gap-4 border-b border-white/5 pb-4">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'dashboard' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
        >
          Classroom Dashboard
        </button>
        <button 
          onClick={() => setActiveTab('gradebook')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'gradebook' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
        >
          Gradebook & Results
        </button>
      </div>

      {activeTab === 'dashboard' ? (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Quick Stats Widgets */}
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Attendance Widget */}
            <div className="glass-panel p-5 rounded-xl relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-white font-bold">Attendance Today</h3>
                  <p className="text-xs text-slate-400">Class 5A • Mathematics</p>
                </div>
                <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
                  <Users size={18} />
                </div>
              </div>
              <div className="flex items-end gap-2 mb-4">
                 <span className="text-3xl font-bold text-white">45</span>
                 <span className="text-sm text-slate-400 mb-1">/ 48 Present</span>
              </div>
              <div className="h-16 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <Bar dataKey="count" fill="#4ade80" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Marking Widget */}
            <div className="glass-panel p-5 rounded-xl border-l-4 border-purple-500 hover:bg-white/5 transition-colors cursor-pointer group">
               <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-white font-bold">Mark Assignments</h3>
                  <p className="text-xs text-slate-400">Homework 3: Algebra</p>
                </div>
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                  <CheckSquare size={18} />
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-2">12 <span className="text-sm font-normal text-slate-400">Pending</span></div>
              <div className="w-full bg-navy-900 rounded-full h-1.5 overflow-hidden">
                <div className="bg-purple-500 h-full w-3/4 group-hover:animate-pulse" />
              </div>
            </div>

            {/* Report Card Widget */}
            <div className="glass-panel p-5 rounded-xl border-l-4 border-cyan-400 hover:bg-white/5 transition-colors cursor-pointer group">
               <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-white font-bold">Generate Reports</h3>
                  <p className="text-xs text-slate-400">Mid-Term Assessment</p>
                </div>
                <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
                  <FileText size={18} />
                </div>
              </div>
              <div className="flex items-center gap-2 text-cyan-400 font-bold mt-4">
                <Printer size={16} /> Print All (48)
              </div>
            </div>
          </div>

          {/* Middle Section: Class Cards */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">My Classes</h3>
              <button className="text-xs text-cyan-400 font-bold flex items-center gap-1 hover:text-white"><Plus size={14} /> Add Class</button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {['Mathematics (5A)', 'Physics (SS2)', 'Further Maths (SS3)'].map((cls, i) => (
                <div key={i} className="p-4 bg-navy-800/50 border border-white/5 rounded-xl hover:border-cyan-500/30 transition-all cursor-pointer flex justify-between items-center group">
                   <div className="flex items-center gap-4">
                     <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${i===0 ? 'bg-blue-500/20 text-blue-400' : i===1 ? 'bg-purple-500/20 text-purple-400' : 'bg-orange-500/20 text-orange-400'}`}>
                       {cls.charAt(0)}
                     </div>
                     <div>
                       <div className="text-white font-bold">{cls}</div>
                       <div className="text-xs text-slate-400">48 Students • 08:00 AM</div>
                     </div>
                   </div>
                   <MoreHorizontal className="text-slate-500 group-hover:text-white" size={18} />
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions Panel */}
          <div className="glass-panel p-6 rounded-xl border border-gold-500/20 bg-gradient-to-r from-gold-500/5 to-transparent">
             <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/50 flex items-center justify-center flex-shrink-0">
                 <BrainCircuit size={20} className="text-gold-400" />
               </div>
               <div className="flex-1">
                 <h3 className="text-gold-400 font-bold mb-1 text-sm uppercase tracking-wide">AI Insight</h3>
                 <p className="text-white font-medium mb-2">3 students scored below 50% in the last 2 quizzes.</p>
                 <p className="text-sm text-slate-400 mb-4">I've prepared a remedial worksheet for Emmanuel O., Sarah J., and Tobi B. Would you like to assign it?</p>
                 <div className="flex gap-3">
                   <button className="px-4 py-2 bg-gold-500 text-navy-900 text-sm font-bold rounded-lg hover:bg-gold-400 transition-colors">Assign Worksheet</button>
                   <button className="px-4 py-2 bg-white/5 text-white text-sm font-bold rounded-lg hover:bg-white/10 transition-colors">View Analysis</button>
                 </div>
               </div>
             </div>
          </div>

        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 h-full flex flex-col">
          {/* Gradebook Toolbar */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-navy-800/50 p-4 rounded-xl border border-white/5">
             <div className="flex items-center gap-2 w-full md:w-auto">
               <Search size={18} className="text-slate-500" />
               <input placeholder="Search student..." className="bg-transparent border-none text-white focus:outline-none text-sm w-full" />
             </div>
             <div className="flex gap-2">
               <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white" title="Export PDF"><Download size={18} /></button>
               <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white" title="Print"><Printer size={18} /></button>
             </div>
          </div>

          {/* Gradebook Table */}
          <div className="flex-1 glass-panel rounded-xl overflow-hidden border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-navy-900 text-xs uppercase font-bold text-slate-500">
                  <tr>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">ID Number</th>
                    <th className="p-4">Test 1 (20)</th>
                    <th className="p-4">Test 2 (20)</th>
                    <th className="p-4">Exam (60)</th>
                    <th className="p-4">Total (100)</th>
                    <th className="p-4">Grade</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {students.map((stu) => (
                    <tr key={stu.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="p-4 font-bold text-white">{stu.name}</td>
                      <td className="p-4 font-mono text-xs">{stu.id_num}</td>
                      <td className="p-4"><input className="w-12 bg-transparent border-b border-transparent focus:border-cyan-400 text-center outline-none" defaultValue={Math.floor(stu.score * 0.2)} /></td>
                      <td className="p-4"><input className="w-12 bg-transparent border-b border-transparent focus:border-cyan-400 text-center outline-none" defaultValue={Math.floor(stu.score * 0.18)} /></td>
                      <td className="p-4"><input className="w-12 bg-transparent border-b border-transparent focus:border-cyan-400 text-center outline-none" defaultValue={Math.floor(stu.score * 0.6)} /></td>
                      <td className="p-4 font-bold text-white">{stu.score}</td>
                      <td className={`p-4 font-bold ${stu.score >= 70 ? 'text-green-400' : stu.score >= 50 ? 'text-orange-400' : 'text-red-400'}`}>
                        {stu.score >= 70 ? 'A' : stu.score >= 60 ? 'B' : stu.score >= 50 ? 'C' : 'F'}
                      </td>
                      <td className="p-4">
                        {stu.status === 'At Risk' && (
                          <div className="flex items-center gap-1 text-red-400 text-xs bg-red-500/10 px-2 py-1 rounded-full w-fit">
                            <AlertCircle size={12} /> At Risk
                          </div>
                        )}
                        {stu.status === 'Excellent' && <span className="text-green-400 text-xs">Trending Up</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};