import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { AppView } from '../../App';

interface NavbarProps {
  onStartDemo: () => void;
  onNavigate: (view: AppView) => void;
}

export const Navbar = ({ onStartDemo, onNavigate }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    // If it's a dedicated page, navigate to it
    if (href === '#about') {
      onNavigate('about');
      return;
    }
    // Otherwise scroll
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-navy-900/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative">
             <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
             <Logo className="w-10 h-10 drop-shadow-[0_0_10px_rgba(60,225,247,0.3)]" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-white">
            Learn<span className="text-cyan-400">Stack.</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Solutions', 'Features', 'Pricing', 'About'].map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(`#${item.toLowerCase()}`)}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={onStartDemo}
            className="text-sm font-medium text-white hover:text-cyan-400 transition-colors"
          >
            Login
          </button>
          <button 
            onClick={onStartDemo}
            className="px-5 py-2.5 text-sm font-semibold bg-cyan-400/10 text-cyan-400 border border-cyan-400/50 rounded-lg hover:bg-cyan-400 hover:text-navy-900 transition-all shadow-[0_0_20px_rgba(60,225,247,0.15)] hover:shadow-[0_0_30px_rgba(60,225,247,0.4)]"
          >
            Get Started
          </button>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-navy-900/95 backdrop-blur-xl border-b border-white/10 p-6 md:hidden flex flex-col gap-4">
          {['Solutions', 'Features', 'Pricing', 'About'].map((item) => (
            <button 
              key={item} 
              onClick={() => {
                handleNavClick(`#${item.toLowerCase()}`);
                setIsMobileMenuOpen(false);
              }}
              className="text-base font-medium text-slate-300 hover:text-cyan-400 py-2 text-left"
            >
              {item}
            </button>
          ))}
          <div className="h-px bg-white/10 my-2" />
          <button onClick={onStartDemo} className="w-full py-3 text-center text-white font-medium">Login</button>
          <button onClick={onStartDemo} className="w-full py-3 text-center bg-cyan-400 text-navy-900 font-bold rounded-lg">Get Started</button>
        </div>
      )}
    </nav>
  );
};