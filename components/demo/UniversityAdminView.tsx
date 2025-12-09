import React, { useState } from 'react';
import { BarChart, Bar, ResponsiveContainer, XAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts';
import { Building2, Users, FileText, GraduationCap, Server, Search, CheckCircle, AlertTriangle, FileCheck, BrainCircuit, Activity, Download, Settings, Layout, Upload, Palette, Smartphone, Globe, PenTool } from 'lucide-react';

const enrollmentData = [
  { faculty: 'Sci', students: 1200 },
  { faculty: 'Eng', students: 1800 },
  { faculty: 'Arts', students: 900 },
  { faculty: 'Law', students: 600 },
  { faculty: 'Med', students: 850 },
  { faculty: 'Soc', students: 1100 },
];

const feeData = [
  { month: 'Jan', amount: 450 },
  { month: 'Feb', amount: 520 },
  { month: 'Mar', amount: 480 },
  { month: 'Apr', amount: 600 },
  { month: 'May', amount: 550 },
  { month: 'Jun', amount: 700 },
];

export const UniversityAdminView = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'settings'>('overview');
  
  // Customization State
  const [config, setConfig] = useState({
    name: "University of Lagos",
    tagline: "In Deed and In Truth",
    primaryColor: "#3CE1F7", // Default cyan
    accentColor: "#F2C94C", // Default gold
    theme: "modern"
  });

  const colors = [
    { name: "Cyan", val: "#3CE1F7" },
    { name: "Purple", val: "#a855f7" },
    { name: "Green", val: "#10b981" },
    { name: "Gold", val: "#F2C94C" },
    { name: "Red", val: "#ef4444" },
  ];

  return (
    <div className="h-full flex flex-col p-1 overflow-y-auto">
      
      {/* Navigation Tabs */}
      <div className="flex gap-4 border-b border-white/5 pb-4 mb-6">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'overview' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
        >
          <Activity size={16} /> Campus Dashboard
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'settings' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
        >
          <Settings size={16} /> Portal Settings
        </button>
      </div>

      {activeTab === 'overview' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* 1. Top Level KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {[
              { label: "Total Students", val: "24,503", sub: "Active Enrollment", icon: <Users size={16} className="text-cyan-400" />, border: "border-cyan-400" },
              { label: "Fee Collection", val: "$3.2M", sub: "85% Target Met", icon: <Building2 size={16} className="text-gold-400" />, border: "border-gold-400" },
              { label: "Courses", val: "1,204", sub: "Registration Open", icon: <BookOpenIcon size={16} className="text-purple-400" />, border: "border-purple-400" },
              { label: "Exam Readiness", val: "92%", sub: "Hall Allocation", icon: <FileCheck size={16} className="text-green-400" />, border: "border-green-400" },
              { label: "Transcripts", val: "45", sub: "Pending Approval", icon: <FileText size={16} className="text-orange-400" />, border: "border-orange-400" },
              { label: "System Load", val: "34%", sub: "Optimal", icon: <Server size={16} className="text-blue-400" />, border: "border-blue-400" },
            ].map((kpi, i) => (
              <div key={i} className={`glass-panel p-4 rounded-xl border-t-2 ${kpi.border} relative overflow-hidden group hover:bg-white/5 transition-colors`}>
                 <div className="flex justify-between items-start mb-2">
                   <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{kpi.label}</span>
                   {kpi.icon}
                 </div>
                 <div className="text-2xl font-bold text-white mb-1">{kpi.val}</div>
                 <div className="text-[10px] text-slate-500">{kpi.sub}</div>
                 {/* Progress Arc */}
                 <div className="absolute bottom-0 left-0 h-1 bg-white/5 w-full">
                   <div className="h-full bg-current opacity-50" style={{ width: '70%', color: 'inherit' }} />
                 </div>
              </div>
            ))}
          </div>

          {/* 2. Campus Operations Console */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
               <Activity size={20} className="text-indigo-400" /> Campus Operations Console
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
               {[
                 { title: "Admissions Portal", desc: "Manage applications & intake", icon: <Users size={24} className="text-blue-400" />, color: "bg-blue-500/10" },
                 { title: "Course Allocation", desc: "Assign lecturers & units", icon: <GraduationCap size={24} className="text-purple-400" />, color: "bg-purple-500/10" },
                 { title: "Lecturer Overview", desc: "Staff directory & workload", icon: <Users size={24} className="text-pink-400" />, color: "bg-pink-500/10" },
                 { title: "SIS Control", desc: "Student Information System", icon: <Server size={24} className="text-cyan-400" />, color: "bg-cyan-500/10" },
                 { title: "Exam Centre", desc: "Timetables & CBT config", icon: <FileCheck size={24} className="text-green-400" />, color: "bg-green-500/10" },
                 { title: "Transcript Office", desc: "Digital records & verification", icon: <FileText size={24} className="text-gold-400" />, color: "bg-gold-500/10" },
               ].map((card, i) => (
                 <div key={i} className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-all cursor-pointer group border border-white/5 hover:border-indigo-500/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-10 transition-opacity" />
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg ${card.color} group-hover:scale-110 transition-transform`}>
                        {card.icon}
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Download size={16} className="text-slate-400 hover:text-white" />
                      </div>
                    </div>
                    <h4 className="text-white font-bold text-lg mb-1">{card.title}</h4>
                    <p className="text-slate-400 text-sm">{card.desc}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* 3. Analytics & Visualization */}
          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* Faculty Chart */}
            <div className="lg:col-span-2 glass-panel p-6 rounded-xl relative overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-bold text-white">Faculty Enrollment Heatmap</h3>
                 <select className="bg-navy-900 border border-white/10 text-xs text-white rounded px-2 py-1 outline-none">
                   <option>2024/2025 Session</option>
                 </select>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={enrollmentData} barSize={40}>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="faculty" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                    <Bar dataKey="students" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Insights Orb */}
            <div className="glass-panel p-0 rounded-xl overflow-hidden flex flex-col relative">
               <div className="absolute inset-0 bg-indigo-500/5 animate-pulse-slow pointer-events-none" />
               <div className="p-6 border-b border-white/5 bg-indigo-900/10">
                 <div className="flex items-center gap-3 mb-2">
                   <BrainCircuit size={20} className="text-indigo-400" />
                   <h3 className="font-bold text-white">Campus AI</h3>
                 </div>
                 <p className="text-xs text-indigo-200">Processing live data streams...</p>
               </div>
               
               <div className="p-6 space-y-4 flex-1">
                 <div className="flex gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                   <div>
                     <div className="text-sm font-bold text-white mb-1">Dropout Risk Detected</div>
                     <p className="text-xs text-slate-400">120 students in Engineering Year 1 show low attendance patterns.</p>
                   </div>
                 </div>
                 <div className="flex gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                   <div>
                     <div className="text-sm font-bold text-white mb-1">Research Output Up</div>
                     <p className="text-xs text-slate-400">Faculty of Science published 15 papers this month.</p>
                   </div>
                 </div>
               </div>
               
               <div className="p-4 bg-white/5 border-t border-white/5">
                 <button className="w-full py-2 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded hover:bg-indigo-500/30 transition-colors">Generate Full Report</button>
               </div>
            </div>

          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 h-full animate-in fade-in slide-in-from-right-4 duration-500">
          
          {/* Settings Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                <Palette size={20} className="text-cyan-400" /> Branding
              </h3>
              <p className="text-xs text-slate-400 mb-6">Customize your university portal appearance.</p>
              
              <div className="space-y-5">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Institution Name</label>
                  <input 
                    className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white focus:border-cyan-400 outline-none"
                    value={config.name}
                    onChange={(e) => setConfig({...config, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Motto / Tagline</label>
                  <input 
                    className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white focus:border-cyan-400 outline-none"
                    value={config.tagline}
                    onChange={(e) => setConfig({...config, tagline: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Brand Color</label>
                  <div className="flex gap-2">
                    {colors.map((c) => (
                      <button 
                        key={c.name}
                        onClick={() => setConfig({...config, primaryColor: c.val})}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${config.primaryColor === c.val ? 'border-white scale-110' : 'border-transparent'}`}
                        style={{ backgroundColor: c.val }}
                      >
                        {config.primaryColor === c.val && <CheckCircle size={14} className="text-navy-900" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-2">University Logo</label>
                  <div className="border-2 border-dashed border-white/10 rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 hover:border-cyan-400/50 hover:bg-cyan-400/5 cursor-pointer transition-colors">
                    <Upload size={24} className="mb-2" />
                    <span className="text-xs">Drop PNG or SVG here</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl">
               <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                 <Layout size={20} className="text-purple-400" /> Portal Modules
               </h3>
               <div className="space-y-3">
                 {['Student Information System', 'Alumni Network', 'Research Repository', 'Hostel Management'].map((mod, i) => (
                   <label key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10">
                     <span className="text-sm text-slate-300">{mod}</span>
                     <input type="checkbox" defaultChecked className="accent-purple-500" />
                   </label>
                 ))}
               </div>
            </div>
            
            <button className="w-full py-3 bg-white text-navy-900 font-bold rounded-lg hover:bg-slate-200 transition-colors">
              Save Changes
            </button>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-8 flex flex-col">
             <div className="bg-navy-900 border border-white/10 rounded-t-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="bg-navy-950 px-3 py-1 rounded text-[10px] text-slate-500 w-64 flex items-center gap-2">
                    <Globe size={10} /> portal.{config.name.toLowerCase().replace(/\s/g, '')}.edu.ng
                  </div>
                </div>
                <div className="text-xs text-slate-500 font-bold uppercase">Live Preview</div>
             </div>
             
             {/* Simulated Preview Iframe */}
             <div className="flex-1 bg-[#050A13] border-x border-b border-white/10 rounded-b-xl relative overflow-hidden flex flex-col items-center justify-center p-8">
                
                {/* Simulated Portal Page */}
                <div className="w-full max-w-2xl bg-navy-900 rounded-2xl border border-white/5 overflow-hidden shadow-2xl relative">
                   {/* Custom Header */}
                   <div className="h-40 relative flex items-end p-6" style={{ background: `linear-gradient(to right, ${config.primaryColor}22, #0A1321)` }}>
                      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: config.primaryColor }} />
                      <div className="flex items-end gap-4 relative z-10">
                         <div className="w-20 h-20 rounded-xl bg-white flex items-center justify-center shadow-lg">
                            <Building2 size={40} style={{ color: config.primaryColor }} />
                         </div>
                         <div className="mb-2">
                            <h1 className="text-2xl font-bold text-white leading-none mb-1">{config.name}</h1>
                            <p className="text-sm opacity-70" style={{ color: config.primaryColor }}>{config.tagline}</p>
                         </div>
                      </div>
                   </div>
                   
                   {/* Custom Body */}
                   <div className="p-8 grid grid-cols-2 gap-6">
                      <div className="col-span-2 p-6 rounded-xl bg-white/5 border border-white/5 text-center">
                         <h2 className="text-xl font-bold text-white mb-2">Student Portal Login</h2>
                         <p className="text-slate-400 text-sm mb-6">Access your courses, results, and fees.</p>
                         <button 
                           className="px-8 py-3 rounded-lg font-bold text-navy-900 transition-transform hover:scale-105"
                           style={{ backgroundColor: config.primaryColor }}
                         >
                           Sign In with Student ID
                         </button>
                      </div>
                      
                      <div className="p-4 rounded-xl border border-white/5 bg-navy-950">
                         <div className="w-8 h-8 rounded bg-white/10 mb-3 flex items-center justify-center text-white">
                           <FileText size={16} />
                         </div>
                         <div className="text-sm font-bold text-white">Check Admission</div>
                      </div>
                      
                      <div className="p-4 rounded-xl border border-white/5 bg-navy-950">
                         <div className="w-8 h-8 rounded bg-white/10 mb-3 flex items-center justify-center text-white">
                           <Server size={16} />
                         </div>
                         <div className="text-sm font-bold text-white">Transcript Portal</div>
                      </div>
                   </div>
                </div>

                <div className="mt-8 flex gap-4 text-xs text-slate-500">
                   <div className="flex items-center gap-2"><Smartphone size={14} /> Mobile Responsive</div>
                   <div className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Accessibility Compliant</div>
                </div>

             </div>
          </div>

        </div>
      )}

    </div>
  );
};

// Helper Icon
const BookOpenIcon = ({ size, className }: { size: number, className: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);