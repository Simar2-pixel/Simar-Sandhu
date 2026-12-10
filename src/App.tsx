import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ActiveTab, 
  UserProgress, 
  Formula, 
  Chapter 
} from './types';

gsap.registerPlugin(ScrollTrigger);
import WebsiteHeader from './components/WebsiteHeader';
import WebsiteFooter from './components/WebsiteFooter';
import Background3D from './components/Background3D';
import ParticleCursor from './components/ParticleCursor';
import Dashboard from './components/Dashboard';
import ChapterView from './components/ChapterView';
import CalculatorView from './components/CalculatorView';
import PracticeView from './components/PracticeView';
import FlashcardsView from './components/FlashcardsView';
import FavoritesView from './components/FavoritesView';
import LabView from './components/LabView';
import SettingsView from './components/SettingsView';
import CommandSearchModal from './components/CommandSearchModal';
import KayakHeaderNocta from './components/KayakHeaderNocta';

const LOCAL_STORAGE_KEY = 'physix_user_progress_v1';
const DEFAULT_PROGRESS: UserProgress = {
  completedPracticeIds: [],
  quizScores: {},
  dailyStreak: 1,
  lastActiveDate: new Date().toDateString(),
  lastChapterId: 'electrostatics',
  favorites: {
    chapterIds: ['electrostatics'],
    formulaIds: ['coulombs_law']
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedFormula, setSelectedFormula] = useState<Formula | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('physix_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // User progress state
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as UserProgress;
        if (!parsed.favorites) {
          parsed.favorites = { chapterIds: [], formulaIds: [] };
        }
        return parsed;
      } catch (e) {
        return DEFAULT_PROGRESS;
      }
    }
    return DEFAULT_PROGRESS;
  });

  // Update HTML body theme class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('physix_theme', theme);
  }, [theme]);

  // Save progress to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Momentum Smooth Scroll (Lenis) with GSAP ScrollTrigger Integration
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Sync Lenis RAF with GSAP ticker
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Top hairline scroll progress bar integration
    const progressTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${self.progress})`;
        }
      },
    });

    // Scroll reveal triggers for elements with .scroll-reveal
    const refreshScrollReveals = () => {
      const revealElements = document.querySelectorAll('.scroll-reveal:not(.is-revealed)');
      revealElements.forEach((el, index) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          onEnter: () => {
            setTimeout(() => {
              el.classList.add('is-revealed');
            }, (index % 4) * 80);
          },
          once: true,
        });
      });
    };

    const revealTimer = setTimeout(refreshScrollReveals, 100);

    return () => {
      clearTimeout(revealTimer);
      progressTrigger.kill();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [activeTab, selectedChapterId, selectedFormula]);

  // When active tab or selected item changes, smoothly reset scroll and refresh ScrollTrigger
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 50);
    return () => clearTimeout(timer);
  }, [activeTab, selectedChapterId, selectedFormula]);

  // Handler for bookmarked chapters
  const toggleFavoriteChapter = (chapterId: string) => {
    setProgress(prev => {
      const chapterIds = [...prev.favorites.chapterIds];
      const idx = chapterIds.indexOf(chapterId);
      if (idx > -1) {
        chapterIds.splice(idx, 1);
      } else {
        chapterIds.push(chapterId);
      }
      return {
        ...prev,
        favorites: {
          ...prev.favorites,
          chapterIds
        }
      };
    });
  };

  // Handler for tracked chapter/concept learning
  const handleTrackChapterProgress = (chapterId: string) => {
    setProgress(prev => ({
      ...prev,
      lastChapterId: chapterId,
      lastActiveDate: new Date().toDateString()
    }));
  };

  // Handler for correct answers in Practice Challenges
  const handleAnswerCorrect = (questionId: string, chapterId: string) => {
    setProgress(prev => {
      const completedPracticeIds = [...prev.completedPracticeIds];
      if (!completedPracticeIds.includes(questionId)) {
        completedPracticeIds.push(questionId);
      }

      const chapterScore = prev.quizScores[chapterId] || 0;
      const updatedScores = {
        ...prev.quizScores,
        [chapterId]: chapterScore + 10
      };

      return {
        ...prev,
        completedPracticeIds,
        quizScores: updatedScores,
        lastActiveDate: new Date().toDateString()
      };
    });
  };

  // Reset progress study log
  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    setSelectedChapterId(null);
    setSelectedFormula(null);
    setActiveTab('dashboard');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab, selectedChapterId, selectedFormula]);

  return (
    <div className="min-h-screen bg-[#04070c] text-slate-100 font-sans flex flex-col transition-colors duration-200 overflow-x-hidden selection:bg-sky-500/20 selection:text-sky-300 relative">
      
      {/* Hairline Cyan Progress Bar Linked to Scroll Progress */}
      <div 
        ref={progressBarRef}
        id="scroll-progress-bar"
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-[#00d2ff] to-cyan-300 z-50 origin-left scale-x-0 pointer-events-none shadow-[0_0_12px_rgba(0,210,255,0.7)]" 
      />

      {/* Cosmic Particle Cursor Overlay Canvas */}
      <ParticleCursor />

      {/* 3D WebGL Fixed Background Scene */}
      <Background3D theme={theme} />

      {/* Foreground Interactive Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Minimal Horizontal Navigation */}
        <WebsiteHeader 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'chapters') setSelectedChapterId(null);
          }} 
          theme={theme}
          setTheme={setTheme}
          favoritesCount={progress.favorites.chapterIds.length}
          onOpenSearch={() => setSearchModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1 w-full">
        {activeTab === 'dashboard' ? (
          <>
            <div className="relative z-[1001] w-full">
              <KayakHeaderNocta />
            </div>
            <Dashboard 
              setActiveTab={setActiveTab}
              setSelectedChapterId={setSelectedChapterId}
              completedCount={progress.completedPracticeIds.length}
              favoritesCount={progress.favorites.chapterIds.length}
              lastChapterId={progress.lastChapterId}
              onSelectFormula={setSelectedFormula}
            />
          </>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
            {activeTab === 'chapters' && (
              <ChapterView 
                selectedChapterId={selectedChapterId}
                setSelectedChapterId={setSelectedChapterId}
                favorites={progress.favorites.chapterIds}
                toggleFavoriteChapter={toggleFavoriteChapter}
                onTrackChapterProgress={handleTrackChapterProgress}
              />
            )}

            {activeTab === 'calculator' && (
              <CalculatorView 
                selectedFormula={selectedFormula}
                setSelectedFormula={setSelectedFormula}
              />
            )}

            {activeTab === 'practice' && (
              <PracticeView 
                completedQuestionIds={progress.completedPracticeIds}
                quizScores={progress.quizScores}
                onAnswerCorrect={handleAnswerCorrect}
              />
            )}

            {activeTab === 'flashcards' && (
              <FlashcardsView />
            )}

            {activeTab === 'lab' && (
              <LabView />
            )}

            {activeTab === 'favorites' && (
              <FavoritesView 
                favorites={progress.favorites}
                toggleFavoriteChapter={toggleFavoriteChapter}
                setActiveTab={setActiveTab}
                setSelectedChapterId={setSelectedChapterId}
                onSelectFormula={setSelectedFormula}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView 
                theme={theme}
                setTheme={setTheme}
                onResetProgress={handleResetProgress}
                completedCount={progress.completedPracticeIds.length}
              />
            )}
          </div>
        )}
      </main>

      {/* Global Command Search Palette */}
      <CommandSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        setActiveTab={setActiveTab}
        setSelectedChapterId={setSelectedChapterId}
        onSelectFormula={setSelectedFormula}
      />

      {/* Global Footer (rendered on secondary modules) */}
      {activeTab !== 'dashboard' && <WebsiteFooter setActiveTab={setActiveTab} />}

      {/* Fixed Viewport Editorial Chrome */}
      <div 
        id="chrome-bottom-left"
        className="fixed z-20 bottom-[28px] left-[36px] tracking-[0.22em] text-[11px] font-mono text-slate-500 uppercase select-none pointer-events-none hidden sm:block"
      >
        SCROLL DOWN TO DISCOVER ↓
      </div>
      </div>
    </div>
  );
}
