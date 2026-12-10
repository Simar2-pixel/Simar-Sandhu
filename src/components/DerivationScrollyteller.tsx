import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MathDisplay } from './MathDisplay';
import { MathSymbol } from './MathSymbol';
import { Derivation } from '../types';
import { 
  FileText, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Layers,
  ArrowDown
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface DerivationScrollytellerProps {
  derivation: Derivation;
  index?: number;
}

export function DerivationScrollyteller({ derivation, index = 0 }: DerivationScrollytellerProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const totalSteps = derivation.steps.length;

  const handleStepChange = (newIdx: number) => {
    if (newIdx >= 0 && newIdx < totalSteps) {
      setActiveStepIndex(newIdx);
      audioEngine.playTactileClick(1200 + newIdx * 80, 5);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="w-full rounded-3xl bg-[#030712]/90 border border-white/[0.08] backdrop-blur-2xl overflow-hidden shadow-2xl space-y-0 relative"
    >
      {/* Editorial Header Banner */}
      <div className="p-6 sm:p-8 border-b border-white/[0.08] bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/30 font-mono text-[10px] font-bold uppercase tracking-wider">
              DERIVATION {index + 1} // SCROLLYTELLING TIMELINE
            </span>
            {derivation.iscRequirement && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono text-[10px] font-bold uppercase">
                ISC SYLLABUS: {derivation.iscRequirement}
              </span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white font-display tracking-tight">
            {derivation.title}
          </h3>

          {derivation.statement && (
            <p className="text-xs sm:text-sm text-slate-300 italic font-light max-w-3xl">
              "{derivation.statement}"
            </p>
          )}
        </div>

        {/* Step Counter HUD & Stepper Controls */}
        <div className="flex items-center space-x-2 shrink-0 bg-black/60 p-1.5 rounded-2xl border border-white/[0.08]">
          <button
            onClick={() => handleStepChange(activeStepIndex - 1)}
            disabled={activeStepIndex === 0}
            className="p-2 rounded-xl bg-white/[0.04] text-slate-400 hover:text-white disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer"
            title="Previous Step"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-[#00d2ff] px-3">
            STEP {String(activeStepIndex + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
          </span>

          <button
            onClick={() => handleStepChange(activeStepIndex + 1)}
            disabled={activeStepIndex === totalSteps - 1}
            className="p-2 rounded-xl bg-white/[0.04] text-slate-400 hover:text-white disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer"
            title="Next Step"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Diagram & Assumptions Strip */}
      {(derivation.diagramNote || (derivation.assumptions && derivation.assumptions.length > 0)) && (
        <div className="p-5 sm:p-6 bg-[#020408]/80 border-b border-white/[0.06] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-light">
          {derivation.diagramNote && (
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#00d2ff] uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>GEOMETRIC / PHYSICAL SETUP</span>
              </span>
              <p className="text-slate-300 leading-relaxed">
                {derivation.diagramNote}
              </p>
            </div>
          )}

          {derivation.assumptions && derivation.assumptions.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>ASSUMPTIONS & CONDITIONS</span>
              </span>
              <ul className="list-disc pl-4 space-y-0.5 text-slate-300">
                {derivation.assumptions.map((assump, aIdx) => (
                  <li key={aIdx}>{assump}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Main Scrollytelling Derivation Timeline */}
      <div className="p-6 sm:p-10 space-y-4 bg-[#030712]">
        
        {/* Step Navigation Ribbon Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-white/[0.06]">
          {derivation.steps.map((_, sIdx) => {
            const isActive = activeStepIndex === sIdx;
            const isCompleted = activeStepIndex > sIdx;
            return (
              <button
                key={sIdx}
                onClick={() => handleStepChange(sIdx)}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/50 font-bold shadow-[0_0_12px_rgba(0,210,255,0.25)]'
                    : isCompleted
                    ? 'bg-white/[0.04] text-slate-300 border border-white/[0.08]'
                    : 'bg-transparent text-slate-400 hover:text-slate-300 hover:bg-white/[0.02]'
                }`}
              >
                {isCompleted ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : null}
                <span>Step {sIdx + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Sequential Steps List with Opacity Dimming (100% active, 30% inactive) */}
        <div className="space-y-4 pt-4">
          {derivation.steps.map((step, sIdx) => {
            const isActive = activeStepIndex === sIdx;
            return (
              <div
                key={sIdx}
                onClick={() => handleStepChange(sIdx)}
                className={`p-6 sm:p-8 rounded-2xl transition-all duration-500 cursor-pointer border ${
                  isActive
                    ? 'opacity-100 bg-[#080d1a] border-[#00d2ff]/50 shadow-[0_0_24px_rgba(0,210,255,0.12)] border-l-4 border-l-[#00d2ff]'
                    : 'opacity-30 hover:opacity-60 bg-white/[0.01] border-white/[0.04]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase ${
                        isActive ? 'bg-[#00d2ff]/15 text-[#00d2ff]' : 'bg-slate-800 text-slate-400'
                      }`}>
                        STEP {String(sIdx + 1).padStart(2, '0')}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          ACTIVE DERIVATION FOCUS
                        </span>
                      )}
                    </div>

                    <div className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                      {step.text}
                    </div>

                    {step.math && (
                      <div className="p-4 sm:p-5 rounded-2xl bg-[#020408] border border-white/[0.08] overflow-x-auto text-base sm:text-lg text-white">
                        <MathDisplay math={step.math} block />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Boxed Result Exhibit */}
        <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#00d2ff]/10 via-[#030712] to-[#a855f7]/10 border border-[#00d2ff]/40 shadow-[0_0_40px_rgba(0,210,255,0.15)] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#00d2ff] uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00d2ff]" />
              <span>FINAL GOVERNING MATHEMATICAL EXPRESSION:</span>
            </span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-bold uppercase">
              Q.E.D. // ISC PROVEN
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-[#020408] border border-[#00d2ff]/30 text-xl sm:text-3xl font-mono font-black text-white text-center overflow-x-auto shadow-inner">
            {derivation.latexFinalFormula ? (
              <MathDisplay math={derivation.latexFinalFormula} block />
            ) : (
              <MathDisplay math={derivation.finalFormula} block />
            )}
          </div>

          {derivation.conclusion && (
            <div className="pt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-light border-t border-white/[0.08]">
              <strong className="text-[#00d2ff] font-semibold">Physical Interpretation: </strong>
              {derivation.conclusion}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
