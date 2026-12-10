import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calculator, 
  Award, 
  Heart, 
  Settings, 
  Beaker,
  Layers,
  Moon,
  Sun
} from 'lucide-react';
import { ActiveTab } from '../types';

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

export default function Navigation({ 
  activeTab, 
  setActiveTab, 
  theme, 
  setTheme 
}: NavigationProps) {
  
  const mainNavItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'lab', label: 'Lab', icon: Beaker },
    { id: 'practice', label: 'Practice', icon: Award }
  ] as const;

  const secondaryNavItems = [
    { id: 'calculator', label: 'Calculator', icon: Calculator },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'favorites', label: 'Bookmarks', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings }
  ] as const;

  return (
    <>
      {/* Sidebar Navigation for Desktop & Tablet */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 transition-colors duration-200">
        {/* Logo and Brand */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-white font-bold text-xl tracking-tight">Φ</span>
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Physix</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Physics Companion</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (item.id === 'learn' && activeTab === 'chapters');
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id === 'learn' ? 'chapters' : item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 group ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 transition-transform duration-150 ${
                  isActive ? 'scale-110' : 'group-hover:scale-105'
                }`} />
                {item.label}
              </button>
            );
          })}

          <div className="pt-6 pb-2">
            <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tools & More</p>
          </div>

          {secondaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 group ${
                  isActive
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-4.5 h-4.5 mr-3 transition-transform duration-150 ${
                  isActive ? 'scale-110' : 'group-hover:scale-105'
                }`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer info & Theme */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
          {/* Theme Switcher */}
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Appearance</span>
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              id="theme-toggle"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-150 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </aside>

      {/* Bottom Navigation for Mobile Devices */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 flex justify-around items-center z-50 transition-colors duration-200 shadow-lg pb-safe">
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`mob-nav-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 transition-all duration-150 ${
                isActive 
                  ? 'text-blue-600' 
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className={`w-5.5 h-5.5 ${isActive ? 'scale-110' : ''}`} />
              <span className="text-[10px] font-bold mt-0.5 tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
