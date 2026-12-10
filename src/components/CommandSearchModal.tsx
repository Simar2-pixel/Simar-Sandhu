import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, Calculator, Beaker, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { Chapter, Formula, ActiveTab } from '../types';
import { chapters, formulas } from '../data/physicsData';

interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedChapterId: (id: string | null) => void;
  onSelectFormula: (formula: Formula) => void;
}

export default function CommandSearchModal({
  isOpen,
  onClose,
  setActiveTab,
  setSelectedChapterId,
  onSelectFormula
}: CommandSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const filteredChapters = trimmed
    ? chapters.filter(c => 
        c.title.toLowerCase().includes(trimmed) || 
        c.description.toLowerCase().includes(trimmed) ||
        c.concepts.some(con => con.title.toLowerCase().includes(trimmed))
      )
    : chapters.slice(0, 4);

  const filteredFormulas = trimmed
    ? formulas.filter(f => 
        f.name.toLowerCase().includes(trimmed) || 
        f.equation.toLowerCase().includes(trimmed) ||
        f.chapterId.toLowerCase().includes(trimmed)
      )
    : formulas.slice(0, 4);

  const handleChapterClick = (id: string) => {
    setSelectedChapterId(id);
    setActiveTab('chapters');
    onClose();
  };

  const handleFormulaClick = (formula: Formula) => {
    onSelectFormula(formula);
    setActiveTab('calculator');
    onClose();
  };

  const handleLabClick = () => {
    setActiveTab('lab');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-slate-800 bg-slate-950/50">
          <Search className="w-5 h-5 text-sky-400 mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, equations, lab simulations, concepts..."
            className="w-full bg-transparent text-white placeholder-slate-400 text-base font-medium outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 hover:bg-slate-800 rounded-md text-slate-400">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center ml-2 px-2 py-0.5 text-xs text-slate-400 bg-slate-800 border border-slate-700 rounded">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 space-y-6 flex-1">
          {/* Chapters */}
          {filteredChapters.length > 0 && (
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 px-3 mb-2 flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                <span>Chapters & Units ({filteredChapters.length})</span>
              </div>
              <div className="space-y-1">
                {filteredChapters.map(c => (
                  <button
                    key={c.id}
                    onClick={() => handleChapterClick(c.id)}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-white flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="text-sm font-semibold group-hover:text-sky-300 transition-colors">{c.title}</div>
                      <div className="text-xs text-slate-400 line-clamp-1">{c.description}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Formulas */}
          {filteredFormulas.length > 0 && (
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 px-3 mb-2 flex items-center gap-2">
                <Calculator className="w-3.5 h-3.5 text-blue-400" />
                <span>Formulas & Solvers ({filteredFormulas.length})</span>
              </div>
              <div className="space-y-1">
                {filteredFormulas.map(f => (
                  <button
                    key={f.id}
                    onClick={() => handleFormulaClick(f)}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-white flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="text-sm font-semibold group-hover:text-blue-300 transition-colors">{f.name}</div>
                      <div className="text-xs font-mono text-slate-400">{f.equation}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Lab Shortcut */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 px-3 mb-2 flex items-center gap-2">
              <Beaker className="w-3.5 h-3.5 text-cyan-400" />
              <span>Interactive Simulations</span>
            </div>
            <button
              onClick={handleLabClick}
              className="w-full text-left px-3 py-2.5 rounded-xl bg-gradient-to-r from-sky-950/40 to-blue-950/40 border border-sky-800/40 hover:border-sky-500/60 text-white flex items-center justify-between group transition-all"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                  <Beaker className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-sky-200">Open Virtual Laboratory</div>
                  <div className="text-xs text-sky-400/80">30+ ISC practicals, ray tracers & circuit sims</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/80 text-xs text-slate-500 flex items-center justify-between font-mono">
          <span>Navigate with mouse or keyboard</span>
          <span>Physix Web Engine</span>
        </div>
      </div>
    </div>
  );
}
