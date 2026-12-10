import React, { useState, useEffect } from 'react';
import { ActiveTab } from '../types';
import { 
  Menu, X, Heart, Search
} from 'lucide-react';

interface WebsiteHeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  theme?: 'light' | 'dark';
  setTheme?: (theme: 'light' | 'dark') => void;
  favoritesCount?: number;
  onOpenSearch: () => void;
}

export default function WebsiteHeader({
  activeTab,
  setActiveTab,
  theme,
  setTheme,
  favoritesCount = 0,
  onOpenSearch
}: WebsiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainLinks: { id: ActiveTab; label: string }[] = [
    { id: 'dashboard', label: 'Overview' },
    { id: 'chapters', label: 'Curriculum' },
    { id: 'lab', label: 'Virtual Lab' },
    { id: 'practice', label: 'Challenges' },
    { id: 'calculator', label: 'Solver' },
  ];

  const handleNav = (id: ActiveTab) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      id="main-navbar"
      className="navbar-liquid-glass your-navbar-class transition-all duration-200 ease-out"
    >
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between">
        
        {/* Brandmark */}
        <div 
          className="flex items-center space-x-2.5 cursor-pointer group"
          onClick={() => handleNav('dashboard')}
        >
          <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:border-[#00d2ff]/80 transition-all duration-200">
            <span className="text-white group-hover:text-[#00d2ff] font-mono font-semibold text-xs leading-none transition-colors duration-200">Φ</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold tracking-[0.2em] text-white font-mono uppercase">
              PHYSIX
            </span>
            <span className="text-[10px] font-mono tracking-wider text-[#00d2ff] uppercase hidden sm:inline px-1.5 py-0.5 rounded bg-[#00d2ff]/10 border border-[#00d2ff]/20">
              ISC XII
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="nav-links hidden md:flex items-center space-x-1">
          {mainLinks.map((link) => {
            const isActive = activeTab === link.id || (activeTab === 'learn' && link.id === 'chapters');
            return (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'active text-white bg-white/[0.1] border border-white/[0.15] shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Tools */}
        <div className="hidden md:flex items-center space-x-2">
          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 bg-white/[0.03] hover:bg-white/[0.07] hover:text-white border border-white/[0.06] hover:border-white/[0.15] transition-all duration-200 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[11px] tracking-wider uppercase text-slate-400">Search</span>
            <kbd className="px-1.5 py-0.5 text-[9px] font-mono bg-white/[0.06] text-slate-300 rounded border border-white/[0.06]">
              ⌘K
            </kbd>
          </button>

          {/* Bookmarks */}
          <button
            onClick={() => handleNav('favorites')}
            title="Bookmarked Formulas"
            className={`relative p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
              activeTab === 'favorites'
                ? 'bg-[#00d2ff]/15 border-[#00d2ff]/40 text-[#00d2ff]'
                : 'border-white/[0.06] text-slate-400 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00d2ff] text-slate-950 text-[8px] font-bold flex items-center justify-center font-mono">
                {favoritesCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={onOpenSearch}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-slate-300 hover:text-white focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#030712]/95 backdrop-blur-2xl px-6 py-5 space-y-3 transition-all duration-200">
          <div className="flex flex-col space-y-1.5">
            {mainLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`text-left px-4 py-2.5 rounded-xl font-medium text-xs tracking-wide transition-colors duration-200 ${
                  activeTab === link.id
                    ? 'bg-white/[0.08] text-white border border-white/[0.12]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/[0.06]">
            <button
              onClick={() => handleNav('favorites')}
              className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-xl bg-white/[0.04] text-slate-300 text-xs font-mono border border-white/[0.06]"
            >
              <Heart className="w-3.5 h-3.5 text-[#00d2ff]" />
              <span>Bookmarks ({favoritesCount})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
