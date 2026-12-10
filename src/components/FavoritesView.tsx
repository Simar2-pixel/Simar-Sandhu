import React from 'react';
import { 
  Heart, 
  BookOpen, 
  Calculator, 
  ArrowRight, 
  Sparkles,
  Search
} from 'lucide-react';
import { Chapter, Formula, ActiveTab } from '../types';
import { chapters, formulas } from '../data/physicsData';

interface FavoritesViewProps {
  favorites: {
    chapterIds: string[];
    formulaIds: string[];
  };
  toggleFavoriteChapter: (chapterId: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedChapterId: (id: string | null) => void;
  onSelectFormula: (formula: Formula) => void;
}

export default function FavoritesView({
  favorites,
  toggleFavoriteChapter,
  setActiveTab,
  setSelectedChapterId,
  onSelectFormula
}: FavoritesViewProps) {
  
  const favoritedChapters = chapters.filter(c => favorites.chapterIds.includes(c.id));
  const favoritedEquations = formulas.filter(f => favorites.formulaIds.includes(f.id));

  const handleChapterClick = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setActiveTab('chapters');
  };

  const handleFormulaClick = (formula: Formula) => {
    onSelectFormula(formula);
    setActiveTab('calculator');
  };

  const hasFavorites = favoritedChapters.length > 0 || favoritedEquations.length > 0;

  return (
    <div className="space-y-8 pb-20">
      {/* Title */}
      <div className="border-b border-slate-800/80 pb-6">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00d2ff] uppercase">
          // CURATED BOOKMARKS
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight uppercase mt-2">
          BOOKMARKED MODULES
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
          Quickly access your saved units, concepts, and key equations for rapid pre-exam revision.
        </p>
      </div>

      {hasFavorites ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Favorite Chapters */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800/80 pb-3">
              <BookOpen className="w-4 h-4 text-[#00d2ff]" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Saved Curriculum Units</h3>
            </div>

            {favoritedChapters.length > 0 ? (
              <div className="space-y-3">
                {favoritedChapters.map(c => (
                  <div 
                    key={c.id}
                    className="glass-card rounded-2xl p-5 flex justify-between items-center group cursor-pointer hover:border-[#00d2ff]/60 transition-all"
                    onClick={() => handleChapterClick(c.id)}
                  >
                    <div className="space-y-1 pr-4">
                      <h4 className="text-base font-bold text-white group-hover:text-[#00d2ff] transition-colors">{c.title}</h4>
                      <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">{c.description}</p>
                    </div>

                    <button
                      className="p-3 rounded-xl bg-sky-500/10 border border-[#00d2ff]/30 text-[#00d2ff] group-hover:bg-sky-500/20 group-hover:border-[#00d2ff] transition-all shrink-0 cursor-pointer"
                      aria-label="View Chapter"
                    >
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs font-mono text-slate-500 italic pl-1">No units bookmarked yet. Tap the bookmark icon on any unit card to save it here.</p>
            )}
          </div>

          {/* Quick lookup Formulas */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800/80 pb-3">
              <Calculator className="w-4 h-4 text-[#00d2ff]" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-widest">Key Formula Directory</h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {formulas.slice(0, 6).map(f => (
                <div 
                  key={f.id}
                  onClick={() => handleFormulaClick(f)}
                  className="glass-card rounded-2xl p-4 flex justify-between items-center cursor-pointer group hover:border-[#00d2ff]/60 transition-all"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#00d2ff] block mb-1">
                      {f.chapterId.replace('_', ' ')}
                    </span>
                    <h5 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">{f.name}</h5>
                    <p className="text-xs font-mono text-slate-400 mt-1">{f.equation}</p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-[#00d2ff] group-hover:border-[#00d2ff]/40 transition-colors">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel text-center py-20 rounded-3xl p-6 space-y-4">
          <Heart className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white font-mono uppercase">No bookmarks saved yet</h3>
          <p className="text-xs text-slate-400 font-mono max-w-sm mx-auto">
            Click the heart icon on any curriculum unit to save it to your bookmarks for quick reference.
          </p>
          <button
            onClick={() => setActiveTab('chapters')}
            className="mt-4 inline-flex items-center px-6 py-2.5 rounded-xl bg-[#00d2ff]/20 border border-[#00d2ff]/50 text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#00d2ff]/30 transition-all cursor-pointer"
          >
            Browse Syllabus Units
          </button>
        </div>
      )}
    </div>
  );
}
