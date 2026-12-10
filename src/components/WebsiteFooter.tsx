import React from 'react';
import { ActiveTab } from '../types';

interface WebsiteFooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function WebsiteFooter({ setActiveTab }: WebsiteFooterProps) {
  return (
    <footer className="border-t border-white/[0.06] bg-[#04070c]/80 backdrop-blur-xl mt-auto">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-12 flex flex-col md:flex-row justify-between items-start gap-8">
        
        {/* Brand */}
        <div className="flex flex-col items-start space-y-3">
          <div 
            className="flex items-center space-x-2.5 cursor-pointer group" 
            onClick={() => { setActiveTab('dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <div className="w-6 h-6 bg-white/[0.04] border border-white/10 rounded flex items-center justify-center group-hover:border-sky-400/60 transition-colors">
              <span className="text-white group-hover:text-sky-400 font-bold text-xs font-mono">Φ</span>
            </div>
            <span className="text-xs font-medium tracking-[0.2em] text-white font-mono uppercase">PHYSIX</span>
          </div>
          <p className="text-[#64748b] text-xs font-mono max-w-xs leading-relaxed">
            High-precision computational physics platform for ISC Class XII.
          </p>
        </div>

        {/* Minimal Directory Navigation */}
        <div className="grid grid-cols-2 gap-10 text-left">
          <div className="flex flex-col space-y-2">
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#64748b] mb-1">MODULES</span>
            <button onClick={() => { setActiveTab('chapters'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors cursor-pointer">Curriculum</button>
            <button onClick={() => { setActiveTab('lab'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors cursor-pointer">Virtual Lab</button>
            <button onClick={() => { setActiveTab('practice'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors cursor-pointer">Challenges</button>
          </div>
          <div className="flex flex-col space-y-2">
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#64748b] mb-1">TOOLS</span>
            <button onClick={() => { setActiveTab('calculator'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors cursor-pointer">Formula Solver</button>
            <button onClick={() => { setActiveTab('flashcards'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors cursor-pointer">Flashcards</button>
            <button onClick={() => { setActiveTab('favorites'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors cursor-pointer">Bookmarks</button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-5 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-[#64748b]">
          <span>&copy; {new Date().getFullYear()} PHYSIX. ALL RIGHTS RESERVED.</span>
          <span className="mt-2 sm:mt-0 flex items-center space-x-2">
            <span>CURATED BY</span>
            <span className="text-slate-300 px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] tracking-wider">
              SIMAR SANDHU
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
