import React, { useState, useEffect } from 'react';
import { StudentView } from './StudentView';
import { StudyFeedView } from './StudyFeedView';
import { CommunityView } from './CommunityView';
import { AdminView } from './AdminView';
import { UniversityView } from './UniversityView';
import { UniversityAdminView } from './UniversityAdminView';
import { GovView } from './GovView';
import { TeacherView } from './TeacherView';
import { LayoutDashboard, GraduationCap, School, Landmark, ArrowLeft, Menu, MessageSquare, Building2, User, BookOpen, PenTool, Users, Settings, PieChart, Network, Server, FileCheck, Map } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { UserType } from '../../App';

type ViewState = 'student-dash' | 'student-feed' | 'student-community' | 'teacher-dash' | 'school-admin' | 'uni-admin' | 'gov';

interface PlatformShellProps {
  onExit: () => void;
  userType?: UserType;
}

export const PlatformShell = ({ onExit, userType = 'student' }: PlatformShellProps) => {
  const [activeView, setActiveView] = useState<ViewState>(
    userType === 'teacher' ? 'teacher-dash' : 
    userType === 'admin' ? 'school-admin' : 
    userType === 'university' ? 'uni-admin' :
    userType === 'gov' ? 'gov' :
    'student-dash'
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Reset view when userType changes
  useEffect(() => {
    setActiveView(
      userType === 'teacher' ? 'teacher-dash' : 
      userType === 'admin' ? 'school-admin' : 
      userType === 'university' ? 'uni-admin' :
      userType === 'gov' ? 'gov' :
      'student-dash'
    );
  }, [userType]);

  const NavItem = ({ view, label, icon: Icon }: { view: ViewState, label: string, icon: any }) => (
    <button 
      onClick={() => setActiveView(view)}
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-sm font-medium ${
        activeView === view 
          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
          : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={18} />
      {isSidebarOpen && <span>{label}</span>}
    </button>
  );

  return (
    <div className="fixed inset-0 bg-[#050A13] z-50 flex overflow-hidden">
      
      {/* Sidebar */}
      <div className={`
        ${isSidebarOpen ? 'w-64' : 'w-20'} 
        bg-navy-900 border-r border-white/5 transition-all duration-300 flex flex-col
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <Logo className="w-8 h-8" />
          </div>
          {isSidebarOpen && (
            <span className="font-bold text-white font-display tracking-tight">LearnStack<span className="text-cyan-400">.</span></span>
          )}
        </div>

        <div className="flex-1 px-3 space-y-6 overflow-y-auto custom-scrollbar">
          
          {userType === 'student' && (
            <div>
              <div className={`px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${!isSidebarOpen && 'hidden'}`}>
                Student Portal
              </div>
              <div className="space-y-1">
                <NavItem view="student-dash" label="Dashboard" icon={LayoutDashboard} />
                <NavItem view="student-feed" label="StudyFeed" icon={MessageSquare} />
                <NavItem view="student-community" label="Community" icon={Users} />
              </div>
            </div>
          )}

          {userType === 'teacher' && (
            <div>
              <div className={`px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${!isSidebarOpen && 'hidden'}`}>
                Teacher Portal
              </div>
              <div className="space-y-1">
                <NavItem view="teacher-dash" label="Classroom" icon={PenTool} />
                <NavItem view="student-feed" label="Assignments" icon={BookOpen} />
              </div>
            </div>
          )}

          {userType === 'admin' && (
             <div>
              <div className={`px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${!isSidebarOpen && 'hidden'}`}>
                Admin Console
              </div>
              <div className="space-y-1">
                <NavItem view="school-admin" label="Dashboard" icon={LayoutDashboard} />
                <NavItem view="uni-admin" label="Staff" icon={Users} />
                <NavItem view="gov" label="Settings" icon={Settings} />
              </div>
            </div>
          )}

          {userType === 'university' && (
             <div>
              <div className={`px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${!isSidebarOpen && 'hidden'}`}>
                CampusOS
              </div>
              <div className="space-y-1">
                <NavItem view="uni-admin" label="Overview" icon={Network} />
                <NavItem view="school-admin" label="Faculties" icon={Building2} />
                <NavItem view="gov" label="SIS Database" icon={Server} />
                <NavItem view="student-feed" label="Exams" icon={FileCheck} />
              </div>
            </div>
          )}

          {userType === 'gov' && (
             <div>
              <div className={`px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${!isSidebarOpen && 'hidden'}`}>
                State Command
              </div>
              <div className="space-y-1">
                <NavItem view="gov" label="War Room" icon={Map} />
                <NavItem view="school-admin" label="Schools" icon={School} />
                <NavItem view="uni-admin" label="Tertiary" icon={Building2} />
                <NavItem view="student-feed" label="Curriculum" icon={BookOpen} />
              </div>
            </div>
          )}

          {userType === 'student' && ( /* Additional links for non-admin/teacher just for demo structure */
            <div>
              <div className={`px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${!isSidebarOpen && 'hidden'}`}>
                Explore
              </div>
              <div className="space-y-1">
                <NavItem view="school-admin" label="School Page" icon={School} />
                <NavItem view="uni-admin" label="University" icon={Building2} />
                <NavItem view="gov" label="Government" icon={Landmark} />
              </div>
            </div>
          )}

        </div>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={onExit}
            className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            {isSidebarOpen && <span>Back to Home</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-navy-800 via-navy-950 to-navy-950">
        
        {/* Header */}
        <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-navy-900/50 backdrop-blur-sm">
           <div className="flex items-center gap-4">
             <button className="lg:hidden text-white" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
               <Menu size={20} />
             </button>
             <h2 className="text-lg font-bold text-white capitalize">
               {activeView === 'student-dash' && "Student Dashboard"}
               {activeView === 'teacher-dash' && "Teacher Dashboard"}
               {activeView === 'student-feed' && "My StudyFeed"}
               {activeView === 'student-community' && "Community Hub"}
               {activeView === 'school-admin' && "School Admin Console"}
               {/* Updated Logic: Show Admin Title for University OR Gov users */}
               {activeView === 'uni-admin' && ((userType === 'university' || userType === 'gov') ? "CampusOS Command Center" : "University Portal")}
               {activeView === 'gov' && "Government Command Centre"}
             </h2>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="text-xs text-slate-400 hidden sm:block">
                 {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                 <div className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold text-[10px] ${
                    userType === 'teacher' ? 'bg-purple-400/20 border-purple-400/50 text-purple-400' : 
                    userType === 'admin' ? 'bg-gold-400/20 border-gold-400/50 text-gold-400' :
                    userType === 'university' ? 'bg-indigo-400/20 border-indigo-400/50 text-indigo-400' :
                    userType === 'gov' ? 'bg-emerald-400/20 border-emerald-400/50 text-emerald-400' :
                    'bg-cyan-400/20 border-cyan-400/50 text-cyan-400'
                 }`}>
                   <User size={12} />
                 </div>
                 <span className="text-xs text-slate-300 font-medium">
                   {userType === 'student' ? 'Alex Doe' : 
                    userType === 'teacher' ? 'Prof. David' : 
                    userType === 'university' ? 'Registrar Office' :
                    userType === 'gov' ? 'Hon. Commissioner' :
                    'Admin User'}
                 </span>
              </div>
           </div>
        </div>

        {/* View Content */}
        <div className="flex-1 overflow-hidden p-6 relative">
          {/* Background Mesh */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px]" />
             <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[80px]" />
          </div>

          <div className="relative z-10 h-full animate-in fade-in zoom-in-95 duration-300">
            {activeView === 'student-dash' && <StudentView />}
            {activeView === 'teacher-dash' && <TeacherView />}
            {activeView === 'student-feed' && <StudyFeedView />}
            {activeView === 'student-community' && <CommunityView />}
            {activeView === 'school-admin' && <AdminView />}
            
            {/* Logic Fix: Gov users should see UniversityAdminView to monitor stats, not UniversityView (Course Reg) */}
            {activeView === 'uni-admin' && ((userType === 'university' || userType === 'gov') ? <UniversityAdminView /> : <UniversityView />)}
            
            {activeView === 'gov' && <GovView />}
          </div>
        </div>

      </div>

    </div>
  );
};