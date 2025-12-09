import React, { useState } from 'react';
import { BarChart, Bar, XAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Download, Users, DollarSign, AlertCircle, Calendar, FileText, Briefcase, ChevronRight, BrainCircuit, Printer, Megaphone, CheckCircle, Clock, X, Filter, Send, CreditCard, GraduationCap, TrendingUp } from 'lucide-react';

const attendanceData = [
  { name: 'Mon', present: 850, absent: 50 },
  { name: 'Tue', present: 880, absent: 20 },
  { name: 'Wed', present: 840, absent: 60 },
  { name: 'Thu', present: 860, absent: 40 },
  { name: 'Fri', present: 820, absent: 80 },
];

const revenueData = [
  { name: 'Jan', val: 4000 },
  { name: 'Feb', val: 3000 },
  { name: 'Mar', val: 2000 },
  { name: 'Apr', val: 2780 },
  { name: 'May', val: 1890 },
  { name: 'Jun', val: 2390 },
  { name: 'Jul', val: 3490 },
];

const resultWorkflowData = [
  { stage: 'Teacher Input', count: 45, total: 45, status: 'Completed' },
  { stage: 'HOS Validation', count: 40, total: 45, status: 'In Progress' },
  { stage: 'Admin Publish', count: 0, total: 45, status: 'Pending' },
];

const feeStatusData = [
  { name: 'Paid', value: 65, color: '#4ade80' },
  { name: 'Partial', value: 20, color: '#facc15' },
  { name: 'Unpaid', value: 15, color: '#f87171' },
];

type AdminTab = 'overview' | 'attendance' | 'academics' | 'finance' | 'community';

export const AdminView = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [showAIAutopilot, setShowAIAutopilot] = useState(true);

  // --- SUB-COMPONENTS FOR MODULES ---

  const AttendanceModule = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-xl border-l-4 border-green-400">
          <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Daily Attendance</h3>
          <div className="text-3xl font-bold text-white mb-1">94.5%</div>
          <div className="text-xs text-green-400">Above average (+2.1%)</div>
        </div>
        <div className="glass-panel p-6 rounded-xl border-l-4 border-red-400">
           <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Chronic Absenteeism</h3>
           <div className="text-3xl font-bold text-white mb-1">12</div>
           <div className="text-xs text-red-400">Students missed &gt;3 days this week</div>
        </div>
        <div className="glass-panel p-6 rounded-xl border-l-4 border-blue-400">
           <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Staff Punctuality</h3>
           <div className="text-3xl font-bold text-white mb-1">98%</div>
           <div className="text-xs text-blue-400">2 Late arrivals today</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-xl">
           <h3 className="font-bold text-white mb-4">Live Attendance Log</h3>
           <div className="space-y-3">
             {[
               { time: '07:45 AM', event: 'JSS 1B Register Closed', status: 'On Time' },
               { time: '08:05 AM', event: 'SS 2A Register Closed', status: 'Late' },
               { time: '08:10 AM', event: 'Mr. Okon (Maths) Clocked In', status: 'Late' },
               { time: '08:15 AM', event: 'Mrs. Adebayo (English) Clocked In', status: 'On Time' },
             ].map((log, i) => (
               <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                 <div className="flex items-center gap-3">
                   <Clock size={16} className="text-slate-500" />
                   <div>
                     <div className="text-sm font-bold text-white">{log.event}</div>
                     <div className="text-xs text-slate-500">{log.time}</div>
                   </div>
                 </div>
                 <span className={`text-xs font-bold px-2 py-1 rounded ${log.status === 'Late' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>{log.status}</span>
               </div>
             ))}
           </div>
        </div>
        
        <div className="glass-panel p-6 rounded-xl flex flex-col">
           <h3 className="font-bold text-white mb-4 flex items-center gap-2">
             <BrainCircuit size={18} className="text-purple-400" /> AI Absence Predictor
           </h3>
           <p className="text-sm text-slate-400 mb-4">
             Based on historical data, the following students are at high risk of absenteeism next week due to health trends or transport issues in their zones.
           </p>
           <div className="space-y-2 flex-1">
              {['Chioma N. (SS2)', 'David L. (JSS3)', 'Ibrahim M. (SS1)'].map((stu, i) => (
                <div key={i} className="flex justify-between items-center p-2 rounded bg-red-500/5 border border-red-500/10">
                  <span className="text-sm text-white">{stu}</span>
                  <button className="text-xs text-red-400 hover:text-white underline">Notify Parent</button>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );

  const AcademicsModule = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="glass-panel p-6 rounded-xl">
        <h3 className="text-lg font-bold text-white mb-6">Result Processing Workflow (Term 2)</h3>
        <div className="relative">
          {/* Progress Bar Background */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-3 relative z-10">
            {resultWorkflowData.map((stage, i) => (
               <div key={i} className="flex flex-col items-center text-center group">
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-3 border-4 border-[#0A1321] transition-colors ${
                   stage.status === 'Completed' ? 'bg-green-500 text-navy-900' : 
                   stage.status === 'In Progress' ? 'bg-gold-500 text-navy-900 animate-pulse' : 
                   'bg-navy-800 border-white/20 text-slate-500'
                 }`}>
                   {stage.status === 'Completed' ? <CheckCircle size={20} /> : i + 1}
                 </div>
                 <h4 className={`font-bold ${stage.status === 'Pending' ? 'text-slate-500' : 'text-white'}`}>{stage.stage}</h4>
                 <div className="text-xs text-slate-400 mt-1">{stage.count}/{stage.total} Batches</div>
               </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
         <div className="glass-panel p-6 rounded-xl">
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-white">Pending Approvals</h3>
               <span className="text-xs bg-gold-500/10 text-gold-400 px-2 py-1 rounded">5 Action Items</span>
            </div>
            <div className="space-y-3">
               {[
                 { subject: "Mathematics (JSS 1)", teacher: "Mr. Okon", issue: "Grade Inflation (+15%)" },
                 { subject: "Civic Education (SS 2)", teacher: "Mrs. Bala", issue: "Missing CA2 Scores" },
               ].map((item, i) => (
                 <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/5 hover:border-gold-400/30 transition-colors">
                    <div className="flex justify-between mb-1">
                      <span className="text-white font-bold text-sm">{item.subject}</span>
                      <span className="text-xs text-slate-400">{item.teacher}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-red-400">
                      <AlertCircle size={12} /> {item.issue}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 py-1.5 bg-green-500/10 text-green-400 text-xs font-bold rounded hover:bg-green-500/20">Approve</button>
                      <button className="flex-1 py-1.5 bg-red-500/10 text-red-400 text-xs font-bold rounded hover:bg-red-500/20">Query</button>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="glass-panel p-6 rounded-xl flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center mb-4">
               <Printer size={32} className="text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Publish Reports</h3>
            <p className="text-slate-400 text-sm mb-6">
              Release results to 450 parents via SMS and Student Portal? <br/>
              <span className="text-gold-400 text-xs">Note: Outstanding fees will block access automatically.</span>
            </p>
            <button className="px-8 py-3 bg-white text-navy-900 font-bold rounded-lg hover:bg-purple-400 transition-colors">
              Publish All Results
            </button>
         </div>
      </div>
    </div>
  );

  const FinanceModule = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
       <div className="grid lg:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-xl lg:col-span-2">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-white">Fee Collection Trends</h3>
                <div className="flex gap-2">
                  <button className="text-xs bg-white/10 text-white px-3 py-1 rounded-full">Term 1</button>
                  <button className="text-xs text-slate-400 px-3 py-1 rounded-full hover:text-white">Term 2</button>
                </div>
             </div>
             <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                    <Bar dataKey="val" fill="#F2C94C" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          <div className="glass-panel p-6 rounded-xl">
             <h3 className="font-bold text-white mb-6">Payment Status</h3>
             <div className="h-48 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={feeStatusData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {feeStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                  <span className="text-2xl font-bold text-white">65%</span>
                  <span className="text-xs text-slate-400">Cleared</span>
                </div>
             </div>
             <div className="space-y-2 mt-4">
                <div className="flex justify-between text-sm"><span className="text-green-400">Fully Paid</span> <span className="text-white">850 Students</span></div>
                <div className="flex justify-between text-sm"><span className="text-yellow-400">Partial</span> <span className="text-white">240 Students</span></div>
                <div className="flex justify-between text-sm"><span className="text-red-400">Unpaid</span> <span className="text-white">120 Students</span></div>
             </div>
          </div>
       </div>

       <div className="glass-panel p-6 rounded-xl border border-gold-500/20 bg-gradient-to-r from-gold-500/5 to-transparent flex justify-between items-center">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-gold-500/10 rounded-full border border-gold-500/30 text-gold-400">
                <Megaphone size={24} />
             </div>
             <div>
               <h3 className="text-lg font-bold text-white">Automated Payment Reminders</h3>
               <p className="text-sm text-slate-400">Send SMS/Email to 120 parents with outstanding balance.</p>
             </div>
          </div>
          <button className="px-6 py-3 bg-gold-500 text-navy-900 font-bold rounded-lg hover:bg-gold-400 transition-colors">
             Send Reminders
          </button>
       </div>
    </div>
  );

  const CommunityModule = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
       <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-xl">
             <h3 className="font-bold text-white mb-4">Broadcast Message</h3>
             <div className="space-y-4">
               <div>
                 <label className="text-xs text-slate-500 uppercase font-bold">Target Audience</label>
                 <select className="w-full bg-navy-900 border border-white/10 rounded-lg p-2 text-white mt-1 outline-none">
                   <option>All Parents</option>
                   <option>Teaching Staff</option>
                   <option>JSS 3 Students (Exam Year)</option>
                 </select>
               </div>
               <div>
                 <label className="text-xs text-slate-500 uppercase font-bold">Message Subject</label>
                 <input className="w-full bg-navy-900 border border-white/10 rounded-lg p-2 text-white mt-1 outline-none" placeholder="e.g. Mid-Term Break Notice" />
               </div>
               <div>
                 <label className="text-xs text-slate-500 uppercase font-bold">Content</label>
                 <textarea className="w-full bg-navy-900 border border-white/10 rounded-lg p-2 text-white mt-1 outline-none h-24 resize-none" placeholder="Type your message here..." />
               </div>
               <button className="w-full py-3 bg-cyan-400 text-navy-900 font-bold rounded-lg hover:bg-cyan-300 transition-colors flex items-center justify-center gap-2">
                 <Send size={16} /> Send Broadcast
               </button>
             </div>
          </div>

          <div className="space-y-6">
             <div className="glass-panel p-6 rounded-xl">
               <h3 className="font-bold text-white mb-4">Latest Bulletins</h3>
               <div className="space-y-3">
                 {[
                   { title: "PTA Meeting Scheduled", date: "Oct 24", reads: 845 },
                   { title: "Inter-House Sports Postponed", date: "Oct 20", reads: 1205 },
                   { title: "New School Bus Route", date: "Oct 15", reads: 650 },
                 ].map((post, i) => (
                   <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <div>
                        <div className="text-white text-sm font-bold">{post.title}</div>
                        <div className="text-xs text-slate-500">{post.date}</div>
                      </div>
                      <div className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">{post.reads} Reads</div>
                   </div>
                 ))}
               </div>
             </div>

             <div className="glass-panel p-6 rounded-xl border border-cyan-500/20">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 <h3 className="font-bold text-white">Parent Engagement Score</h3>
               </div>
               <div className="text-3xl font-bold text-white mb-1">8.4/10</div>
               <p className="text-xs text-slate-400">High engagement detected this week due to Exam Schedule release.</p>
             </div>
          </div>
       </div>
    </div>
  );

  // --- MAIN RENDER ---

  return (
    <div className="h-full flex flex-col p-1 space-y-6 overflow-y-auto relative">
      
      {/* 1. Extended Navigation Header (Workflow Layer) */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-white/5 pb-4 sticky top-0 bg-[#050A13]/90 backdrop-blur-md z-30 pt-2">
         <div className="flex bg-navy-900 p-1 rounded-lg border border-white/10">
            {[
              { id: 'overview', label: 'Dashboard', icon: Briefcase },
              { id: 'attendance', label: 'Attendance', icon: Clock },
              { id: 'academics', label: 'Academics', icon: GraduationCap },
              { id: 'finance', label: 'Finance', icon: DollarSign },
              { id: 'community', label: 'Community', icon: Megaphone },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/20 text-cyan-400 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon size={16} />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
         </div>

         {/* School Setup Status Widget (Phase 8 Logic) */}
         <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-lg">
           <div className="flex flex-col items-end">
             <span className="text-[10px] text-slate-400 uppercase font-bold">Setup Status</span>
             <span className="text-xs text-white font-bold">85% Complete</span>
           </div>
           <div className="w-8 h-8 rounded-full border-2 border-slate-700 relative flex items-center justify-center">
             <div className="absolute inset-0 border-2 border-green-500 rounded-full" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 85%)' }} />
             <span className="text-[8px] text-green-400">ON</span>
           </div>
         </div>
      </div>

      {/* 2. Main Content Area Switcher */}
      
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          
          {/* AI Autopilot Widget (Phase 9) */}
          {showAIAutopilot && (
            <div className="w-full bg-gradient-to-r from-cyan-900/40 to-navy-900 border border-cyan-500/30 rounded-xl p-4 flex items-center justify-between shadow-lg shadow-cyan-500/5">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center relative">
                    <BrainCircuit size={24} className="text-cyan-400 animate-pulse" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-navy-900" />
                 </div>
                 <div>
                   <h3 className="font-bold text-white text-lg">AI Autopilot Suggestions</h3>
                   <p className="text-slate-400 text-sm">I found 3 critical tasks for this week based on recent data.</p>
                 </div>
               </div>
               <div className="flex gap-3">
                 <button className="px-4 py-2 bg-cyan-500 text-navy-900 font-bold rounded-lg hover:bg-cyan-400 transition-colors text-sm">
                   Review Tasks
                 </button>
                 <button onClick={() => setShowAIAutopilot(false)} className="p-2 hover:bg-white/10 rounded-lg text-slate-400">
                   <X size={20} />
                 </button>
               </div>
            </div>
          )}

          {/* Original Dashboard Layout Preserved */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Attendance Rate", val: "94.2%", sub: "+1.2% this week", icon: <Users size={20} className="text-cyan-400" />, border: "border-cyan-400" },
              { label: "Fee Collection", val: "$45.2k", sub: "85% of Term 2 Target", icon: <DollarSign size={20} className="text-gold-400" />, border: "border-gold-400" },
              { label: "Pending Results", val: "124", sub: "JSS3 Math & English", icon: <FileText size={20} className="text-purple-400" />, border: "border-purple-400" },
              { label: "System Alerts", val: "3", sub: "1 Server, 2 Academic", icon: <AlertCircle size={20} className="text-red-400" />, border: "border-red-400" },
            ].map((kpi, i) => (
              <div key={i} className={`glass-panel p-5 rounded-xl border-t-4 ${kpi.border} relative overflow-hidden group hover:-translate-y-1 transition-transform`}>
                 <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="flex justify-between items-start mb-2 relative z-10">
                   <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">{kpi.label}</span>
                   {kpi.icon}
                 </div>
                 <div className="text-3xl font-bold text-white mb-1 relative z-10">{kpi.val}</div>
                 <div className="text-xs text-slate-500 relative z-10">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
               <Briefcase size={20} className="text-slate-400" /> Administrative Console
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
               {[
                 { title: "Attendance Manager", desc: "Manage daily registers & leaves", icon: <Calendar size={24} className="text-blue-400" />, color: "bg-blue-500/10", action: () => setActiveTab('attendance') },
                 { title: "Result Engine", desc: "Process WAEC/NECO grades", icon: <FileText size={24} className="text-purple-400" />, color: "bg-purple-500/10", action: () => setActiveTab('academics') },
                 { title: "Staff Oversight", desc: "Track teacher performance", icon: <Briefcase size={24} className="text-green-400" />, color: "bg-green-500/10", action: () => {} },
                 { title: "Financials", desc: "Invoices, payments & payroll", icon: <DollarSign size={24} className="text-gold-400" />, color: "bg-gold-500/10", action: () => setActiveTab('finance') },
                 { title: "Student Directory", desc: "1,240 active profiles", icon: <Users size={24} className="text-cyan-400" />, color: "bg-cyan-500/10", action: () => {} },
                 { title: "Community Hub", desc: "Parent announcements", icon: <Megaphone size={24} className="text-pink-400" />, color: "bg-pink-500/10", action: () => setActiveTab('community') },
               ].map((card, i) => (
                 <div key={i} onClick={card.action} className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-all cursor-pointer group border border-white/5 hover:border-white/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-10 transition-opacity" />
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg ${card.color} group-hover:scale-110 transition-transform`}>
                        {card.icon}
                      </div>
                      <ChevronRight size={16} className="text-slate-600 group-hover:text-white" />
                    </div>
                    <h4 className="text-white font-bold text-lg mb-1">{card.title}</h4>
                    <p className="text-slate-400 text-sm">{card.desc}</p>
                 </div>
               ))}
            </div>
          </div>

          <div className="glass-panel p-0 rounded-2xl overflow-hidden border border-cyan-500/30">
            <div className="bg-cyan-900/20 p-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center animate-pulse-slow">
                  <BrainCircuit size={18} className="text-cyan-400" />
                </div>
                <h3 className="text-white font-bold">AI School Intelligence</h3>
              </div>
              <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/20">Live Analysis</span>
            </div>
            
            <div className="p-6 grid md:grid-cols-2 gap-8">
               <div className="space-y-4">
                 <h4 className="text-sm font-bold text-slate-400 uppercase">At-Risk Students Prediction</h4>
                 <div className="flex items-center gap-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                   <AlertCircle size={24} className="text-red-400" />
                   <div>
                     <div className="text-white font-bold">24 Students Identified</div>
                     <div className="text-xs text-red-300">Projected to fail math based on current trajectory.</div>
                   </div>
                   <button className="ml-auto px-3 py-1.5 bg-red-500/20 text-red-400 text-xs font-bold rounded hover:bg-red-500/30">View List</button>
                 </div>
                 <div className="h-32 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={attendanceData}>
                        <Tooltip contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                        <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                 </div>
               </div>

               <div className="space-y-4">
                 <h4 className="text-sm font-bold text-slate-400 uppercase">Revenue Projection (Q3)</h4>
                 <div className="flex items-center gap-4 p-4 rounded-xl bg-gold-500/10 border border-gold-500/20">
                   <DollarSign size={24} className="text-gold-400" />
                   <div>
                     <div className="text-white font-bold">On Track (+5%)</div>
                     <div className="text-xs text-gold-300">Projected revenue: $128,000</div>
                   </div>
                   <button className="ml-auto px-3 py-1.5 bg-gold-500/20 text-gold-400 text-xs font-bold rounded hover:bg-gold-500/30">Details</button>
                 </div>
                 <div className="h-32 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={revenueData}>
                        <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                        <Bar dataKey="val" fill="#F2C94C" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                 </div>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Render Sub Modules based on Tab */}
      {activeTab === 'attendance' && <AttendanceModule />}
      {activeTab === 'academics' && <AcademicsModule />}
      {activeTab === 'finance' && <FinanceModule />}
      {activeTab === 'community' && <CommunityModule />}

    </div>
  );
};