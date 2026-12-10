import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Search, 
  User, 
  Star, 
  ArrowDown, 
  ArrowRight,
  Beaker, 
  Calculator, 
  Sparkles, 
  Layers, 
  Check,
  Zap,
  Cpu,
  Compass,
  ShieldCheck,
  Trophy,
  Brain,
  Atom,
  HelpCircle,
  BarChart3,
  Bookmark
} from 'lucide-react';
import { Formula, ActiveTab } from '../types';
import { formulas } from '../data/physicsData';
import FormulaOfTheDay from './FormulaOfTheDay';
import { StudyHabitsTracker } from './StudyHabitsTracker';
import CurriculumModal from './CurriculumModal';
import AppleSlider from './AppleSlider';

interface DashboardProps {
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedChapterId: (id: string | null) => void;
  completedCount: number;
  favoritesCount: number;
  lastChapterId?: string;
  onSelectFormula: (formula: Formula) => void;
}

export default function Dashboard({
  setActiveTab,
  setSelectedChapterId,
  completedCount,
  favoritesCount,
  onSelectFormula,
}: DashboardProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Interactive Solver State (Energy Stored in a Capacitor)
  const [capacitance, setCapacitance] = useState(20);
  const [voltage, setVoltage] = useState(100);
  const [isCurriculumModalOpen, setIsCurriculumModalOpen] = useState(false);
  const calculatedEnergy = 0.5 * Number(capacitance) * Math.pow(Number(voltage), 2);

  // Optimized Scroll Tracker for 3D Background Parallax
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const currentProgress = window.scrollY / (totalHeight || 1);
          setScrollProgress(Math.min(Math.max(currentProgress, 0), 1));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // High-Performance Intersection Observer for Scroll-Forming Engine
  useEffect(() => {
    const animatedElements = document.querySelectorAll('.card-cell, .full-width-block');
    if (!animatedElements.length) return;

    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-formed');
          observer.unobserve(entry.target); // Animates cleanly once
        }
      });
    }, {
      root: null,
      threshold: 0.1, // Smoothly fires when 10% of element is visible
      rootMargin: "0px 0px -30px 0px"
    });

    animatedElements.forEach(el => scrollObserver.observe(el));

    return () => {
      scrollObserver.disconnect();
    };
  }, []);

  const handleExploreCurriculum = (chapterId?: string) => {
    setSelectedChapterId(chapterId || null);
    setActiveTab('chapters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnterLab = (experimentType?: string) => {
    setActiveTab('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFullSolver = () => {
    const capacitorFormula = formulas.find(f => f.id === 'ch2_energy_capacitor') || formulas[0];
    onSelectFormula(capacitorFormula);
    setActiveTab('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="relative w-full bg-[#0b0c10] text-slate-100 font-sans select-none overflow-x-hidden">
      
      {/* SCROLL-FORMING INTERACTION ENGINE & LIQUID GLASS 3D STYLING */}
      <style>{`
        .hardware-accelerated {
          will-change: transform, opacity;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        /* --- Master Dashboard Layout Styles --- */
        .section-header {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: #4ed5e2;
          margin-bottom: 16px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .card-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .card-grid {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
          }
        }

        /* --- Full Width Layout Block --- */
        .full-width-block {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 32px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          opacity: 0;
          transform: scale(0.95) translateY(30px);
          will-change: opacity, transform;
          transition: opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
        }

        .full-width-block:hover {
          border-color: rgba(78, 213, 226, 0.35);
        }

        .full-width-block.is-formed {
          opacity: 1;
          transform: scale(1) translateY(0);
        }

        /* --- Card / Cell Styling --- */
        .card-cell {
          /* VISUAL TEXT CONTRAST UPGRADE */
          background: rgba(10, 11, 14, 0.75) !important; 
          backdrop-filter: blur(8px);                    
          -webkit-backdrop-filter: blur(8px);
          /* Premium gradient-mimicking stroke */
          border-top: 1px solid rgba(255, 255, 255, 0.12) !important;
          border-left: 1px solid rgba(255, 255, 255, 0.12) !important;
          border-bottom: 1px solid rgba(0, 0, 0, 0.4) !important;
          border-right: 1px solid rgba(0, 0, 0, 0.4) !important;
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important;
          border-radius: 14px;
          padding: 24px;
          
          /* SCROLL-FORMING INTERACTION ENGINE & HOVER TRANSITION */
          opacity: 0; 
          transform: scale(0.9) translateY(30px);
          will-change: opacity, transform;
          transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .card-cell:hover {
          border-color: rgba(78, 213, 226, 0.3) !important; /* Elegant cyan edge highlight */
          background: rgba(15, 17, 23, 0.80) !important;    /* Becomes slightly more solid */
          box-shadow: 0 0 25px rgba(78, 213, 226, 0.08);    /* Deep, soft neon throw behind the card */
        }

        .card-cell.is-formed {
          opacity: 1;
          transform: scale(1) translateY(0);
        }

        /* Ensure text elements inside cells are explicitly brightened for contrast */
        .card-cell h3 {
          background: linear-gradient(180deg, #ffffff 0%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 600;
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important;
        }

        .card-cell p {
          color: #cbd5e1 !important; 
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important;
        }

        /* Scientific Constant Layout Presentation */
        .math-render-block {
          display: block;
          margin-top: 12px;
          padding: 4px 0;
          font-size: 1.15rem;
          color: #4ed5e2 !important;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }

        /* Make category tags ultra-clean */
        .section-header {
          letter-spacing: 3px !important;
          font-size: 0.75rem !important;
          font-weight: 700;
          opacity: 0.85;
        }

        /* Target your bottom links/arrows (e.g., your EXPLORE MODULE text) */
        .card-cell a, .card-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #4ed5e2 !important; /* Your signature cyan tone */
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        /* Make the arrow element smoothly responsive to the mouse */
        .card-cell a::after, .card-link::after {
          content: "→";
          display: inline-block;
          transition: transform 0.25s cubic-bezier(0.25, 1, 0.5, 1);
          transform: translateX(0);
        }

        /* THE PREMIUM ACTION: When you hover over the card, the arrow slides right slightly */
        .card-cell:hover a::after, .card-cell:hover .card-link::after {
          transform: translateX(5px); /* Smooth micro-slide */
          color: #ffffff !important;   /* Brightens to draw focus */
        }

        .launch-solver-btn {
          background: rgba(255, 255, 255, 0.08) !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          color: #ffffff !important;
          backdrop-filter: blur(10px);
          transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .launch-solver-btn:hover {
          background: rgba(78, 213, 226, 0.15) !important; /* Soft cyan tint absorption */
          border-color: #4ed5e2 !important;
          box-shadow: 0 0 20px rgba(78, 213, 226, 0.2);
        }

        .scroll-indicator-line {
          width: 1px;
          height: 50px;
          background: linear-gradient(to bottom, #4ed5e2, transparent);
          margin: 20px auto 0 auto;
          animation: pulseScroll 2s infinite ease-in-out;
        }

        @keyframes pulseScroll {
          0% { transform: scaleY(0.4); opacity: 0.3; transform-origin: top; }
          50% { transform: scaleY(1); opacity: 1; transform-origin: top; }
          100% { transform: scaleY(0.4); opacity: 0.3; transform-origin: bottom; }
        }

        /* Card 1 loads instantly */
        .card-grid .card-cell:nth-child(1) { transition-delay: 0ms; }
        /* Card 2 delays slightly */
        .card-grid .card-cell:nth-child(2) { transition-delay: 75ms; }
        /* Card 3 delays a bit more */
        .card-grid .card-cell:nth-child(3) { transition-delay: 150ms; }

        /* --- Accessibility: Reduced Motion --- */
        @media (prefers-reduced-motion: reduce) {
          .card-cell, .full-width-block {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }

        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #0b0c10; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
      `}</style>

      {/* FIXED 3D BACKGROUND LAYER */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden hardware-accelerated">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover hardware-accelerated"
          style={{
            transform: `scale(${1 + scrollProgress * 0.12}) translateY(${scrollProgress * -30}px)`,
            filter: `brightness(${1 - scrollProgress * 0.25})`
          }}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4"
        />

        <div 
          className="absolute inset-0 z-1 backdrop-blur-md hardware-accelerated"
          style={{
            opacity: Math.max(0.35, 1 - scrollProgress * 0.4),
            maskImage: 'linear-gradient(to top, black 0%, transparent 70%)',
            WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 70%)'
          }}
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/20 via-transparent to-[#0b0c10]" />
      </div>

      {/* --- DASHBOARD MASTER CONTAINER: max-w-[1100px] gap-12 (48px) --- */}
      <div className="relative z-10 w-full max-w-[1100px] mx-auto flex flex-col gap-12 pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6">
        
        {/* ========================================================================= */}
        {/* HERO STAGE                                                                */}
        {/* ========================================================================= */}
        <section id="overview" className="min-h-[65vh] sm:min-h-[75vh] flex flex-col justify-center">
          <div className="card-cell flex flex-col lg:flex-row lg:items-end justify-between gap-6 w-full hardware-accelerated">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-3 text-[11px] sm:text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1.5 text-[#4ed5e2]">
                  <Star size={13} className="fill-[#4ed5e2] text-[#4ed5e2]" /> 
                  ISC CLASS XII PHYSICS
                </span>
                <span>•</span>
                <span>9 CORE UNITS</span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-[0.04em] uppercase mb-3 leading-tight">
                Step Through. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#4ed5e2]">Work Smarter.</span>
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-slate-300 mb-6 max-w-lg font-light leading-relaxed">
                A high-precision computational physics platform built for ISC students, combining rigorous derivations, real-time interactive solver variables, and cosmic visual depth.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button 
                  onClick={() => scrollToSection('solver')} 
                  className="launch-solver-btn flex items-center gap-2 rounded-full text-xs font-mono font-medium tracking-widest px-6 py-3 cursor-pointer"
                >
                  <Play size={13} className="fill-current" />
                  <span>LAUNCH SOLVER</span>
                </button>
                <button 
                  onClick={() => handleExploreCurriculum()} 
                  className="rounded-full text-xs font-mono tracking-widest bg-white/[0.04] border border-white/10 px-6 py-3 text-slate-200 hover:text-white hover:border-[#4ed5e2]/40 transition-all cursor-pointer"
                >
                  EXPLORE CURRICULUM
                </button>
              </div>
            </div>

            <button 
              onClick={() => scrollToSection('solver')}
              className="hidden lg:flex flex-col items-center gap-2 text-slate-400 font-mono text-[10px] tracking-widest hover:text-[#4ed5e2] transition-colors cursor-pointer"
            >
              <span>SCROLL TO FORM & ASSEMBLE</span>
              <ArrowDown size={14} className="text-[#4ed5e2]" />
              <div className="scroll-indicator-line" />
            </button>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 1: MODULES (TOP)                                                  */}
        {/* ========================================================================= */}
        <section id="modules">
          <div className="section-header">
            <Layers size={15} />
            <span>Explore Modules</span>
          </div>
          <div className="card-grid">
            <div 
              onClick={() => handleExploreCurriculum('ch1_electric_charges')}
              className="card-cell cursor-pointer group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-[11px] font-mono text-[#4ed5e2] mb-1.5 group-hover:tracking-wider transition-all">UNIT 01</div>
              <h3 className="text-base sm:text-lg font-medium text-white mb-2 group-hover:text-[#4ed5e2] transition-colors">Electric Charges</h3>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                Coulomb's law, electric field structures, and potential fields.
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] font-mono text-[#4ed5e2]">
                <span>EXPLORE MODULE</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            <div 
              onClick={() => handleExploreCurriculum('ch3_current_electricity')}
              className="card-cell cursor-pointer group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-[11px] font-mono text-[#4ed5e2] mb-1.5 group-hover:tracking-wider transition-all">UNIT 02</div>
              <h3 className="text-base sm:text-lg font-medium text-white mb-2 group-hover:text-[#4ed5e2] transition-colors">Ohm's Law</h3>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                Kirchhoff's matrix configurations, potentiometer networks, and drift vectors.
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] font-mono text-[#4ed5e2]">
                <span>EXPLORE MODULE</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            <div 
              onClick={() => handleExploreCurriculum('ch4_moving_charges_magnetism')}
              className="card-cell cursor-pointer group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-[11px] font-mono text-[#4ed5e2] mb-1.5 group-hover:tracking-wider transition-all">UNIT 03</div>
              <h3 className="text-base sm:text-lg font-medium text-white mb-2 group-hover:text-[#4ed5e2] transition-colors">Biot-Savart Law</h3>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                Ampere's circuital framework and moving coil galvanometer physics.
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] font-mono text-[#4ed5e2]">
                <span>EXPLORE MODULE</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION: FORMULA OF THE DAY (ANIMATED VISUALIZATION)                      */}
        {/* ========================================================================= */}
        <FormulaOfTheDay 
          onSelectFormula={onSelectFormula}
          setActiveTab={setActiveTab}
          setSelectedChapterId={setSelectedChapterId}
        />

        {/* ========================================================================= */}
        {/* SECTION: DAILY STUDY PROTOCOL // DAYFORM TRACKER                          */}
        {/* ========================================================================= */}
        <StudyHabitsTracker 
          onExploreModule={(id) => handleExploreCurriculum(id)}
        />

        {/* ========================================================================= */}
        {/* INTERACTIVE FORMULA SOLVER ENGINE                                         */}
        {/* ========================================================================= */}
        <section id="solver">
          <div className="section-header justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={15} />
              <span>Computational Engine // Live Solver</span>
            </div>
            <button
              onClick={handleOpenFullSolver}
              className="text-[11px] font-mono text-[#4ed5e2] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>OPEN FULL SOLVER</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="depth-solver-layout-wrapper">
            {/* Left Column: Formula Documentation */}
            <div className="depth-formula-card flex flex-col justify-between">
              <div>
                <span className="depth-card-tag">UNIT 1 // ELECTROSTATICS</span>
                <h2 className="depth-card-heading">Energy Stored in a Capacitor</h2>
                <p className="depth-card-desc">Real-time board calculation model tracking potential density state factors.</p>
                
                <div className="depth-math-display">
                  <span className="math-render-line font-mono text-cyan-300">U = ½ C V²</span>
                </div>
                
                <div className="depth-metrics-legend">
                  <div className="legend-row"><span>C = Capacitance</span><span>Farads (F)</span></div>
                  <div className="legend-row"><span>V = Potential Difference</span><span>Volts (V)</span></div>
                  <div className="legend-row"><span>U = Electrostatic Energy</span><span className="text-[#4ed5e2]">Joules (J)</span></div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>CISCE CLASS XII SYLLABUS</span>
                <span className="text-[#4ed5e2]">DERIVATION AVAILABLE</span>
              </div>
            </div>

            {/* Right Column: Variable Input Matrix */}
            <div className="depth-variables-card flex flex-col justify-between">
              <div>
                <span className="depth-card-tag">VARIABLE MATRIX // REAL-TIME CALCULATION</span>
                
                <div className="depth-matrix-workspace">
                  {/* Variable Slider 1: Capacitance */}
                  <div className="depth-slider-group">
                    <div className="depth-label-row">
                      <span className="v-name">Capacitance (C)</span>
                      <span className="v-badge" id="cDepthBadge">{capacitance.toFixed(2)} F</span>
                    </div>
                    <div className="depth-slider-track-container">
                      <div 
                        className="depth-slider-fill" 
                        id="cTrackFill"
                        style={{ width: `${((capacitance - 1) / (100 - 1)) * 100}%` }}
                      />
                      <input 
                        type="range" 
                        min="1" 
                        max="100" 
                        step="0.01" 
                        value={capacitance} 
                        onChange={(e) => setCapacitance(parseFloat(e.target.value))}
                        className="depth-hairline-input" 
                        id="cPhysicsInput"
                      />
                    </div>
                    <div className="depth-limits-row"><span>1 F</span><span>51 F</span><span>100 F</span></div>
                  </div>

                  {/* Variable Slider 2: Voltage */}
                  <div className="depth-slider-group">
                    <div className="depth-label-row">
                      <span className="v-name">Voltage (V)</span>
                      <span className="v-badge" id="vDepthBadge">{voltage.toFixed(2)} V</span>
                    </div>
                    <div className="depth-slider-track-container">
                      <div 
                        className="depth-slider-fill" 
                        id="vTrackFill"
                        style={{ width: `${((voltage - 1) / (500 - 1)) * 100}%` }}
                      />
                      <input 
                        type="range" 
                        min="1" 
                        max="500" 
                        step="0.01" 
                        value={voltage} 
                        onChange={(e) => setVoltage(parseFloat(e.target.value))}
                        className="depth-hairline-input" 
                        id="vPhysicsInput"
                      />
                    </div>
                    <div className="depth-limits-row"><span>1 V</span><span>251 V</span><span>500 V</span></div>
                  </div>
                </div>
              </div>

              {/* Total Computed Calculation Output */}
              <div className="depth-output-box">
                <div className="output-label">COMPUTED ENERGY (U)</div>
                <div className="output-value-row">
                  <span className="output-number" id="energyDepthNumber">{calculatedEnergy.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <span className="output-unit">Joules (J)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: ABOUT / SITE OVERVIEW (FULL-WIDTH LAYOUT BLOCK)                */}
        {/* ========================================================================= */}
        <section className="full-width-block">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="text-[11px] font-mono text-[#4ed5e2] tracking-[2px] uppercase mb-2">PLATFORM ARCHITECTURE</div>
              <h2 className="text-2xl sm:text-3xl font-light text-white mb-3 tracking-tight">About Physix Web</h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
                Welcome to an immersive interactive simulator engineered for CISCE Class XII Physics. Our platform bridges theoretical foundational concepts with real-time computational models, helping students visualize vector operations, field geometries, and electrostatic distributions interactively.
              </p>
            </div>
            
            <div className="flex flex-wrap md:flex-col gap-3 shrink-0">
              <button
                onClick={() => setIsCurriculumModalOpen(true)}
                className="px-5 py-2.5 rounded-full bg-white text-slate-950 text-xs font-mono font-medium tracking-wider hover:bg-slate-200 transition-colors cursor-pointer"
              >
                CURRICULUM SPEC
              </button>
              <button
                onClick={() => handleEnterLab()}
                className="px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:border-[#4ed5e2]/40 transition-colors cursor-pointer"
              >
                VIRTUAL LAB BENCH
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3: CORE PLATFORM FEATURES                                         */}
        {/* ========================================================================= */}
        <section id="features">
          <div className="section-header">
            <Atom size={15} />
            <span>Platform Features</span>
          </div>
          <div className="card-grid">
            <div 
              onClick={() => handleEnterLab()}
              className="card-cell cursor-pointer group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">🔮</span>
                <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-[#4ed5e2] transition-colors">Virtual Labs</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                Execute live field calculations, modify circuit properties dynamically, and map data arrays instantly.
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] font-mono text-[#4ed5e2]">
                <span>LAUNCH SIMULATIONS</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            <div 
              onClick={() => { setActiveTab('practice'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="card-cell cursor-pointer group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">🏆</span>
                <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-[#4ed5e2] transition-colors">Concept Challenges</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                Test your structural derivation mechanics against real-time adaptive criteria questions.
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] font-mono text-[#4ed5e2]">
                <span>START CHALLENGES</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            <div 
              onClick={handleOpenFullSolver}
              className="card-cell cursor-pointer group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">⚡</span>
                <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-[#4ed5e2] transition-colors">Equation Solver</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                Input variables directly to break down multi-step quantum and physical state calculations cleanly.
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] font-mono text-[#4ed5e2]">
                <span>CALCULATE FORMULAS</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 4: REFERENCE DATA (BOTTOM)                                        */}
        {/* ========================================================================= */}
        <section id="constants">
          <div className="section-header">
            <ShieldCheck size={15} />
            <span>Reference Data // Physical Constants</span>
          </div>
          <div className="card-grid">
            <div className="card-cell hover:-translate-y-1 transition-transform duration-300">
              <h3 className="text-base font-medium text-white mb-1">Speed of Light</h3>
              <p className="text-xs text-slate-400 font-light">Vacuum wave propagation velocity profile matrix.</p>
              <span className="math-render-block" data-math="c = 3.00 \times 10^8 \text{ m/s}">
                c = 3.00 × 10⁸ m/s
              </span>
            </div>

            <div className="card-cell hover:-translate-y-1 transition-transform duration-300">
              <h3 className="text-base font-medium text-white mb-1">Planck Constant</h3>
              <p className="text-xs text-slate-400 font-light">Fundamental quantum scale coefficient limit configuration.</p>
              <span className="math-render-block" data-math="h = 6.626 \times 10^{-34} \text{ J}\cdot\text{s}">
                h = 6.626 × 10⁻³⁴ J·s
              </span>
            </div>

            <div className="card-cell hover:-translate-y-1 transition-transform duration-300">
              <h3 className="text-base font-medium text-white mb-1">Elementary Charge</h3>
              <p className="text-xs text-slate-400 font-light">Fundamental structural electrostatic quantum magnitude marker.</p>
              <span className="math-render-block" data-math="e = 1.602 \times 10^{-19} \text{ C}">
                e = 1.602 × 10⁻¹⁹ C
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* MINIMAL HOMEPAGE FOOTER                                                   */}
        {/* ========================================================================= */}
        <footer 
          id="section-footer"
          className="card-cell relative w-full flex flex-col justify-between py-10 sm:py-12 px-5 sm:px-8 border-t border-white/5 bg-[#04070c]/90 backdrop-blur-xl rounded-2xl"
        >
          <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8 text-left mb-8">
            
            {/* Brand Info */}
            <div>
              <div className="flex items-center space-x-2.5 mb-3">
                <div className="w-6 h-6 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center">
                  <span className="text-[#4ed5e2] font-mono font-bold text-xs">Φ</span>
                </div>
                <span className="text-xs font-mono font-semibold tracking-[0.25em] text-white uppercase">PHYSIX</span>
              </div>
              <p className="text-slate-400 text-xs font-mono leading-relaxed max-w-xs">
                Computational physics engine and 3D simulation laboratory aligned with CISCE Class XII specifications.
              </p>
            </div>

            {/* Column 2: Modules */}
            <div className="flex flex-col space-y-2">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-slate-500 mb-1">MODULES</span>
              <button onClick={() => handleExploreCurriculum()} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Curriculum Units</button>
              <button onClick={() => handleEnterLab()} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Virtual Lab Bench</button>
              <button onClick={() => { setActiveTab('practice'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Practice Arena</button>
              <button onClick={() => { setActiveTab('flashcards'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Flashcards Recall</button>
            </div>

            {/* Column 3: Syllabus Divisions */}
            <div className="flex flex-col space-y-2">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-slate-500 mb-1">SYLLABUS DIVISIONS</span>
              <button onClick={() => handleExploreCurriculum('ch1_electric_charges')} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Electrostatics & Capacitance</button>
              <button onClick={() => handleExploreCurriculum('ch4_moving_charges')} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Magnetism & EMI</button>
              <button onClick={() => handleExploreCurriculum('ch9_ray_optics')} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Optics & Wave Theory</button>
              <button onClick={() => handleExploreCurriculum('ch11_dual_nature')} className="text-slate-400 hover:text-white text-xs font-mono tracking-wider text-left transition-colors duration-200 cursor-pointer">Modern & Quantum Physics</button>
            </div>

            {/* Column 4: Fundamental Physical Constants */}
            <div className="flex flex-col space-y-2">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-slate-500 mb-1">PHYSICAL CONSTANTS</span>
              <div className="text-[11px] font-mono text-slate-400 flex justify-between py-0.5 border-b border-white/[0.04]">
                <span>Speed of Light (c)</span>
                <span className="text-[#4ed5e2]">3.00 × 10⁸ m/s</span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 flex justify-between py-0.5 border-b border-white/[0.04]">
                <span>Planck's Const (h)</span>
                <span className="text-[#4ed5e2]">6.626 × 10⁻³⁴ J·s</span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 flex justify-between py-0.5 border-b border-white/[0.04]">
                <span>Charge of Electron (e)</span>
                <span className="text-[#4ed5e2]">1.602 × 10⁻¹⁹ C</span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 flex justify-between py-0.5">
                <span>Permittivity (ε₀)</span>
                <span className="text-[#4ed5e2]">8.854 × 10⁻¹² F/m</span>
              </div>
            </div>

          </div>

          {/* Bottom Bar with Coordinates & Telemetry */}
          <div className="w-full pt-5 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-slate-500 gap-3">
            <span>&copy; {new Date().getFullYear()} PHYSIX • CISCE CLASS XII SPECIFICATION</span>
            <div className="flex items-center space-x-4">
              <span className="text-[#4ed5e2]/80">ISC XII CURRICULUM</span>
              <span>•</span>
              <span className="text-slate-300">CURATED BY SIMAR SANDHU</span>
            </div>
          </div>
        </footer>

      </div>

      <CurriculumModal
        isOpen={isCurriculumModalOpen}
        onClose={() => setIsCurriculumModalOpen(false)}
        setActiveTab={setActiveTab}
        setSelectedChapterId={setSelectedChapterId}
      />

    </div>
  );
}
