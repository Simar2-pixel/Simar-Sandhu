import React, { useState, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MathDisplay } from './MathDisplay';
import { MathSymbol } from './MathSymbol';
import { Sparkles, Sliders, ArrowRight, RotateCcw, Zap, Compass } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { Formula } from '../types';
import AppleSlider from './AppleSlider';

export interface ExhibitFormulaConfig {
  id: string;
  name: string;
  topic: string;
  unitTitle: string;
  latexEquation: string;
  description: string;
  symbols: Array<{
    symbol: string;
    name: string;
    value?: string;
    unit: string;
    color?: 'cyan' | 'violet' | 'rose' | 'amber' | 'emerald';
  }>;
  slider1: {
    key: string;
    label: string;
    min: number;
    max: number;
    step: number;
    defaultVal: number;
    unit: string;
  };
  slider2: {
    key: string;
    label: string;
    min: number;
    max: number;
    step: number;
    defaultVal: number;
    unit: string;
  };
  compute: (val1: number, val2: number) => {
    outputLabel: string;
    outputValue: number;
    outputUnit: string;
    vectorMagnitude: number; // 0 to 1 scale for vector arrow
    isRepulsive?: boolean;
    explanation: string;
  };
}

export const HERO_EXHIBITS: ExhibitFormulaConfig[] = [
  {
    id: 'coulombs_law',
    name: "Coulomb's Law of Electrostatic Force",
    topic: 'Electrostatics',
    unitTitle: 'UNIT 01: ELECTROSTATICS',
    latexEquation: 'F = \\frac{1}{4\\pi\\varepsilon_0} \\frac{|q_1 q_2|}{r^2}',
    description: 'The fundamental law quantifying the electrostatic attraction or repulsion between two stationary point charges in vacuum.',
    symbols: [
      { symbol: 'F', name: 'Electrostatic Force', unit: 'N', color: 'rose' },
      { symbol: '\\varepsilon_0', name: 'Permittivity of Free Space', value: '8.854 × 10⁻¹²', unit: 'F/m', color: 'cyan' },
      { symbol: 'q_1', name: 'Primary Point Charge', unit: 'C', color: 'violet' },
      { symbol: 'q_2', name: 'Secondary Point Charge', unit: 'C', color: 'violet' },
      { symbol: 'r', name: 'Separation Distance', unit: 'm', color: 'cyan' },
    ],
    slider1: {
      key: 'q1',
      label: 'Charge Magnitude (q₁)',
      min: 1,
      max: 20,
      step: 0.5,
      defaultVal: 5,
      unit: 'μC',
    },
    slider2: {
      key: 'r',
      label: 'Separation Distance (r)',
      min: 0.2,
      max: 5.0,
      step: 0.1,
      defaultVal: 1.5,
      unit: 'm',
    },
    compute: (q1, r) => {
      const k = 8.98755e9;
      const qVal = q1 * 1e-6; // microCoulombs
      const q2Val = 5 * 1e-6;
      const force = (k * qVal * q2Val) / (r * r);
      // Normalized vector magnitude for visual render
      const maxForce = (k * 20e-6 * 5e-6) / (0.2 * 0.2); // ~22.46 N
      const normMag = Math.min(1.0, Math.max(0.08, force / maxForce));
      return {
        outputLabel: 'Electrostatic Force (F)',
        outputValue: force,
        outputUnit: 'N',
        vectorMagnitude: normMag,
        isRepulsive: true,
        explanation: `At distance r = ${r.toFixed(2)} m, force scales inversely with r² (F ∝ 1/r² = ${(1 / (r * r)).toFixed(3)} m⁻²).`,
      };
    },
  },
  {
    id: 'gravitation_comparison',
    name: "Newton's Universal Law of Gravitation",
    topic: 'Classical Field Dynamics',
    unitTitle: 'COMPARATIVE ASTROPHYSICS',
    latexEquation: 'F_g = G \\frac{m_1 m_2}{r^2}',
    description: 'Universal gravitational attractive coupling between two planetary mass centers across curved spacetime.',
    symbols: [
      { symbol: 'F_g', name: 'Gravitational Attraction Force', unit: 'N', color: 'cyan' },
      { symbol: 'G', name: 'Gravitational Constant', value: '6.674 × 10⁻¹¹', unit: 'N·m²/kg²', color: 'amber' },
      { symbol: 'm_1', name: 'Mass of Primary Body', unit: 'kg', color: 'violet' },
      { symbol: 'm_2', name: 'Mass of Secondary Body', unit: 'kg', color: 'violet' },
      { symbol: 'r', name: 'Radial Separation', unit: 'm', color: 'cyan' },
    ],
    slider1: {
      key: 'm1',
      label: 'Body Mass (m₁ × 10²⁴)',
      min: 1,
      max: 50,
      step: 1,
      defaultVal: 6, // Earth mass ~ 5.97
      unit: 'kg (10²⁴)',
    },
    slider2: {
      key: 'r',
      label: 'Orbital Radius (r × 10⁶)',
      min: 2,
      max: 20,
      step: 0.5,
      defaultVal: 6.4,
      unit: 'm (10⁶)',
    },
    compute: (m1, r) => {
      const G = 6.6743e-11;
      const m1Val = m1 * 1e24;
      const m2Val = 1000; // 1000 kg satellite
      const rVal = r * 1e6;
      const force = (G * m1Val * m2Val) / (rVal * rVal);
      const maxF = (G * 50e24 * 1000) / (2e6 * 2e6);
      return {
        outputLabel: 'Orbital Gravitational Force',
        outputValue: force,
        outputUnit: 'N',
        vectorMagnitude: Math.min(1.0, Math.max(0.08, force / maxF)),
        isRepulsive: false,
        explanation: `Satellite experiences central centripetal pull toward planetary center of mass.`,
      };
    },
  },
  {
    id: 'drift_velocity_exhibit',
    name: 'Conductor Current & Drift Velocity Relation',
    topic: 'Current Electricity',
    unitTitle: 'UNIT 02: CURRENT ELECTRICITY',
    latexEquation: 'I = n A e v_d = n A e \\left( \\frac{e E}{m} \\tau \\right)',
    description: 'Macroscopic charge flow rate resulting from average micro-drift velocity of conduction electrons colliding in lattice.',
    symbols: [
      { symbol: 'I', name: 'Electric Current', unit: 'A', color: 'rose' },
      { symbol: 'n', name: 'Free Electron Density', value: '8.5 × 10²⁸', unit: 'm⁻³', color: 'violet' },
      { symbol: 'A', name: 'Cross-Sectional Area', unit: 'm²', color: 'cyan' },
      { symbol: 'e', name: 'Elementary Charge', value: '1.602 × 10⁻¹⁹', unit: 'C', color: 'amber' },
      { symbol: 'v_d', name: 'Electron Drift Velocity', unit: 'm/s', color: 'cyan' },
      { symbol: '\\tau', name: 'Relaxation Time', value: '2.5 × 10⁻¹⁴', unit: 's', color: 'violet' },
    ],
    slider1: {
      key: 'E',
      label: 'Electric Field Intensity (E)',
      min: 1,
      max: 50,
      step: 1,
      defaultVal: 15,
      unit: 'V/m',
    },
    slider2: {
      key: 'A',
      label: 'Conductor Area (A)',
      min: 0.5,
      max: 5.0,
      step: 0.1,
      defaultVal: 2.0,
      unit: 'mm²',
    },
    compute: (E, A) => {
      const e = 1.602e-19;
      const m = 9.109e-31;
      const n = 8.5e28;
      const tau = 2.5e-14;
      const vd = (e * E * tau) / m; // m/s
      const A_m2 = A * 1e-6;
      const current = n * A_m2 * e * vd;
      return {
        outputLabel: 'Drift Velocity (v_d)',
        outputValue: vd * 1e3, // mm/s
        outputUnit: 'mm/s',
        vectorMagnitude: Math.min(1.0, Math.max(0.08, E / 50)),
        isRepulsive: false,
        explanation: `Applied field of ${E} V/m accelerates electrons during relaxation interval τ, yielding total current I = ${current.toFixed(2)} A.`,
      };
    },
  },
];

export interface HeroFormulaExhibitProps {
  formula?: Formula;
}

export function HeroFormulaExhibit({ formula }: HeroFormulaExhibitProps = {}) {
  const [activeExhibitIndex, setActiveExhibitIndex] = useState(0);

  // If a formula is passed that matches one of our rich interactive models, switch to it
  useEffect(() => {
    if (formula) {
      const matchIdx = HERO_EXHIBITS.findIndex(ex => ex.id === formula.id || ex.name.toLowerCase() === formula.name.toLowerCase());
      if (matchIdx !== -1) {
        setActiveExhibitIndex(matchIdx);
        const ex = HERO_EXHIBITS[matchIdx];
        setVal1(ex.slider1.defaultVal);
        setVal2(ex.slider2.defaultVal);
      }
    }
  }, [formula]);

  const currentExhibit = HERO_EXHIBITS[activeExhibitIndex];

  const [val1, setVal1] = useState(currentExhibit.slider1.defaultVal);
  const [val2, setVal2] = useState(currentExhibit.slider2.defaultVal);

  const handleExhibitChange = (idx: number) => {
    setActiveExhibitIndex(idx);
    const ex = HERO_EXHIBITS[idx];
    setVal1(ex.slider1.defaultVal);
    setVal2(ex.slider2.defaultVal);
    audioEngine.playTactileClick(1500, 8);
  };

  const computed = currentExhibit.compute(val1, val2);

  // Vector arrow length mapping
  const vectorPixelLen = 40 + computed.vectorMagnitude * 140;
  const vectorThickness = 2 + computed.vectorMagnitude * 4;

  const slider1Id = useId();
  const slider2Id = useId();

  return (
    <div className="w-full relative rounded-3xl bg-[#030712]/90 border border-white/[0.08] backdrop-blur-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.8)]">
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d2ff]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#a855f7]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Editorial Ribbon */}
      <div className="px-6 sm:px-10 py-5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4 bg-white/[0.02]">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse" />
          <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#00d2ff] uppercase">
            // MUSEUM-GRADE EQUATION EXHIBIT
          </span>
        </div>

        {/* Tab selection */}
        <div className="flex items-center space-x-1 p-1 rounded-xl bg-black/50 border border-white/[0.06]">
          {HERO_EXHIBITS.map((ex, idx) => (
            <button
              key={ex.id}
              onClick={() => handleExhibitChange(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                activeExhibitIndex === idx
                  ? 'bg-white/10 text-white font-bold border border-white/20 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {ex.topic}
            </button>
          ))}
        </div>
      </div>

      {/* HERO EQUATION STAGE: MASSIVE EDITORIAL BREATHING ROOM (Min 80px vertical padding) */}
      <div className="py-20 sm:py-24 px-6 sm:px-12 flex flex-col items-center justify-center text-center relative border-b border-white/[0.06]">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300 uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
          <span>{currentExhibit.unitTitle}</span>
        </div>

        <h3 className="text-xl sm:text-3xl font-black text-white font-display tracking-tight uppercase max-w-2xl">
          {currentExhibit.name}
        </h3>

        {/* The Equation Artifact Display */}
        <div className="mt-8 mb-4 p-8 sm:p-12 rounded-3xl bg-[#020408]/80 border border-white/[0.1] shadow-[0_0_50px_rgba(0,210,255,0.08)] max-w-3xl w-full overflow-x-auto text-2xl sm:text-4xl text-white">
          <MathDisplay math={currentExhibit.latexEquation} block />
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed font-light">
          {currentExhibit.description}
        </p>

        {/* Interactive Symbol Chips Ribbon */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-2xl">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mr-1">
            HOVER SYMBOLS:
          </span>
          {currentExhibit.symbols.map((s) => (
            <MathSymbol
              key={s.symbol}
              symbol={s.symbol}
              name={s.name}
              value={s.value}
              unit={s.unit}
              color={s.color || 'cyan'}
              className="px-2 py-1 bg-white/[0.03] border border-white/[0.06] rounded-lg text-xs"
            />
          ))}
        </div>
      </div>

      {/* DUAL MICRO-SLIDERS & DYNAMIC VECTOR SCALING CANVAS */}
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#020408]/60">
        
        {/* Left Side: Dual Slider Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#00d2ff]" />
              <span>LIVE VARIABLE CONTROLS</span>
            </span>
            <button
              onClick={() => {
                setVal1(currentExhibit.slider1.defaultVal);
                setVal2(currentExhibit.slider2.defaultVal);
                audioEngine.playTactileClick(1100, 5);
              }}
              className="text-[11px] font-mono text-slate-400 hover:text-[#00d2ff] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Slider 1 */}
          <AppleSlider
            id={slider1Id}
            title={currentExhibit.slider1.label}
            value={val1}
            min={currentExhibit.slider1.min}
            max={currentExhibit.slider1.max}
            step={currentExhibit.slider1.step}
            unit={currentExhibit.slider1.unit}
            onChange={(newVal) => {
              setVal1(newVal);
              audioEngine.playTactileClick(1200 + newVal * 10, 3);
            }}
            maxWidth="100%"
          />

          {/* Slider 2 */}
          <AppleSlider
            id={slider2Id}
            title={currentExhibit.slider2.label}
            value={val2}
            min={currentExhibit.slider2.min}
            max={currentExhibit.slider2.max}
            step={currentExhibit.slider2.step}
            unit={currentExhibit.slider2.unit}
            onChange={(newVal) => {
              setVal2(newVal);
              audioEngine.playTactileClick(1000 + newVal * 20, 3);
            }}
            maxWidth="100%"
          />

          {/* Live Computed Value Box */}
          <div className="p-4 rounded-2xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 space-y-1.5">
            <div className="text-[10px] font-mono text-[#00d2ff] uppercase font-bold tracking-wider">
              {computed.outputLabel}:
            </div>
            <div className="text-2xl sm:text-3xl font-mono font-black text-white">
              {computed.outputValue < 0.001
                ? computed.outputValue.toExponential(4)
                : computed.outputValue.toFixed(3)}{' '}
              <span className="text-sm font-normal text-slate-300">{computed.outputUnit}</span>
            </div>
            <p className="text-[11px] text-slate-300 pt-1 border-t border-[#00d2ff]/20">
              {computed.explanation}
            </p>
          </div>
        </div>

        {/* Right Side: Dynamic Vector Scaling & Spacetime Canvas (7 cols) */}
        <div className="lg:col-span-7 h-72 sm:h-80 rounded-2xl bg-[#030712] border border-white/[0.08] relative overflow-hidden flex items-center justify-center p-6">
          
          {/* Subtle Coordinate Grid Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

          {/* Center Spacetime Tension Ring */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute w-44 h-44 rounded-full border border-dashed border-[#00d2ff]/20 pointer-events-none"
          />

          {/* Dynamic Interactive Vector Diagram */}
          <div className="relative z-10 w-full flex items-center justify-center">
            {/* Primary Source Particle */}
            <div className="flex flex-col items-center">
              <div 
                className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00d2ff] to-sky-600 flex items-center justify-center text-slate-950 font-mono font-bold text-xs shadow-[0_0_20px_rgba(0,210,255,0.6)]"
              >
                +q₁
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-1.5">{val1}</span>
            </div>

            {/* Force Vector Arrow (Left pointing or right pointing depending on nature) */}
            <div className="relative flex items-center mx-6 sm:mx-10" style={{ width: `${Math.max(80, val2 * 35)}px` }}>
              {/* Distance Line */}
              <div className="w-full h-[1px] bg-slate-700 border-t border-dashed border-slate-500" />
              
              {/* Force Vector Glow Bar */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-150 rounded-full"
                style={{
                  width: `${vectorPixelLen}px`,
                  height: `${vectorThickness}px`,
                  background: computed.isRepulsive
                    ? 'linear-gradient(90deg, #f43f5e, #00d2ff)'
                    : 'linear-gradient(90deg, #00d2ff, #a855f7)',
                  boxShadow: computed.isRepulsive
                    ? '0 0 16px rgba(244,63,94,0.6)'
                    : '0 0 16px rgba(0,210,255,0.6)',
                }}
              />

              {/* Distance Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#030712] px-2 py-0.5 rounded border border-white/20 text-[10px] font-mono text-[#00d2ff] whitespace-nowrap shadow-lg">
                r = {val2} {currentExhibit.slider2.unit}
              </div>
            </div>

            {/* Target Particle */}
            <div className="flex flex-col items-center">
              <div 
                className="w-12 h-12 rounded-full bg-gradient-to-br from-[#a855f7] to-indigo-600 flex items-center justify-center text-white font-mono font-bold text-xs shadow-[0_0_20px_rgba(168,85,247,0.6)]"
              >
                {computed.isRepulsive ? '+q₂' : 'm₂'}
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-1.5">Target</span>
            </div>
          </div>

          {/* Dynamic Vector Stats HUD */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-slate-400 bg-black/60 px-3 py-1.5 rounded-xl border border-white/[0.06] backdrop-blur-md">
            <span>VECTOR SCALE: {(computed.vectorMagnitude * 100).toFixed(0)}%</span>
            <span className="text-[#00d2ff]">STATE: {computed.isRepulsive ? 'REPULSIVE FIELD' : 'CENTRAL ATTRACTIVE'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
