import React, { useState } from 'react';
import { TrendingUp, School, Users, User, AlertTriangle, Map, BrainCircuit, Activity, ChevronDown, Search, ArrowRight, ShieldCheck, FileText, BarChart2, Layers, DollarSign, Megaphone, CheckCircle2, XCircle, AlertCircle, Building, Cpu, Globe } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

// --- Mock Data Sets ---

const performanceData = [
  { name: 'Jan', score: 65, attendance: 88 },
  { name: 'Feb', score: 68, attendance: 90 },
  { name: 'Mar', score: 72, attendance: 85 },
  { name: 'Apr', score: 70, attendance: 92 },
  { name: 'May', score: 75, attendance: 94 },
  { name: 'Jun', score: 82, attendance: 96 },
];

const complianceData = [
  { name: 'Accredited', value: 850, color: '#10b981' },
  { name: 'Pending', value: 300, color: '#facc15' },
  { name: 'Non-Compliant', value: 120, color: '#ef4444' },
];

const resourceGapData = [
  { lga: 'North-West', deficit: 85, type: 'Teachers' },
  { lga: 'South-East', deficit: 60, type: 'Labs' },
  { lga: 'Central', deficit: 40, type: 'Desks' },
  { lga: 'Costal', deficit: 25, type: 'Power' },
];

const subjectWeaknessData = [
  { subject: 'Mathematics', failRate: 45, region: 'North' },
  { subject: 'English', failRate: 30, region: 'East' },
  { subject: 'Physics', failRate: 55, region: 'Central' },
  { subject: 'Civics', failRate: 15, region: 'South' },
];

type GovTab = 'command' | 'compliance' | 'intelligence' | 'resources' | 'comm';
type MapLayer = 'attendance' | 'performance' | 'infrastructure' | 'fees';

export const GovView = () => {
  const [activeTab, setActiveTab] = useState<GovTab>('command');
  const [mapLayer, setMapLayer] = useState<MapLayer>('attendance');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [showAutopilot, setShowAutopilot] = useState(true);

  // --- Sub-Modules ---

  const CommandCenter = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* 1. Statewide KPI Tileboard (Expanded) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Daily Attendance", val: "94.2%", trend: "+2.4%", color: "text-emerald-400", border: "border-emerald-500/30", bg: "bg-emerald-500/5", icon: Users },
          { label: "Teacher Availability", val: "88.5%", trend: "-1.1%", color: "text-yellow-400", border: "border-yellow-500/30", bg: "bg-yellow-500/5", icon: User },
          { label: "Exam Performance", val: "78.1%", trend: "WAEC Projected", color: "text-cyan-400", border: "border-cyan-500/30", bg: "bg-cyan-500/5", icon: TrendingUp },
          { label: "Digital Adoption", val: "65%", trend: "+12% MoM", color: "text-purple-400", border: "border-purple-500/30", bg: "bg-purple-500/5", icon: Cpu },
          { label: "At-Risk Students", val: "12,403", trend: "Requires Intervention", color: "text-red-400", border: "border-red-500/30", bg: "bg-red-500/5", icon: AlertTriangle },
          { label: "Fee Compliance", val: "$4.2M", trend: "92% Collected", color: "text-gold-400", border: "border-gold-500/30", bg: "bg-gold-500/5", icon: DollarSign },
          { label: "Uni Enrollment", val: "45k", trend: "+5% vs LY", color: "text-blue-400", border: "border-blue-500/30", bg: "bg-blue-500/5", icon: Building },
          { label: "Achievement Gap", val: "12pts", trend: "Rural vs Urban", color: "text-orange-400", border: "border-orange-500/30", bg: "bg-orange-500/5", icon: BarChart2 },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-xl border ${stat.border} ${stat.bg} backdrop-blur-sm relative overflow-hidden group hover:scale-[1.02] transition-transform`}>
             <div className="absolute top-0 right-0 p-2 opacity-50">
               <stat.icon size={16} className={stat.color} />
             </div>
             <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1 truncate">{stat.label}</div>
             <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.val}</div>
             <div className="text-[10px] text-slate-500 font-mono">{stat.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 h-[500px]">
        
        {/* 2. Live Heatmap War Room */}
        <div className="lg:col-span-2 glass-panel p-0 rounded-2xl relative overflow-hidden border border-emerald-500/20 flex flex-col">
          <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 z-10 bg-navy-900/80">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400"><Map size={18} /></div>
               <div>
                 <h3 className="font-bold text-white text-sm">State Education Grid</h3>
                 <p className="text-[10px] text-emerald-400">Live Data Stream • 14,203 Nodes</p>
               </div>
            </div>
            
            <div className="flex bg-navy-950 p-1 rounded-lg border border-white/10">
               {(['attendance', 'performance', 'infrastructure', 'fees'] as MapLayer[]).map(layer => (
                 <button 
                   key={layer}
                   onClick={() => setMapLayer(layer)}
                   className={`px-3 py-1 text-[10px] uppercase font-bold rounded-md transition-colors ${mapLayer === layer ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
                 >
                   {layer}
                 </button>
               ))}
            </div>
          </div>
          
          <div className="flex-1 relative p-6 bg-[#050A13]">
             {/* Map Grid Visualization */}
             <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
             
             <div className="w-full h-full grid grid-cols-12 grid-rows-8 gap-1.5">
               {Array.from({ length: 96 }).map((_, i) => {
                 const status = Math.random();
                 // Logic based on mapLayer
                 let colorClass = 'bg-navy-800';
                 if (mapLayer === 'attendance') {
                    colorClass = status > 0.8 ? 'bg-emerald-500/60' : status > 0.5 ? 'bg-emerald-900/60' : 'bg-red-900/60 animate-pulse';
                 } else if (mapLayer === 'performance') {
                    colorClass = status > 0.7 ? 'bg-cyan-500/60' : status > 0.4 ? 'bg-blue-900/60' : 'bg-orange-900/60';
                 } else if (mapLayer === 'infrastructure') {
                    colorClass = status > 0.6 ? 'bg-purple-500/60' : 'bg-gray-800/80 border border-red-500/30';
                 } else { // fees
                    colorClass = status > 0.8 ? 'bg-gold-500/60' : 'bg-navy-800 border border-gold-500/20';
                 }

                 return (
                   <div 
                     key={i}
                     onMouseEnter={() => setSelectedRegion(`Zone-${i}`)}
                     onMouseLeave={() => setSelectedRegion(null)}
                     className={`rounded-sm transition-all duration-300 cursor-pointer relative group ${colorClass} hover:z-10 hover:scale-150 hover:shadow-[0_0_15px_rgba(0,0,0,0.8)] border border-white/5`}
                   >
                     {selectedRegion === `Zone-${i}` && (
                       <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-black/90 border border-white/20 p-2 rounded z-20 text-[10px] pointer-events-none">
                         <div className="text-white font-bold">LGA Sector {i+1}</div>
                         <div className="text-emerald-400 capitalize">{mapLayer}: {Math.floor(status * 100)}%</div>
                         {status < 0.3 && <div className="text-red-400 font-bold mt-1">⚠ Critical Alert</div>}
                       </div>
                     )}
                   </div>
                 );
               })}
             </div>
             
             {/* "Silent Shell" Indicator (Phase 9) */}
             <div className="absolute bottom-4 left-4 bg-navy-900/90 border border-white/10 p-3 rounded-lg flex items-center gap-3 backdrop-blur-md">
                <div className="w-3 h-3 rounded-full bg-gray-600 animate-pulse" />
                <div>
                  <div className="text-xs font-bold text-slate-300">1,204 Silent Shells</div>
                  <div className="text-[10px] text-slate-500">Non-digital schools monitored via proxy data</div>
                </div>
             </div>
          </div>
        </div>

        {/* 3. AI Autopilot (Phase 10) */}
        <div className="glass-panel p-0 rounded-2xl border border-emerald-500/30 flex flex-col relative overflow-hidden bg-gradient-to-b from-emerald-900/10 to-navy-950">
           <div className="p-4 border-b border-white/5 flex items-center justify-between">
             <div className="flex items-center gap-2">
               <BrainCircuit size={18} className="text-emerald-400" />
               <h3 className="font-bold text-white text-sm">AI Autopilot</h3>
             </div>
             <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">ACTIVE</span>
           </div>

           <div className="flex-1 p-4 space-y-4 overflow-y-auto">
              <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">This Week's Priorities</div>
              {[
                { task: "Approve budget for North District Labs", priority: "High", color: "text-red-400" },
                { task: "Review 15 flagged schools for 'Ghost Teachers'", priority: "High", color: "text-red-400" },
                { task: "Send exam schedule broadcast to JSS3 parents", priority: "Med", color: "text-yellow-400" },
                { task: "Analyze drop in Mathematics scores in West Region", priority: "Med", color: "text-yellow-400" },
              ].map((item, i) => (
                <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/5 hover:border-emerald-500/30 transition-colors cursor-pointer group">
                   <div className="flex justify-between items-start mb-1">
                     <span className={`text-[10px] font-bold border px-1.5 rounded ${item.priority === 'High' ? 'border-red-500/50 bg-red-500/10 text-red-400' : 'border-yellow-500/50 bg-yellow-500/10 text-yellow-400'}`}>{item.priority}</span>
                     <ArrowRight size={12} className="text-slate-500 group-hover:text-emerald-400" />
                   </div>
                   <p className="text-xs text-slate-200 leading-snug">{item.task}</p>
                </div>
              ))}
           </div>
           
           <div className="p-4 border-t border-white/5">
             <button className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors shadow-lg shadow-emerald-500/20">
               Execute All Auto-Tasks
             </button>
           </div>
        </div>

      </div>
    </div>
  );

  const ComplianceMonitor = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
       <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
             <div>
               <h3 className="text-slate-400 text-xs font-bold uppercase">Accreditation Status</h3>
               <div className="text-2xl font-bold text-white mt-1">1,270 / 1,400</div>
               <div className="text-xs text-emerald-400">Schools Fully Accredited</div>
             </div>
             <div className="h-16 w-16">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie data={complianceData} innerRadius={20} outerRadius={30} paddingAngle={2} dataKey="value">
                     {complianceData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.color} />
                     ))}
                   </Pie>
                 </PieChart>
               </ResponsiveContainer>
             </div>
          </div>
          <div className="glass-panel p-6 rounded-xl border-l-4 border-red-500">
             <h3 className="text-slate-400 text-xs font-bold uppercase">AI Fraud Detection</h3>
             <div className="text-2xl font-bold text-white mt-1">12 Alerts</div>
             <div className="text-xs text-red-400">Ghost Teachers & Enrollment Inflation</div>
          </div>
          <div className="glass-panel p-6 rounded-xl border-l-4 border-yellow-500">
             <h3 className="text-slate-400 text-xs font-bold uppercase">Infrastructure Audit</h3>
             <div className="text-2xl font-bold text-white mt-1">45 Schools</div>
             <div className="text-xs text-yellow-400">Flagged for Safety Inspection</div>
          </div>
       </div>

       <div className="glass-panel p-6 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-white text-lg">Compliance Oversight List</h3>
            <div className="flex gap-2">
              <input placeholder="Search School..." className="bg-navy-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white outline-none" />
              <button className="text-xs bg-white/10 text-white px-3 py-1.5 rounded-lg">Filter: All</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-navy-900 text-xs uppercase font-bold text-slate-500">
                <tr>
                  <th className="p-3">School Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Accreditation</th>
                  <th className="p-3">Teacher Valid %</th>
                  <th className="p-3">Infra Score</th>
                  <th className="p-3">AI Flags</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: "Queens College, Lagos", type: "Public", acc: "Valid", teach: "98%", infra: "A", flag: "None" },
                  { name: "Mainland Model College", type: "Private", acc: "Expired", teach: "65%", infra: "C", flag: "Ghost Teachers" },
                  { name: "Epe Community High", type: "Public", acc: "Valid", teach: "82%", infra: "D", flag: "Overcrowding" },
                  { name: "Victoria Island Secondary", type: "Private", acc: "Valid", teach: "95%", infra: "A", flag: "None" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/[0.02]">
                    <td className="p-3 font-bold text-white">{row.name}</td>
                    <td className="p-3">{row.type}</td>
                    <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${row.acc === 'Valid' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{row.acc}</span></td>
                    <td className="p-3">{row.teach}</td>
                    <td className="p-3">{row.infra}</td>
                    <td className="p-3">
                      {row.flag !== 'None' ? (
                        <div className="flex items-center gap-1 text-red-400 text-xs font-bold"><AlertCircle size={12} /> {row.flag}</div>
                      ) : (
                        <div className="flex items-center gap-1 text-green-400 text-xs"><CheckCircle2 size={12} /> Clear</div>
                      )}
                    </td>
                    <td className="p-3">
                      <button className="text-xs text-white bg-navy-800 border border-white/10 px-2 py-1 rounded hover:bg-white/10">Audit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
       </div>
    </div>
  );

  const IntelligenceModule = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
       <div className="grid lg:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-xl">
             <h3 className="font-bold text-white mb-4 flex items-center gap-2">
               <Activity size={18} className="text-red-400" /> At-Risk Analysis (Statewide)
             </h3>
             <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={performanceData}>
                   <defs>
                     <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                   <Tooltip contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                   <Legend />
                   <Area type="monotone" dataKey="score" name="Avg Performance" stroke="#10b981" strokeWidth={2} fillOpacity={0} fill="url(#colorRisk)" />
                   <Area type="monotone" dataKey="attendance" name="Attendance %" stroke="#3b82f6" strokeWidth={2} fillOpacity={0} fill="url(#colorRisk)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
             <p className="text-xs text-slate-400 mt-2">Correlation detected: Low attendance in March led to a drop in performance scores in April.</p>
          </div>

          <div className="glass-panel p-6 rounded-xl">
             <h3 className="font-bold text-white mb-4 flex items-center gap-2">
               <BrainCircuit size={18} className="text-yellow-400" /> Weak Subject Tracker
             </h3>
             <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={subjectWeaknessData} layout="vertical">
                   <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.05)" />
                   <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                   <XAxis type="category" dataKey="subject" width={100} axisLine={false} tickLine={false} tick={{fill: '#fff', fontSize: 12}} />
                   <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                   <Bar dataKey="failRate" name="Failure Rate %" fill="#facc15" radius={[0, 4, 4, 0]} barSize={20} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
             <p className="text-xs text-slate-400 mt-2">Critical Action: Physics failure rate (55%) in Central Region requires deployment of STEM specialists.</p>
          </div>
       </div>

       <div className="glass-panel p-6 rounded-xl border border-emerald-500/20">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-white text-lg">LGA Exam Readiness Score</h3>
             <button className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg shadow-glow">Deploy Intervention</button>
          </div>
          <div className="space-y-4">
             {[
               { lga: "Lagos Mainland", score: 92, status: "Ready" },
               { lga: "Ikeja", score: 88, status: "Ready" },
               { lga: "Badagry", score: 65, status: "Needs Support" },
               { lga: "Ikorodu", score: 58, status: "Critical" },
             ].map((item, i) => (
               <div key={i} className="flex items-center gap-4">
                 <div className="w-32 text-sm text-slate-300 font-medium">{item.lga}</div>
                 <div className="flex-1 h-3 bg-navy-900 rounded-full overflow-hidden">
                   <div 
                     className={`h-full rounded-full ${item.score > 80 ? 'bg-emerald-500' : item.score > 60 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                     style={{ width: `${item.score}%` }} 
                   />
                 </div>
                 <div className="w-24 text-right text-sm font-bold text-white">{item.score}%</div>
                 <div className={`w-24 text-xs font-bold text-center px-2 py-1 rounded ${item.score > 80 ? 'bg-emerald-500/10 text-emerald-400' : item.score > 60 ? 'bg-yellow-500/10 text-yellow-400' : 'bg-red-500/10 text-red-400'}`}>
                   {item.status}
                 </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );

  const ResourceModule = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
       <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-xl">
             <h3 className="font-bold text-white mb-4">Infrastructure Deficit Map</h3>
             <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={resourceGapData}>
                   <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
                   <XAxis dataKey="lga" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                   <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0F1623', borderColor: 'rgba(255,255,255,0.1)' }} />
                   <Bar dataKey="deficit" name="Shortage Count" fill="#ef4444" radius={[4, 4, 0, 0]} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>
          <div className="glass-panel p-6 rounded-xl flex flex-col">
             <h3 className="font-bold text-white mb-4">Intervention Recommendations</h3>
             <div className="flex-1 space-y-3">
               {[
                 { title: "Hire 85 Teachers for North-West", cost: "$1.2M", impact: "High" },
                 { title: "Renovate 12 Labs in South-East", cost: "$450k", impact: "Med" },
                 { title: "Supply 500 Tablets to Coastal Zone", cost: "$150k", impact: "High" },
               ].map((rec, i) => (
                 <div key={i} className="p-4 bg-navy-900 border border-white/5 rounded-xl flex justify-between items-center">
                    <div>
                      <div className="text-white font-bold text-sm">{rec.title}</div>
                      <div className="text-xs text-slate-500">Est. Cost: <span className="text-gold-400">{rec.cost}</span></div>
                    </div>
                    <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded border border-emerald-500/20">{rec.impact} Impact</span>
                 </div>
               ))}
             </div>
             <button className="w-full mt-4 py-3 bg-white text-navy-900 font-bold rounded-lg hover:bg-slate-200 transition-colors">
               Approve Budget Allocations
             </button>
          </div>
       </div>
    </div>
  );

  const CommunicationModule = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
       <div className="glass-panel p-8 rounded-xl max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
             <div className="p-3 bg-emerald-500/10 rounded-full border border-emerald-500/30 text-emerald-400">
                <Megaphone size={24} />
             </div>
             <div>
               <h3 className="text-xl font-bold text-white">Statewide Broadcast Pipeline</h3>
               <p className="text-sm text-slate-400">Send official notices to schools, teachers, or parents.</p>
             </div>
          </div>
          
          <div className="space-y-4">
             <div className="grid md:grid-cols-2 gap-4">
               <div>
                 <label className="text-xs text-slate-500 uppercase font-bold">Recipient Group</label>
                 <select className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 outline-none focus:border-emerald-400">
                   <option>All Public Schools</option>
                   <option>Private Schools Only</option>
                   <option>All Teachers (Statewide)</option>
                   <option>LGA Supervisors</option>
                 </select>
               </div>
               <div>
                 <label className="text-xs text-slate-500 uppercase font-bold">Priority Level</label>
                 <select className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 outline-none focus:border-emerald-400">
                   <option>Standard Notice</option>
                   <option>Urgent / Compliance Mandatory</option>
                   <option>Emergency Alert</option>
                 </select>
               </div>
             </div>
             <div>
               <label className="text-xs text-slate-500 uppercase font-bold">Subject</label>
               <input className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 outline-none focus:border-emerald-400" placeholder="e.g. New Curriculum Standards for 2025" />
             </div>
             <div>
               <label className="text-xs text-slate-500 uppercase font-bold">Message Body</label>
               <textarea className="w-full bg-navy-900 border border-white/10 rounded-lg p-3 text-white mt-1 outline-none h-32 resize-none focus:border-emerald-400" placeholder="Type your directive here..." />
             </div>
             
             <div className="pt-4 flex justify-end gap-4">
               <button className="px-6 py-3 text-slate-400 hover:text-white transition-colors">Save Draft</button>
               <button className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-500/20 flex items-center gap-2">
                 <Megaphone size={18} /> Broadcast Now
               </button>
             </div>
          </div>
       </div>
    </div>
  );

  // --- Main Structure ---

  return (
    <div className="h-full flex flex-col p-1 space-y-6 overflow-y-auto relative">
      
      {/* Top Header / Command Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-navy-900/80 backdrop-blur-md p-4 rounded-xl border border-emerald-500/20 sticky top-0 z-30">
         <div className="flex items-center gap-3">
           <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-pulse-slow">
             <ShieldCheck size={24} />
           </div>
           <div>
             <h2 className="text-white font-bold text-lg leading-tight">State Education Command</h2>
             <div className="flex items-center gap-2">
               <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                 <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                 <span className="text-[10px] text-emerald-400 font-mono font-bold tracking-wider">ONLINE</span>
               </div>
               <span className="text-xs text-slate-500">Role: Commissioner</span>
             </div>
           </div>
         </div>
         
         {/* Navigation Tabs */}
         <div className="flex bg-navy-950 p-1 rounded-lg border border-white/10 overflow-x-auto w-full md:w-auto">
            {[
              { id: 'command', label: 'Command Center', icon: Activity },
              { id: 'compliance', label: 'Compliance', icon: CheckCircle2 },
              { id: 'intelligence', label: 'AI Brain', icon: BrainCircuit },
              { id: 'resources', label: 'Resources', icon: Layers },
              { id: 'comm', label: 'Comms', icon: Megaphone },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as GovTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon size={14} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
         </div>

         {/* Search & Actions */}
         <div className="hidden md:flex gap-4">
            <div className="w-48 relative">
              <Search className="absolute left-3 top-2.5 text-slate-500" size={14} />
              <input 
                placeholder="Search LGA / School..." 
                className="w-full bg-navy-950 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-white focus:border-emerald-400 outline-none"
              />
            </div>
            <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-white" title="Generate Report">
              <FileText size={18} />
            </button>
         </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'command' && <CommandCenter />}
      {activeTab === 'compliance' && <ComplianceMonitor />}
      {activeTab === 'intelligence' && <IntelligenceModule />}
      {activeTab === 'resources' && <ResourceModule />}
      {activeTab === 'comm' && <CommunicationModule />}

    </div>
  );
};

// Helper Icon for user icon in loop
const UserIcon = ({ size, className }: { size: number, className: string }) => (
  <Users size={size} className={className} />
);