import React from 'react';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';
import { Logo } from './ui/Logo';

export const Footer = () => {
  return (
    <footer className="bg-navy-950 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
               <Logo className="w-10 h-10" />
               <span className="text-xl font-bold text-white">Learn<span className="text-cyan-400">Stack.</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Building the digital infrastructure for Africa's education sector. Unified, secure, and future-proof.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">SchoolOS</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">StudyFeed</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Campus Analytics</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Government Portal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-6">Newsletter</h4>
             <p className="text-sm text-slate-500 mb-4">Latest updates on EdTech in Africa.</p>
             <div className="flex">
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="bg-navy-900 border border-white/10 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 w-full"
               />
               <button className="bg-cyan-400 text-navy-900 px-4 py-2 rounded-r-lg font-bold hover:bg-cyan-300 transition-colors">
                 <Mail size={16} />
               </button>
             </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-sm">© 2024 LearnStack Africa. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};