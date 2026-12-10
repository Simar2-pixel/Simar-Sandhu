import React, { useState } from 'react';
import { 
  Layers, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  HelpCircle,
  Award
} from 'lucide-react';
import { Flashcard } from '../types';
import { flashcards } from '../data/physicsData';

export default function FlashcardsView() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter flashcards by category if needed
  const filteredCards = selectedCategory === 'all'
    ? flashcards
    : flashcards.filter(c => c.category === selectedCategory);

  const activeCard = filteredCards[currentIdx];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIdx((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 150);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setIsFlipped(false);
    setCurrentIdx(0);
  };

  return (
    <div className="space-y-8 pb-20 max-w-xl mx-auto">
      {/* Title */}
      <div className="text-center space-y-2 border-b border-slate-800/80 pb-6">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00d2ff] uppercase">
          // RAPID RETRIEVAL RECALL
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-white font-display uppercase mt-1">
          ACTIVE FLASHCARDS
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm font-mono max-w-sm mx-auto">
          Test your active recall of fundamental physical definitions, facts, and equations.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex glass-panel p-1.5 rounded-2xl">
        {['all', 'definition', 'formula', 'fact'].map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`flex-1 text-center py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/50 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {cat}s
          </button>
        ))}
      </div>

      {/* Flashcard Area */}
      {filteredCards.length > 0 && activeCard ? (
        <div className="space-y-6">
          {/* Main Flippable 3D Card */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full aspect-[4/3] relative cursor-pointer group"
            style={{ perspective: '1200px' }}
          >
            <div 
              className={`w-full h-full relative transition-transform duration-500 ease-out`}
              style={{ 
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'none'
              }}
            >
              {/* CARD FRONT */}
              <div 
                className="absolute inset-0 glass-panel rounded-3xl p-8 flex flex-col justify-between select-none border border-slate-800/80 hover:border-[#00d2ff]/40 transition-colors shadow-2xl"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00d2ff]">
                    CATEGORY: {activeCard.category}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-full">
                    {activeCard.chapterId.replace('_', ' ')}
                  </span>
                </div>

                {/* Content statement */}
                <div className="text-center py-4 space-y-4">
                  <p className="text-xl sm:text-2xl font-bold text-white font-display leading-relaxed">
                    {activeCard.front}
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5">
                    <RotateCw className="w-3.5 h-3.5 text-[#00d2ff] animate-spin" style={{ animationDuration: '8s' }} /> Click to Flip Card
                  </p>
                </div>

                {/* Footer status */}
                <div className="text-center text-xs font-mono font-bold text-slate-500">
                  CARD {currentIdx + 1} OF {filteredCards.length}
                </div>
              </div>

              {/* CARD BACK */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-sky-950/90 to-slate-950/95 border border-[#00d2ff]/40 text-white rounded-3xl p-8 flex flex-col justify-between shadow-2xl select-none"
                style={{ 
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00d2ff]">
                    REVEALED SOLUTION
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-sky-500/20 text-sky-300 px-2.5 py-1 rounded-full border border-sky-400/30">
                    {activeCard.category}
                  </span>
                </div>

                {/* Content */}
                <div className="text-center py-4 space-y-4">
                  <p className="text-base sm:text-lg font-mono font-medium leading-relaxed text-slate-100">
                    {activeCard.back}
                  </p>
                  <p className="text-[11px] text-[#00d2ff] font-mono font-bold uppercase tracking-wider flex items-center justify-center">
                    Click to Flip Front
                  </p>
                </div>

                {/* Footer status */}
                <div className="text-center text-xs font-mono font-bold text-slate-400">
                  CARD {currentIdx + 1} OF {filteredCards.length}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Controls */}
          <div className="flex items-center justify-between px-2">
            <button
              onClick={handlePrev}
              className="p-3.5 glass-card rounded-2xl hover:border-[#00d2ff]/60 transition-colors text-slate-300 hover:text-white cursor-pointer"
              aria-label="Previous Card"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="inline-flex items-center space-x-2 bg-[#00d2ff]/20 hover:bg-[#00d2ff]/30 border border-[#00d2ff]/60 hover:border-[#00d2ff] text-white font-mono font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-2xl shadow-lg shadow-[#00d2ff]/10 transition-colors cursor-pointer"
            >
              <RotateCw className="w-4 h-4 text-[#00d2ff]" />
              <span>Flip Card</span>
            </button>

            <button
              onClick={handleNext}
              className="p-3.5 glass-card rounded-2xl hover:border-[#00d2ff]/60 transition-colors text-slate-300 hover:text-white cursor-pointer"
              aria-label="Next Card"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 glass-panel rounded-3xl p-6 space-y-4">
          <Layers className="w-12 h-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold text-white font-mono">No flashcards found.</h3>
          <p className="text-xs font-mono text-slate-400">Try choosing a different category tab.</p>
        </div>
      )}
    </div>
  );
}
