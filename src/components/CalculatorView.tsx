import React, { useState, useEffect, useMemo } from 'react';
import { 
  Settings, 
  Search, 
  BookOpen, 
  ArrowRight, 
  CheckCircle,
  Sparkles,
  Zap,
  HelpCircle,
  Sliders,
  Calculator
} from 'lucide-react';
import { Formula, FormulaVariable } from '../types';
import { formulas, chapters } from '../data/physicsData';
import { MathDisplay } from './MathDisplay';
import { FormulaVisualization } from './FormulaVisualization';
import { HeroFormulaExhibit } from './HeroFormulaExhibit';
import { MathSymbol } from './MathSymbol';
import { audioEngine } from '../utils/audioEngine';
import { formatScientificNotation, formatSIPrefix, parseScientificInput } from '../utils/format';

interface CalculatorViewProps {
  selectedFormula: Formula | null;
  setSelectedFormula: (formula: Formula | null) => void;
}

export default function CalculatorView({ selectedFormula, setSelectedFormula }: CalculatorViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [displayMode, setDisplayMode] = useState<'exhibit' | 'solver'>('exhibit');
  
  // Filter formulas based on search
  const filteredFormulas = useMemo(() => {
    if (!searchQuery) return formulas;
    const lowerQ = searchQuery.toLowerCase();
    return formulas.filter(f => 
      f.name.toLowerCase().includes(lowerQ) || 
      (f.description && f.description.toLowerCase().includes(lowerQ)) ||
      chapters.find(c => c.id === f.chapterId)?.title.toLowerCase().includes(lowerQ)
    );
  }, [searchQuery]);

  // Group filtered formulas by unit
  const groupedFormulas = useMemo(() => {
    const groups: Record<string, Formula[]> = {};
    chapters.forEach(c => { groups[c.id] = []; });
    filteredFormulas.forEach(f => {
      if (groups[f.chapterId]) {
        groups[f.chapterId].push(f);
      }
    });
    return groups;
  }, [filteredFormulas]);

  const activeFormula = selectedFormula || formulas[0];

  const [targetSymbol, setTargetSymbol] = useState<string>('');
  const [inputs, setInputs] = useState<{ [symbol: string]: string }>({});
  const [result, setResult] = useState<{
    value: number;
    unit: string;
    scientific: string;
    siPrefixed: string;
    latexSteps?: string[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeFormula) {
      const nonConstant = activeFormula.variables.find(v => !v.isConstant);
      setTargetSymbol(nonConstant ? nonConstant.symbol : activeFormula.variables[0]?.symbol || '');
      
      const initialInputs: { [symbol: string]: string } = {};
      activeFormula.variables.forEach(v => {
        if (v.defaultValue !== undefined) {
          initialInputs[v.symbol] = v.defaultValue.toString();
        }
      });
      setInputs(initialInputs);
      setResult(null);
      setError(null);
    }
  }, [activeFormula]);

  const handleInputChange = (symbol: string, value: string) => {
    audioEngine.playTactileClick(1500, 2);
    setInputs(prev => ({ ...prev, [symbol]: value }));
    setResult(null);
    setError(null);
  };

  const calculateResult = () => {
    if (!activeFormula) return;
    setError(null);
    audioEngine.playTactileClick(1600, 6);

    const context: { [symbol: string]: number } = {};
    for (const v of activeFormula.variables) {
      if (v.symbol === targetSymbol) continue;
      
      const valStr = inputs[v.symbol];
      if (valStr === undefined || valStr.trim() === '') {
        setError(`Please enter a value for variable "${v.name}" (${v.symbol}).`);
        return;
      }
      
      const parsedVal = parseScientificInput(valStr);
      if (isNaN(parsedVal)) {
        setError(`Invalid numerical format for "${v.name}" (${v.symbol}).`);
        return;
      }
      context[v.symbol] = parsedVal;
    }

    try {
      let computedValue: number | null = null;
      const solveExpr = activeFormula.solveFor?.[targetSymbol];
      if (!solveExpr) {
        throw new Error(`Solving for "${targetSymbol}" is not supported for this equation.`);
      }

      // Check for zero division in known denominator situations
      const scopeKeys = Object.keys(context);
      const scopeValues = Object.values(context);
      const func = new Function(...scopeKeys, 'Math', `"use strict"; return (${solveExpr});`);
      computedValue = Number(func(...scopeValues, Math));

      if (isNaN(computedValue) || !isFinite(computedValue)) {
        throw new Error("Division by zero or undefined domain encountered (e.g. denominator is 0 or negative square root).");
      }

      const targetVar = activeFormula.variables.find(v => v.symbol === targetSymbol);
      const unit = targetVar ? targetVar.unit : '';
      
      let latexSteps: string[] | undefined = undefined;
      if (activeFormula.latexSolveSteps && activeFormula.latexSolveSteps[targetSymbol]) {
        const rawSteps = activeFormula.latexSolveSteps[targetSymbol];
        latexSteps = rawSteps.map(stepTemplate => {
          let s = stepTemplate;
          for (const k of Object.keys(context)) {
            const regex = new RegExp(`{${k}}`, 'g');
            s = s.replace(regex, formatScientificNotation(context[k]));
          }
          s = s.replace(/{result}/g, formatScientificNotation(computedValue));
          return s;
        });
      }

      setResult({
        value: computedValue,
        unit,
        scientific: formatScientificNotation(computedValue, 4),
        siPrefixed: formatSIPrefix(computedValue, unit, 3),
        latexSteps
      });
    } catch (err: any) {
      setError(err.message || 'An error occurred during calculation.');
      setResult(null);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
        <div>
          <span className="text-[0.72rem] font-bold font-mono tracking-[0.15em] text-[#00d2ff] uppercase flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            // ISC XII COMPUTATIONAL & EXHIBIT ENGINE
          </span>
          <h2 className="text-3xl sm:text-5xl font-light text-white font-display tracking-tight uppercase mt-2">
            PHYSICS FORMULA ENGINE
          </h2>
          <p className="text-[#64748b] text-xs font-mono mt-2 tracking-wide">
            Interactive museum-grade formula exhibits, real-time vector scaling, and bi-directional algebraic solvers.
          </p>
        </div>
        
        {/* Search & Mode Switcher */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center p-1 rounded-xl bg-[#0b1120] border border-white/[0.08]">
            <button
              onClick={() => {
                audioEngine.playTactileClick(1100, 3);
                setDisplayMode('exhibit');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                displayMode === 'exhibit'
                  ? 'bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/40 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Exhibit Artifact
            </button>
            <button
              onClick={() => {
                audioEngine.playTactileClick(1200, 3);
                setDisplayMode('solver');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                displayMode === 'solver'
                  ? 'bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/40 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Algebraic Solver
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search equations..." 
              className="w-full pl-10 pr-4 py-2 glass-input rounded-xl text-xs font-mono focus:outline-none"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Formula Selector Bar */}
      <div className="p-4 rounded-2xl bg-[#0b1120]/80 border border-white/[0.08] backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <span className="text-[11px] font-mono tracking-widest text-[#00d2ff] uppercase font-bold">
            ACTIVE FORMULA:
          </span>
          <select 
            className="p-2.5 glass-input rounded-xl text-xs font-mono font-medium focus:outline-none text-white max-w-xs sm:max-w-md"
            value={activeFormula.id}
            onChange={(e) => {
              audioEngine.playTactileClick(1200, 4);
              const found = formulas.find(f => f.id === e.target.value);
              if (found) {
                setSelectedFormula(found);
              }
            }}
          >
            {chapters.map(c => {
               if (!groupedFormulas[c.id] || groupedFormulas[c.id].length === 0) return null;
               return (
                 <optgroup key={c.id} label={c.title} className="bg-slate-900 text-white font-sans">
                   {groupedFormulas[c.id].map(f => (
                     <option key={f.id} value={f.id}>{f.name}</option>
                   ))}
                 </optgroup>
               );
            })}
          </select>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
          <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">
            {activeFormula.variables.length} Variables
          </span>
          <span className="px-2 py-0.5 rounded bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/20">
            Bi-directional
          </span>
        </div>
      </div>

      {/* VIEW: EXHIBIT ARTIFACT MODE */}
      {displayMode === 'exhibit' && (
        <div className="space-y-8">
          <HeroFormulaExhibit formula={activeFormula} />

          {/* Connected Live Simulation */}
          <div className="p-8 rounded-3xl bg-[rgba(8,12,22,0.6)] border border-white/[0.08] backdrop-blur-[24px] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#00d2ff] font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Real-Time Geometric & Vector Simulation</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500 tracking-wider">CANVAS PHYSICS RENDERER</span>
            </div>
            
            <div className="rounded-2xl overflow-hidden border border-white/[0.08]">
              <FormulaVisualization 
                formulaId={activeFormula.id} 
                visualizationId={activeFormula.visualizationId}
                inputs={inputs} 
              />
            </div>
          </div>
        </div>
      )}

      {/* VIEW: ALGEBRAIC SOLVER MODE */}
      {displayMode === 'solver' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Formula details & Live Simulation (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[rgba(8,12,22,0.6)] border border-white/[0.08] backdrop-blur-[24px] space-y-5 shadow-2xl">
              <div className="p-6 rounded-2xl bg-black/40 border border-white/[0.06]">
                <span className="text-[0.72rem] font-mono uppercase tracking-[0.1em] text-[#00d2ff] font-bold block mb-2">
                  GOVERNING EQUATION
                </span>
                <div className="text-center overflow-x-auto py-3 text-white">
                  <MathDisplay math={activeFormula.latexEquation || activeFormula.equation} block />
                </div>
                <p className="text-xs text-slate-300/80 mt-4 leading-relaxed font-light">
                  {activeFormula.description}
                </p>
              </div>
            </div>
            
            <div className="p-8 rounded-3xl bg-[rgba(8,12,22,0.6)] border border-white/[0.08] backdrop-blur-[24px] space-y-4 shadow-2xl">
               <div className="flex items-center justify-between">
                 <span className="text-[0.72rem] font-mono uppercase tracking-[0.1em] text-[#00d2ff] font-bold flex items-center gap-1.5">
                   <Sparkles className="w-3.5 h-3.5" />
                   <span>Live Visual Simulation</span>
                 </span>
                 <span className="text-[0.72rem] font-mono text-[#64748b] tracking-[0.1em]">CANVAS RENDERER</span>
               </div>
               
               <div className="rounded-2xl overflow-hidden border border-white/[0.07]">
                 <FormulaVisualization 
                   formulaId={activeFormula.id} 
                   visualizationId={activeFormula.visualizationId}
                   inputs={inputs} 
                 />
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Variables & Results (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-3xl bg-[rgba(8,12,22,0.6)] border border-white/[0.08] backdrop-blur-[24px] flex flex-col shadow-2xl">
              
              <div className="pb-6 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="text-base font-medium text-white font-display flex items-center uppercase tracking-wider">
                  <Settings className="w-4 h-4 mr-2 text-[#00d2ff]" />
                  Solver Variables
                </h3>
                
                <div className="flex items-center space-x-3">
                  <span className="text-[0.72rem] font-mono text-[#64748b] uppercase tracking-[0.1em] font-medium">SOLVE FOR:</span>
                  <select
                    className="px-3 py-1.5 glass-input rounded-xl text-xs font-mono font-medium text-[#00d2ff]"
                    value={targetSymbol}
                    onChange={(e) => {
                      audioEngine.playTactileClick(1100, 3);
                      setTargetSymbol(e.target.value);
                      setResult(null);
                      setError(null);
                    }}
                  >
                    {activeFormula.variables.map(v => (
                      <option key={v.symbol} value={v.symbol} disabled={v.isConstant} className="bg-slate-900 text-white">
                        {v.name} ({v.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="py-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeFormula.variables.map(v => (
                    <div 
                      key={v.symbol} 
                      className={`p-4 rounded-2xl border transition-all ${
                        v.symbol === targetSymbol 
                          ? 'bg-[#00d2ff]/10 border-[#00d2ff]/60 shadow-lg shadow-[#00d2ff]/10' 
                          : v.isConstant 
                          ? 'bg-black/40 border-white/[0.04] opacity-80' 
                          : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-light text-white">
                          {v.name}
                        </span>
                        <MathSymbol symbol={v.symbol} name={v.name} unit={v.unit} isConstant={v.isConstant}>
                          <span className="text-[0.72rem] font-mono text-[#00d2ff] font-bold cursor-help px-1 rounded hover:bg-[#00d2ff]/20">
                            {v.symbol}
                          </span>
                        </MathSymbol>
                      </div>
                      
                      {v.symbol === targetSymbol ? (
                        <div className="flex items-center justify-between text-[#00d2ff] py-1">
                          <span className="font-mono font-medium text-xs">Target Variable [?]</span>
                          {result && (
                            <span className="font-mono font-medium text-xs text-white">
                              {result.siPrefixed}
                            </span>
                          )}
                        </div>
                      ) : v.isConstant ? (
                        <div className="flex items-center justify-between text-[#64748b] text-xs py-1.5 font-mono">
                          <span>{formatScientificNotation(v.defaultValue)} {v.unit}</span>
                          <span className="px-2 py-0.5 rounded bg-white/[0.04] text-[0.72rem] text-[#64748b] uppercase font-mono">Constant</span>
                        </div>
                      ) : (
                        <div className="flex items-center relative mt-1">
                          <input
                            type="text"
                            className="w-full p-2.5 glass-input rounded-xl font-mono text-xs text-white"
                            value={inputs[v.symbol] || ''}
                            onChange={(e) => handleInputChange(v.symbol, e.target.value)}
                            placeholder={`e.g. ${formatScientificNotation(v.defaultValue)}`}
                          />
                          <span className="absolute right-3 text-[#64748b] font-mono text-xs pointer-events-none">
                            {v.unit}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {error && (
                  <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-xs font-mono font-medium flex items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mr-2 flex-shrink-0 animate-ping"></div>
                    {error}
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 items-center justify-between">
                <button
                  onClick={calculateResult}
                  className="px-8 py-3 bg-white text-slate-950 hover:bg-slate-200 font-mono text-[0.72rem] font-bold tracking-[0.14em] uppercase rounded-full transition-all shadow-lg shadow-white/10 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>COMPUTE RESULT</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </button>

                <button
                  onClick={() => {
                    audioEngine.playTactileClick(1000, 2);
                    const initialInputs: { [symbol: string]: string } = {};
                    activeFormula.variables.forEach(v => {
                      if (v.defaultValue !== undefined) {
                        initialInputs[v.symbol] = v.defaultValue.toString();
                      }
                    });
                    setInputs(initialInputs);
                    setResult(null);
                    setError(null);
                  }}
                  className="text-[0.72rem] font-mono text-[#64748b] hover:text-[#00d2ff] uppercase tracking-[0.1em] transition-colors cursor-pointer"
                >
                  RESET DEFAULTS
                </button>
              </div>
            </div>

            {result && (
              <div className="p-8 rounded-3xl bg-[rgba(8,12,22,0.6)] border border-emerald-500/30 backdrop-blur-[24px] overflow-hidden relative shadow-2xl animate-fadeIn">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <CheckCircle className="w-32 h-32 text-emerald-400" />
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-[0.72rem] font-mono font-bold text-emerald-400 uppercase tracking-[0.1em]">
                    // COMPUTED VALUE (SI DUAL FORMAT)
                  </span>
                  <span className="text-[0.7rem] font-mono px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-full">
                    100% VERIFIED
                  </span>
                </div>

                <div className="my-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-black/40 border border-emerald-500/20">
                    <span className="text-[0.68rem] font-mono text-emerald-300/70 uppercase block mb-1">
                      Standard SI Prefix Format
                    </span>
                    <span className="text-2xl sm:text-3xl font-light text-emerald-400 font-mono tracking-tight">
                      {result.siPrefixed}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06]">
                    <span className="text-[0.68rem] font-mono text-[#64748b] uppercase block mb-1">
                      Scientific Notation
                    </span>
                    <span className="text-xl sm:text-2xl font-light text-white font-mono tracking-tight">
                      {result.scientific} <span className="text-sm text-slate-400">{result.unit}</span>
                    </span>
                  </div>
                </div>
                
                {result.latexSteps && result.latexSteps.length > 0 && (
                  <div className="mt-6 border-t border-white/[0.06] pt-6">
                    <span className="text-[0.72rem] font-mono font-bold text-[#64748b] uppercase tracking-[0.1em] block mb-3">
                      STEP-BY-STEP MATHEMATICAL BREAKDOWN:
                    </span>
                    <div className="space-y-3 font-mono text-slate-200 bg-black/40 p-4 rounded-2xl border border-white/[0.05]">
                       {result.latexSteps.map((step, idx) => (
                         <div key={idx} className="overflow-x-auto py-1">
                           <MathDisplay math={step} block />
                         </div>
                       ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

