import React, { useState } from 'react';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { ValueProps } from './components/ValueProps';
import { ProblemSolution } from './components/ProblemSolution';
import { SolutionCarousel } from './components/SolutionCarousel';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { TeacherEntry } from './components/TeacherEntry';
import { AdminEntry } from './components/AdminEntry';
import { UniversityEntry } from './components/UniversityEntry';
import { GovEntry } from './components/GovEntry';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { PlatformShell } from './components/demo/PlatformShell';
import { Onboarding } from './components/pages/Onboarding';
import { AboutPage } from './components/pages/AboutPage';

export type AppView = 'landing' | 'demo' | 'onboarding' | 'about';
export type UserType = 'student' | 'teacher' | 'admin' | 'university' | 'gov';

function App() {
  const [view, setView] = useState<AppView>('landing');
  const [userType, setUserType] = useState<UserType>('student');

  const startOnboarding = (type: UserType) => {
    setUserType(type);
    setView('onboarding');
  };

  // Simple Router Switch
  switch (view) {
    case 'demo':
      return <PlatformShell userType={userType} onExit={() => setView('landing')} />;
    case 'onboarding':
      return <Onboarding userType={userType} onComplete={() => setView('demo')} onBack={() => setView('landing')} />;
    case 'about':
      return <AboutPage onBack={() => setView('landing')} />;
    default:
      // Landing Page
      return (
        <div className="bg-[#0A1321] min-h-screen text-slate-200 font-sans selection:bg-cyan-400/30 relative">
          {/* Global Holographic Overlay Mesh */}
          <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(60,225,247,0.03),transparent_25%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_30%,rgba(242,201,76,0.02),transparent_25%)]" />
          </div>

          <div className="relative z-10">
            <Navbar 
              onStartDemo={() => startOnboarding('student')} 
              onNavigate={(page) => setView(page)} 
            />
            <Hero onStart={() => startOnboarding('student')} />
            <SocialProof />
            <ValueProps />
            <ProblemSolution />
            <HowItWorks />
            <Testimonials />
            <TeacherEntry onStart={() => startOnboarding('teacher')} />
            <AdminEntry onStart={() => startOnboarding('admin')} />
            <UniversityEntry onStart={() => startOnboarding('university')} />
            <GovEntry onStart={() => startOnboarding('gov')} />
            <SolutionCarousel />
            <Features />
            <Pricing />
            <FinalCTA onStart={() => startOnboarding('student')} />
            <Footer />
          </div>
        </div>
      );
  }
}

export default App;