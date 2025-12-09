import React, { useState } from 'react';
import { MessageSquare, Users, Heart, Share2, Award, Calendar, Search, Filter, Hash, MoreHorizontal, CheckCircle2, ThumbsUp, Send } from 'lucide-react';

type Tab = 'department' | 'campus' | 'interests';

export const CommunityView = () => {
  const [activeTab, setActiveTab] = useState<Tab>('department');

  const posts = [
    {
      id: 1,
      author: "Sarah J.",
      role: "Student • 300L",
      avatarColor: "bg-purple-500",
      time: "2 hrs ago",
      content: "Does anyone have the simplified notes for CSC 304 (Automata Theory)? The lecturer's slides are a bit abstract. I'm struggling with the NFA to DFA conversion part.",
      tags: ["#ComputerScience", "#CSC304", "#Notes"],
      likes: 24,
      comments: 12,
      type: 'department'
    },
    {
      id: 2,
      author: "GDSC Unilag",
      role: "Tech Club",
      avatarColor: "bg-green-500",
      time: "5 hrs ago",
      content: "🚀 Hackathon Alert! Join us this weekend for the 'Solution Challenge'. Teams of 4. Prizes include internship slots at major tech firms!",
      tags: ["#Hackathon", "#Tech", "#Opportunities"],
      likes: 156,
      comments: 45,
      type: 'campus'
    },
    {
      id: 3,
      author: "Dr. Ahmed",
      role: "Lecturer",
      avatarColor: "bg-cyan-500",
      time: "1 hr ago",
      content: "I've uploaded the practice questions for the upcoming mid-semester test. Check the resources tab. Good luck studying!",
      tags: ["#Announcement", "#ExamPrep"],
      likes: 89,
      comments: 5,
      type: 'department'
    },
    {
      id: 4,
      author: "Debate Club",
      role: "Interest Group",
      avatarColor: "bg-orange-500",
      time: "30 mins ago",
      content: "Topic for Friday: 'AI in Education - Tool or Threat?'. Meet us at the Senate Building at 4 PM.",
      tags: ["#Debate", "#AI", "#Events"],
      likes: 42,
      comments: 8,
      type: 'interests'
    }
  ];

  const filteredPosts = activeTab === 'interests' 
    ? posts.filter(p => p.type === 'interests' || p.type === 'campus')
    : posts.filter(p => p.type === activeTab);

  return (
    <div className="h-full flex flex-col p-1 space-y-6 overflow-y-auto">
      
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="text-cyan-400" size={24} /> Community Hub
          </h2>
          <p className="text-slate-400 text-xs">Connect, collaborate, and grow together.</p>
        </div>

        <div className="flex bg-navy-900 p-1 rounded-lg border border-white/10">
           {(['department', 'campus', 'interests'] as Tab[]).map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-4 py-2 rounded-md text-sm font-medium transition-all capitalize ${
                 activeTab === tab 
                   ? 'bg-cyan-500/20 text-cyan-400 shadow-sm' 
                   : 'text-slate-400 hover:text-white hover:bg-white/5'
               }`}
             >
               {tab}
             </button>
           ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Main Feed */}
        <div className="lg:col-span-8 space-y-6">
           
           {/* Create Post */}
           <div className="glass-panel p-4 rounded-xl flex gap-4 items-start">
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 flex-shrink-0" />
             <div className="flex-1 space-y-3">
               <textarea 
                 className="w-full bg-navy-900/50 border border-white/10 rounded-lg p-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 resize-none h-20"
                 placeholder={`Share something with your ${activeTab}...`}
               />
               <div className="flex justify-between items-center">
                 <div className="flex gap-2">
                   <button className="text-slate-400 hover:text-cyan-400 p-1 rounded hover:bg-white/5"><Hash size={18} /></button>
                   <button className="text-slate-400 hover:text-cyan-400 p-1 rounded hover:bg-white/5"><Share2 size={18} /></button>
                 </div>
                 <button className="px-4 py-1.5 bg-cyan-500 text-navy-900 font-bold text-xs rounded-lg hover:bg-cyan-400 flex items-center gap-2">
                   Post <Send size={12} />
                 </button>
               </div>
             </div>
           </div>

           {/* Feed Items */}
           <div className="space-y-4">
             {filteredPosts.length > 0 ? filteredPosts.map((post) => (
               <div key={post.id} className="glass-panel p-6 rounded-xl hover:bg-white/[0.02] transition-colors group">
                 <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                     <div className={`w-10 h-10 rounded-full ${post.avatarColor} flex items-center justify-center font-bold text-white`}>
                       {post.author[0]}
                     </div>
                     <div>
                       <div className="flex items-center gap-2">
                         <h3 className="font-bold text-white text-sm">{post.author}</h3>
                         {post.role === "Lecturer" && <CheckCircle2 size={12} className="text-cyan-400" />}
                       </div>
                       <p className="text-xs text-slate-500">{post.role} • {post.time}</p>
                     </div>
                   </div>
                   <button className="text-slate-500 hover:text-white"><MoreHorizontal size={16} /></button>
                 </div>
                 
                 <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                   {post.content}
                 </p>

                 <div className="flex gap-2 mb-4">
                   {post.tags.map((tag, i) => (
                     <span key={i} className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-full">{tag}</span>
                   ))}
                 </div>

                 <div className="flex items-center gap-6 border-t border-white/5 pt-4">
                   <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-pink-500 transition-colors group/btn">
                     <Heart size={16} className="group-hover/btn:fill-current" /> {post.likes}
                   </button>
                   <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors">
                     <MessageSquare size={16} /> {post.comments} Comments
                   </button>
                   <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors ml-auto">
                     <Share2 size={16} /> Share
                   </button>
                 </div>
               </div>
             )) : (
                <div className="text-center py-10 opacity-50">
                  <p className="text-slate-400">No posts in this channel yet.</p>
                </div>
             )}
           </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
           
           {/* Top Contributors */}
           <div className="glass-panel p-5 rounded-xl">
             <h3 className="font-bold text-white text-sm mb-4 flex items-center gap-2">
               <Award className="text-gold-400" size={16} /> Top Contributors
             </h3>
             <div className="space-y-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white">{i}</div>
                   <div className="flex-1">
                     <div className="text-sm font-bold text-white">Alex Doe</div>
                     <div className="text-[10px] text-slate-400">1,240 Reputation Pts</div>
                   </div>
                   <div className="text-gold-400 text-xs">🥇</div>
                 </div>
               ))}
             </div>
           </div>

           {/* Upcoming Events */}
           <div className="glass-panel p-5 rounded-xl">
             <h3 className="font-bold text-white text-sm mb-4 flex items-center gap-2">
               <Calendar className="text-purple-400" size={16} /> Upcoming Events
             </h3>
             <div className="space-y-3">
               <div className="p-3 rounded-lg bg-navy-800 border border-white/5 hover:border-purple-500/30 transition-colors cursor-pointer">
                 <div className="text-xs text-purple-400 font-bold mb-1">TOMORROW • 2:00 PM</div>
                 <div className="text-sm text-white font-bold">Career Fair 2024</div>
                 <div className="text-xs text-slate-500 mt-1">Main Auditorium</div>
               </div>
               <div className="p-3 rounded-lg bg-navy-800 border border-white/5 hover:border-purple-500/30 transition-colors cursor-pointer">
                 <div className="text-xs text-purple-400 font-bold mb-1">FRI • 4:00 PM</div>
                 <div className="text-sm text-white font-bold">Departmental Tutorial</div>
                 <div className="text-xs text-slate-500 mt-1">Room 304</div>
               </div>
             </div>
           </div>

           {/* Interest Groups */}
           <div className="glass-panel p-5 rounded-xl">
             <h3 className="font-bold text-white text-sm mb-4">Recommended Groups</h3>
             <div className="flex flex-wrap gap-2">
               {['Programming', 'Debate Club', 'Startup Lab', 'Research', 'Music', 'Chess'].map(g => (
                 <span key={g} className="text-xs px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-slate-300 cursor-pointer transition-colors">
                   {g}
                 </span>
               ))}
             </div>
           </div>

        </div>

      </div>
    </div>
  );
};