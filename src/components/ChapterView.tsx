import React, { useState, useEffect } from 'react';
import { Chapter } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight,
  ChevronDown, 
  ChevronUp, 
  Heart,
  FileText,
  Sparkles,
  Search,
  Zap,
  CheckCircle2,
  Atom,
  BookOpen,
  Calculator,
  Compass,
  Layers,
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';
import { chapters, formulas, PHYSICAL_CONSTANTS } from '../data/physicsData';
import { MathDisplay } from './MathDisplay';
import { FormulaVisualization } from './FormulaVisualization';
import { DerivationScrollyteller } from './DerivationScrollyteller';
import { MathSymbol } from './MathSymbol';
import { audioEngine } from '../utils/audioEngine';

interface ChapterViewProps {
  selectedChapterId: string | null;
  setSelectedChapterId: (id: string | null) => void;
  favorites: string[];
  toggleFavoriteChapter: (id: string) => void;
  onTrackChapterProgress: (id: string) => void;
  onNavigateToCalculator?: (formulaId?: string) => void;
}

export default function ChapterView({
  selectedChapterId,
  setSelectedChapterId,
  favorites,
  toggleFavoriteChapter,
  onTrackChapterProgress,
  onNavigateToCalculator,
}: ChapterViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'concepts' | 'derivations' | 'formulas' | 'numericals'>('concepts');
  const [derivationViewMode, setDerivationViewMode] = useState<'scrollyteller' | 'accordion'>('scrollyteller');
  const [selectedScrollyDerivationIndex, setSelectedScrollyDerivationIndex] = useState<number>(0);
  const [expandedDerivationIndex, setExpandedDerivationIndex] = useState<number | null>(0);
  const [expandedNumericalIndex, setExpandedNumericalIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showConstantsModal, setShowConstantsModal] = useState(false);
  const [copiedConstant, setCopiedConstant] = useState<string | null>(null);

  const selectedChapter = chapters.find((c) => c.id === selectedChapterId);

  useEffect(() => {
    if (selectedChapterId) {
      onTrackChapterProgress(selectedChapterId);
    }
  }, [selectedChapterId, onTrackChapterProgress]);

  const handleCopyConstant = (val: string, symbol: string) => {
    navigator.clipboard.writeText(val);
    setCopiedConstant(symbol);
    setTimeout(() => setCopiedConstant(null), 2000);
  };

  // Group chapters by Unit
  const unitsMap = chapters.reduce<Record<number, { unitTitle: string; chapters: Chapter[] }>>((acc, ch) => {
    const uNum = ch.unitNumber || 1;
    if (!acc[uNum]) {
      acc[uNum] = {
        unitTitle: ch.unitTitle || `Unit ${uNum}`,
        chapters: []
      };
    }
    acc[uNum].chapters.push(ch);
    return acc;
  }, {});

  const filteredChapters = chapters.filter(ch => 
    ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ch.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ch.unitTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // If no chapter selected, show curriculum overview
  if (!selectedChapter) {
    return (
      <div className="space-y-10 pb-20">
        {/* Editorial Header */}
        <div className="border-b border-slate-800/80 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-[#00d2ff] uppercase">
              // ISC CLASS XII REPOSITORY
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight uppercase mt-2">
              CURRICULUM SYLLABUS
            </h2>
            <p className="mt-3 text-slate-400 text-sm font-sans max-w-xl leading-relaxed">
              Authoritative ISC Class XII Physics syllabus covering all 9 units, complete with governing equations, rigorous step-by-step mathematical derivations, and physical constants.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => setShowConstantsModal(true)}
              className="px-4 py-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-[#00d2ff]/30 hover:border-[#00d2ff] text-sky-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-[0_0_15px_rgba(0,210,255,0.15)]"
            >
              <Zap className="w-4 h-4 text-[#00d2ff]" />
              <span>SI Constants Table ({PHYSICAL_CONSTANTS.length})</span>
            </button>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search topics, units, derivations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#00d2ff]/60 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Units & Chapters List */}
        {searchQuery ? (
          <div className="space-y-4">
            <div className="text-xs font-mono text-slate-400 mb-2">
              Found {filteredChapters.length} chapter(s) matching "{searchQuery}"
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredChapters.map((chapter) => {
                const isFav = favorites.includes(chapter.id);
                return (
                  <div
                    key={chapter.id}
                    onClick={() => {
                      setSelectedChapterId(chapter.id);
                      setActiveSubTab('concepts');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group relative rounded-2xl glass-card p-6 cursor-pointer overflow-hidden backdrop-blur-md hover:border-[#00d2ff]/60 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono tracking-widest text-[#00d2ff] uppercase">
                          {chapter.unitTitle}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavoriteChapter(chapter.id);
                          }}
                          className={`p-2 rounded-lg border transition-colors ${
                            isFav 
                              ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' 
                              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
                        </button>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                        {chapter.title}
                      </h3>
                      <p className="mt-2 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {chapter.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>{chapter.concepts.length} Concepts • {chapter.derivations.length} Derivations</span>
                      <ChevronRight className="w-4 h-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(unitsMap).map(([unitNumStr, unitGroup]) => {
              const uNum = Number(unitNumStr);
              return (
                <div key={uNum} className="space-y-4">
                  {/* Unit Title Header */}
                  <div className="flex items-center space-x-3 border-b border-slate-800/60 pb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#00d2ff]/10 text-[#00d2ff] font-mono font-bold text-xs">
                      UNIT {String(uNum).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                      {unitGroup.unitTitle}
                    </h3>
                  </div>

                  {/* Chapters within this unit */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {unitGroup.chapters.map((chapter) => {
                      const isFav = favorites.includes(chapter.id);
                      const chFormulas = formulas.filter(f => f.chapterId === chapter.id);

                      return (
                        <div
                          key={chapter.id}
                          onClick={() => {
                            setSelectedChapterId(chapter.id);
                            setActiveSubTab('concepts');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="group relative rounded-2xl glass-card p-6 cursor-pointer overflow-hidden backdrop-blur-md hover:border-[#00d2ff]/60 transition-all duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                                CHAPTER {chapter.chapterNumber}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavoriteChapter(chapter.id);
                                }}
                                className={`p-2 rounded-lg border transition-colors ${
                                  isFav 
                                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' 
                                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                                }`}
                                aria-label="Favorite"
                              >
                                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
                              </button>
                            </div>

                            <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                              {chapter.title}
                            </h4>
                            <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3">
                              {chapter.description}
                            </p>
                          </div>

                          <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono">
                            <span className="text-slate-400">
                              {chapter.concepts.length} Concepts • {chapter.derivations.length} Derivations • {chFormulas.length} Solvers
                            </span>
                            <div className="flex items-center space-x-1 text-sky-400 group-hover:text-sky-300 font-bold">
                              <span>Open</span>
                              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Physical Constants Modal Drawer */}
        <AnimatePresence>
          {showConstantsModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card w-full max-w-3xl rounded-3xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto border border-[#00d2ff]/40 shadow-2xl relative"
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] font-mono text-[#00d2ff] font-bold uppercase tracking-wider">
                      // ISC PHYSICAL CONSTANTS & SI REFERENCE
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-1">
                      Authoritative Constants Table
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowConstantsModal(false)}
                    className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PHYSICAL_CONSTANTS.map((c) => {
                    const isCopied = copiedConstant === c.symbol;
                    return (
                      <div
                        key={c.symbol}
                        className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-[#00d2ff]/40 transition-colors flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-mono font-bold text-[#00d2ff]">
                              {c.symbol}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                              {c.unit}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-white mt-1">{c.name}</div>
                          <div className="text-sm font-mono font-bold text-sky-200 mt-2">
                            {c.formattedValue}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            {c.description}
                          </p>
                        </div>

                        <button
                          onClick={() => handleCopyConstant(String(c.value), c.symbol)}
                          className="mt-3 w-full py-1.5 px-3 rounded-lg bg-slate-800/80 hover:bg-sky-500/20 text-slate-300 hover:text-sky-300 border border-slate-700 hover:border-sky-500/30 text-[11px] font-mono flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400 font-bold">Copied Value</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Float ({c.value.toExponential(3)})</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Chapter Details View
  const isFav = favorites.includes(selectedChapter.id);
  const chapterFormulas = formulas.filter(f => f.chapterId === selectedChapter.id);

  return (
    <div className="space-y-8 pb-20">
      {/* Navigation Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <button
          onClick={() => setSelectedChapterId(null)}
          className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-400 hover:text-[#00d2ff] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>BACK TO ALL UNITS</span>
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowConstantsModal(true)}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#00d2ff]/40 text-slate-300 hover:text-white text-xs font-mono flex items-center space-x-2 transition-colors cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-[#00d2ff]" />
            <span>SI Constants</span>
          </button>

          <button
            onClick={() => toggleFavoriteChapter(selectedChapter.id)}
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              isFav 
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' 
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
            aria-label="Bookmark Chapter"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Chapter Banner Card */}
      <div className="rounded-3xl glass-card p-6 sm:p-10 border border-[#00d2ff]/30 shadow-[0_0_30px_rgba(0,210,255,0.06)] relative overflow-hidden">
        <div className="relative z-10 space-y-3">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/30 font-mono text-[11px] font-bold uppercase tracking-wider">
              {selectedChapter.unitTitle} • Chapter {selectedChapter.chapterNumber}
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white font-display">
            {selectedChapter.title}
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {selectedChapter.description}
          </p>
        </div>
      </div>

      {/* Segmented Subtabs Control */}
      <div className="flex border-b border-slate-800/80 overflow-x-auto" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'concepts'}
          onClick={() => setActiveSubTab('concepts')}
          className={`px-5 py-3 text-xs font-mono tracking-widest uppercase border-b-2 transition-all -mb-[2px] whitespace-nowrap cursor-pointer ${
            activeSubTab === 'concepts'
              ? 'border-[#00d2ff] text-[#00d2ff] font-bold'
              : 'border-transparent text-slate-400 hover:text-white font-medium'
          }`}
        >
          Concepts ({selectedChapter.concepts.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'derivations'}
          onClick={() => setActiveSubTab('derivations')}
          className={`px-5 py-3 text-xs font-mono tracking-widest uppercase border-b-2 transition-all -mb-[2px] whitespace-nowrap cursor-pointer ${
            activeSubTab === 'derivations'
              ? 'border-[#00d2ff] text-[#00d2ff] font-bold'
              : 'border-transparent text-slate-400 hover:text-white font-medium'
          }`}
        >
          Step-by-Step Derivations ({selectedChapter.derivations.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'formulas'}
          onClick={() => setActiveSubTab('formulas')}
          className={`px-5 py-3 text-xs font-mono tracking-widest uppercase border-b-2 transition-all -mb-[2px] whitespace-nowrap cursor-pointer ${
            activeSubTab === 'formulas'
              ? 'border-[#00d2ff] text-[#00d2ff] font-bold'
              : 'border-transparent text-slate-400 hover:text-white font-medium'
          }`}
        >
          Governing Formulas ({chapterFormulas.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'numericals'}
          onClick={() => setActiveSubTab('numericals')}
          className={`px-5 py-3 text-xs font-mono tracking-widest uppercase border-b-2 transition-all -mb-[2px] whitespace-nowrap cursor-pointer ${
            activeSubTab === 'numericals'
              ? 'border-[#00d2ff] text-[#00d2ff] font-bold'
              : 'border-transparent text-slate-400 hover:text-white font-medium'
          }`}
        >
          Solved Numericals ({selectedChapter.numericals.length})
        </button>
      </div>

      {/* Subtab Contents */}
      <div className="space-y-6">
        <AnimatePresence mode="wait">
          {/* CONCEPTS TAB */}
          {activeSubTab === 'concepts' && (
            <motion.div 
              key="concepts"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {selectedChapter.concepts.map((concept, index) => (
                <div 
                  key={index}
                  className="glass-card p-6 rounded-3xl space-y-3 group hover:-translate-y-1 hover:border-[#00d2ff]/40 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                      {concept.title}
                    </h4>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                      concept.importance === 'high'
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        : concept.importance === 'medium'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                    }`}>
                      {concept.importance} priority
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {concept.content}
                  </p>
                </div>
              ))}
            </motion.div>
          )}

          {/* DERIVATIONS TAB */}
          {activeSubTab === 'derivations' && (
            <motion.div 
              key="derivations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8 max-w-5xl"
            >
              {selectedChapter.derivations.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm font-mono">
                  No derivations mapped for this chapter yet.
                </div>
              ) : (
                <>
                  {/* View Mode Switcher Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#0b1120]/80 border border-white/[0.08] backdrop-blur-md">
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-mono tracking-widest text-[#00d2ff] uppercase font-bold">
                        DERIVATION STUDY MODE:
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          audioEngine.playTactileClick(1200, 3);
                          setDerivationViewMode('scrollyteller');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                          derivationViewMode === 'scrollyteller'
                            ? 'bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/40 font-bold shadow-[0_0_12px_rgba(0,210,255,0.2)]'
                            : 'text-slate-400 hover:text-white border border-transparent'
                        }`}
                      >
                        Interactive Step Scrollyteller
                      </button>

                      <button
                        onClick={() => {
                          audioEngine.playTactileClick(1000, 3);
                          setDerivationViewMode('accordion');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                          derivationViewMode === 'accordion'
                            ? 'bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/40 font-bold shadow-[0_0_12px_rgba(0,210,255,0.2)]'
                            : 'text-slate-400 hover:text-white border border-transparent'
                        }`}
                      >
                        Classic Accordion View
                      </button>
                    </div>
                  </div>

                  {/* SCROLLYTELLER MODE */}
                  {derivationViewMode === 'scrollyteller' ? (
                    <div className="space-y-6">
                      {/* Derivation Selector Pills */}
                      {selectedChapter.derivations.length > 1 && (
                        <div className="flex items-center gap-2 overflow-x-auto pb-2">
                          {selectedChapter.derivations.map((d, dIdx) => (
                            <button
                              key={d.id || dIdx}
                              onClick={() => {
                                audioEngine.playTactileClick(1300, 4);
                                setSelectedScrollyDerivationIndex(dIdx);
                              }}
                              className={`px-3.5 py-2 rounded-xl text-xs font-mono whitespace-nowrap transition-all cursor-pointer border ${
                                selectedScrollyDerivationIndex === dIdx
                                  ? 'bg-[#00d2ff]/15 border-[#00d2ff] text-[#00d2ff] font-bold shadow-md'
                                  : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-white hover:border-white/[0.18]'
                              }`}
                            >
                              <span className="opacity-60 mr-1.5">#{dIdx + 1}</span>
                              <span>{d.title}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      <DerivationScrollyteller
                        derivation={selectedChapter.derivations[selectedScrollyDerivationIndex] || selectedChapter.derivations[0]}
                      />
                    </div>
                  ) : (
                    /* ACCORDION MODE */
                    <div className="space-y-6">
                      {selectedChapter.derivations.map((deriv, index) => {
                        const isExpanded = expandedDerivationIndex === index;
                        return (
                          <div 
                            key={deriv.id || index}
                            className="glass-card rounded-3xl overflow-hidden border border-slate-800 hover:border-[#00d2ff]/50 transition-all duration-300 shadow-lg"
                          >
                            {/* Header Toggle */}
                            <button
                              onClick={() => {
                                audioEngine.playTactileClick(1100, 3);
                                setExpandedDerivationIndex(isExpanded ? null : index);
                              }}
                              className="w-full flex items-start justify-between p-6 sm:p-8 text-left hover:bg-slate-900/60 transition-colors cursor-pointer gap-4"
                            >
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono text-[10px] font-bold uppercase">
                                    Derivation {index + 1}
                                  </span>
                                  {deriv.iscRequirement && (
                                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono text-[10px] font-bold uppercase">
                                      ISC: {deriv.iscRequirement}
                                    </span>
                                  )}
                                </div>

                                <h4 className="text-lg sm:text-xl font-bold text-white">
                                  {deriv.title}
                                </h4>

                                {deriv.statement && (
                                  <p className="text-xs sm:text-sm text-slate-300 italic">
                                    "{deriv.statement}"
                                  </p>
                                )}

                                <div className="pt-2 text-sm text-[#00d2ff] font-mono overflow-x-auto">
                                  {deriv.latexFormula ? (
                                    <MathDisplay math={deriv.latexFormula} />
                                  ) : (
                                    <span className="font-mono">{deriv.formula}</span>
                                  )}
                                </div>
                              </div>

                              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                                {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                              </div>
                            </button>

                            {/* Expanded Derivation Body */}
                            {isExpanded && (
                              <div className="p-6 sm:p-8 border-t border-slate-800/80 bg-slate-950/70 space-y-6">
                                {/* Labeled Diagram / Assumptions Note */}
                                {(deriv.diagramNote || (deriv.assumptions && deriv.assumptions.length > 0)) && (
                                  <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                                    {deriv.diagramNote && (
                                      <div>
                                        <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-wider">
                                          DIAGRAM & SYSTEM SETUP
                                        </span>
                                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                                          {deriv.diagramNote}
                                        </p>
                                      </div>
                                    )}

                                    {deriv.assumptions && deriv.assumptions.length > 0 && (
                                      <div className="pt-2 border-t border-slate-800/60">
                                        <span className="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                                          KEY ASSUMPTIONS & CONDITIONS
                                        </span>
                                        <ul className="mt-1 space-y-1 list-disc pl-4 text-xs text-slate-300 leading-relaxed">
                                          {deriv.assumptions.map((assump, aIdx) => (
                                            <li key={aIdx}>{assump}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* Step-by-Step Mathematical Derivation */}
                                <div className="space-y-4">
                                  <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-2">
                                    <FileText className="w-4 h-4 text-[#00d2ff]" />
                                    <span>MATHEMATICAL DERIVATION STEPS:</span>
                                  </span>

                                  <ol className="space-y-4 pl-4 list-decimal text-slate-200 text-sm">
                                    {deriv.steps.map((step, sIdx) => (
                                      <li key={sIdx} className="leading-relaxed pl-2 space-y-2">
                                        <div>{step.text}</div>
                                        {step.math && (
                                          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 overflow-x-auto text-[#00d2ff]">
                                            <MathDisplay math={step.math} />
                                          </div>
                                        )}
                                      </li>
                                    ))}
                                  </ol>
                                </div>

                                {/* Final Boxed Result */}
                                <div className="p-5 bg-sky-500/10 border border-[#00d2ff]/40 rounded-2xl space-y-2">
                                  <div className="flex items-center space-x-2">
                                    <Sparkles className="w-4 h-4 text-[#00d2ff]" />
                                    <span className="text-xs font-mono font-bold text-sky-300 uppercase tracking-wider">
                                      FINAL RESULT / GOVERNING EXPRESSION:
                                    </span>
                                  </div>
                                  <div className="text-lg font-mono font-bold text-white overflow-x-auto">
                                    {deriv.latexFinalFormula ? (
                                      <MathDisplay math={deriv.latexFinalFormula} />
                                    ) : (
                                      deriv.finalFormula
                                    )}
                                  </div>
                                  {deriv.conclusion && (
                                    <p className="text-xs text-slate-300 pt-1 leading-relaxed border-t border-sky-500/20">
                                      <strong className="text-sky-300">Conclusion: </strong> {deriv.conclusion}
                                    </p>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}

          {/* GOVERNING FORMULAS TAB */}
          {activeSubTab === 'formulas' && (
            <motion.div 
              key="formulas"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {chapterFormulas.length === 0 ? (
                <div className="col-span-2 text-center py-12 text-slate-500 text-sm font-mono">
                  No algebraic solver formulas linked directly to this chapter.
                </div>
              ) : (
                chapterFormulas.map((form) => (
                  <div
                    key={form.id}
                    className="glass-card p-6 rounded-3xl space-y-4 hover:border-[#00d2ff]/50 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-white">
                          {form.name}
                        </h4>
                        <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 font-mono text-[10px] uppercase">
                          Bi-directional Solver
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[#00d2ff] overflow-x-auto text-sm">
                        <MathDisplay math={form.latexEquation || form.equation} />
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {form.description}
                      </p>

                      <div className="space-y-1.5 pt-2">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                          VARIABLES INVOLVED:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {form.variables.map(v => (
                            <span key={v.symbol} className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-slate-300">
                              {v.symbol} ({v.name} [{v.unit}])
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onNavigateToCalculator && onNavigateToCalculator(form.id)}
                      className="mt-4 w-full py-2.5 px-4 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 hover:text-white border border-[#00d2ff]/30 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer"
                    >
                      <Calculator className="w-4 h-4" />
                      <span>Launch Interactive Solver</span>
                    </button>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {/* SOLVED NUMERICALS TAB */}
          {activeSubTab === 'numericals' && (
            <motion.div 
              key="numericals"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 max-w-4xl"
            >
              {selectedChapter.numericals.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm font-mono">
                  No solved numericals available for this chapter yet.
                </div>
              ) : (
                selectedChapter.numericals.map((numerical, index) => {
                  const isExpanded = expandedNumericalIndex === index;
                  return (
                    <div 
                      key={index}
                      className="glass-card rounded-3xl overflow-hidden hover:border-[#00d2ff]/50 transition-all duration-300 border border-slate-800 shadow-lg"
                    >
                      {/* Header Toggle */}
                      <button
                        onClick={() => setExpandedNumericalIndex(isExpanded ? null : index)}
                        className="w-full flex items-start justify-between p-6 sm:p-8 text-left hover:bg-slate-900/60 transition-colors cursor-pointer gap-4"
                      >
                        <div className="flex-1 space-y-2">
                          <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">
                            ISC SOLVED QUESTION {index + 1}:
                          </span>
                          <h4 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                            {numerical.question}
                          </h4>
                        </div>
                        <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </button>

                      {/* Step-by-step solution details */}
                      {isExpanded && (
                        <div className="p-6 sm:p-8 border-t border-slate-800/80 bg-slate-950/70 space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
                            <div>
                              <p className="text-[11px] font-mono font-bold text-slate-400 uppercase">VALUES GIVEN</p>
                              <p className="text-xs font-semibold text-slate-200 mt-1">{numerical.valuesGiven}</p>
                            </div>
                            <div>
                              <p className="text-[11px] font-mono font-bold text-slate-400 uppercase">FORMULA APPLIED</p>
                              <p className="text-xs font-mono font-bold text-[#00d2ff] mt-1">{numerical.formulaUsed}</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">SOLUTION STEPS</p>
                            <ol className="space-y-2.5 list-decimal pl-4 text-slate-300 text-xs sm:text-sm leading-relaxed">
                              {numerical.steps.map((step, sIdx) => (
                                <li key={sIdx}>{step}</li>
                              ))}
                            </ol>
                          </div>

                          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-between">
                            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">FINAL ANSWER:</span>
                            <span className="text-base font-mono font-bold text-emerald-300">{numerical.finalAnswer}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Physical Constants Modal (Re-usable in Chapter View) */}
      <AnimatePresence>
        {showConstantsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card w-full max-w-3xl rounded-3xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto border border-[#00d2ff]/40 shadow-2xl relative"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[11px] font-mono text-[#00d2ff] font-bold uppercase tracking-wider">
                    // ISC PHYSICAL CONSTANTS & SI REFERENCE
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-1">
                    Authoritative Constants Table
                  </h3>
                </div>
                <button
                  onClick={() => setShowConstantsModal(false)}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PHYSICAL_CONSTANTS.map((c) => {
                  const isCopied = copiedConstant === c.symbol;
                  return (
                    <div
                      key={c.symbol}
                      className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-[#00d2ff]/40 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-mono font-bold text-[#00d2ff]">
                            {c.symbol}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            {c.unit}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-white mt-1">{c.name}</div>
                        <div className="text-sm font-mono font-bold text-sky-200 mt-2">
                          {c.formattedValue}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                          {c.description}
                        </p>
                      </div>

                      <button
                        onClick={() => handleCopyConstant(String(c.value), c.symbol)}
                        className="mt-3 w-full py-1.5 px-3 rounded-lg bg-slate-800/80 hover:bg-sky-500/20 text-slate-300 hover:text-sky-300 border border-slate-700 hover:border-sky-500/30 text-[11px] font-mono flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-bold">Copied Value</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Float ({c.value.toExponential(3)})</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
