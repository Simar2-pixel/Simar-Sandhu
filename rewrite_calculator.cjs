const fs = require('fs');

const content = `import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calculator, 
  Settings, 
  HelpCircle, 
  Sparkles, 
  CheckCircle,
  Play,
  RotateCcw,
  Search,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { Formula, FormulaVariable } from '../types';
import { formulas, chapters } from '../data/physicsData';
import { MathDisplay } from './MathDisplay';
import { FormulaVisualization } from './FormulaVisualization';

export const formatScientific = (num: number): string => {
  if (num === 0) return '0';
  if (Math.abs(num) >= 0.01 && Math.abs(num) < 10000) {
    return Number.isInteger(num) ? num.toString() : parseFloat(num.toFixed(4)).toString();
  }
  const exp = Math.floor(Math.log10(Math.abs(num)));
  const mantissa = num / Math.pow(10, exp);
  const mantissaStr = Number.isInteger(mantissa) ? mantissa.toString() : parseFloat(mantissa.toFixed(4)).toString();
  
  const superscriptMap: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'
  };
  
  const expStr = exp.toString().split('').map(char => superscriptMap[char] || char).join('');
  return \`\${mantissaStr} × 10\${expStr}\`;
};

interface CalculatorViewProps {
  selectedFormula: Formula | null;
  setSelectedFormula: (formula: Formula | null) => void;
}

export default function CalculatorView({ selectedFormula, setSelectedFormula }: CalculatorViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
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
  const [result, setResult] = useState<{ value: number, unit: string, latexSteps?: string[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeFormula) {
      const firstTarget = activeFormula.variables.find(v => !v.isConstant);
      if (firstTarget) {
        setTargetSymbol(firstTarget.symbol);
      }
      
      const newInputs: { [symbol: string]: string } = {};
      activeFormula.variables.forEach(v => {
        newInputs[v.symbol] = (v.defaultValue ?? '').toString();
      });
      setInputs(newInputs);
      setResult(null);
      setError(null);
    }
  }, [activeFormula]);

  const handleInputChange = (symbol: string, value: string) => {
    setInputs(prev => ({ ...prev, [symbol]: value }));
    setResult(null);
  };

  const calculateResult = () => {
    setError(null);
    try {
      const requiredVars = activeFormula.variables.filter(v => v.symbol !== targetSymbol);
      for (const v of requiredVars) {
        const valStr = inputs[v.symbol];
        if (valStr === undefined || valStr.trim() === '' || isNaN(Number(valStr))) {
          setError(\`Please provide a valid numeric value for \${v.name} (\${v.symbol})\`);
          return;
        }
      }

      const context: { [key: string]: number } = {};
      requiredVars.forEach(v => {
        context[v.symbol] = Number(inputs[v.symbol]);
      });

      // Handle divisions by zero manually or via try-catch, assuming math expression does this.
      const expr = activeFormula.solveFor?.[targetSymbol];
      if (!expr) {
        setError('Solver Error: Formula rearranger rule is not found for this variable.');
        return;
      }

      const argNames = Object.keys(context);
      const argValues = argNames.map(name => context[name]);
      
      const func = new Function(...argNames, \`return \${expr};\`);
      const calculatedValue = func(...argValues);
      
      if (!isFinite(calculatedValue)) {
         setError('Calculation Error: Division by zero or invalid operation.');
         return;
      }
      
      let latexSteps = activeFormula.latexSolveSteps?.[targetSymbol];
      if (latexSteps) {
         latexSteps = [...latexSteps];
         latexSteps = latexSteps.map(step => {
            let replaced = step;
            argNames.forEach(name => {
               const valStr = formatScientific(context[name]);
               const texVal = valStr.replace('×', '\\\\times').replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/, (match, p1) => {
                  const numMap: Record<string, string> = {
                     '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
                     '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-'
                  };
                  const numStr = p1.split('').map((c: string) => numMap[c] || c).join('');
                  return \`10^{\${numStr}}\`;
               });
               replaced = replaced.replace(new RegExp(\`\\\\{\${name}\\\\}\`, 'g'), texVal);
            });
            const resTexVal = formatScientific(calculatedValue).replace('×', '\\\\times').replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/, (match, p1) => {
               const numMap: Record<string, string> = {
                  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
                  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-'
               };
               const numStr = p1.split('').map((c: string) => numMap[c] || c).join('');
               return \`10^{\${numStr}}\`;
            });
            replaced = replaced.replace(new RegExp(\`\\\\{result\\\\}\`, 'g'), resTexVal);
            return replaced;
         });
      }

      setResult({
        value: calculatedValue,
        unit: activeFormula.variables.find(v => v.symbol === targetSymbol)?.unit || '',
        latexSteps
      });
    } catch (err) {
      setError('Calculation Error: Invalid mathematical operation.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
            <Calculator className="w-8 h-8 mr-3 text-blue-600 dark:text-blue-500" />
            Interactive Formula Solver
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 font-medium">Select a formula, choose the variable to solve for, and compute step-by-step.</p>
        </div>
        
        <div className="relative mt-4 md:mt-0 w-full md:w-72">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
           <input 
             type="text" 
             placeholder="Search formulas..." 
             className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
             value={searchQuery}
             onChange={e => setSearchQuery(e.target.value)}
           />
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* LEFT COLUMN */}
        <div className="w-full xl:w-5/12 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Select Formula</h3>
            </div>
            
            <select 
              className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
              value={activeFormula.id}
              onChange={(e) => {
                const found = formulas.find(f => f.id === e.target.value);
                if (found) {
                  setSelectedFormula(found);
                }
              }}
            >
              {chapters.map(c => {
                 if (!groupedFormulas[c.id] || groupedFormulas[c.id].length === 0) return null;
                 return (
                   <optgroup key={c.id} label={c.title}>
                     {groupedFormulas[c.id].map(f => (
                       <option key={f.id} value={f.id}>{f.name}</option>
                     ))}
                   </optgroup>
                 );
              })}
            </select>

            <div className="bg-slate-50 dark:bg-slate-950/50 p-5 rounded-xl border border-slate-100 dark:border-slate-850">
              <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Formula</h4>
              <div className="text-center overflow-x-auto py-2">
                <MathDisplay math={activeFormula.latexEquation || activeFormula.equation} block />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-4 leading-relaxed font-medium">
                {activeFormula.description}
              </p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm min-h-[250px]">
             <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4 flex items-center">
               <Sparkles className="w-4 h-4 mr-2" />
               Live Animation
             </h4>
             <div className="h-64 rounded-xl overflow-hidden shadow-inner border border-slate-100 dark:border-slate-800">
               <FormulaVisualization formulaId={activeFormula.id} inputs={inputs} />
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="w-full xl:w-7/12 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-full">
            
            <div className="p-6 border-b border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-slate-400" />
                  Solver Variables
                </h3>
                <div className="mt-4 sm:mt-0 flex items-center space-x-3">
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Solve for:</span>
                  <select
                    className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-blue-600 dark:text-blue-400 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                    value={targetSymbol}
                    onChange={(e) => {
                      setTargetSymbol(e.target.value);
                      setResult(null);
                      setError(null);
                    }}
                  >
                    {activeFormula.variables.map(v => (
                      <option key={v.symbol} value={v.symbol} disabled={v.isConstant}>
                        {v.name} ({v.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 flex-grow space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeFormula.variables.map(v => (
                  <div 
                    key={v.symbol} 
                    className={\`relative p-4 rounded-xl border \${v.symbol === targetSymbol ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' : v.isConstant ? 'border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50' : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'}\`}
                  >
                    <label className="block mb-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                      {v.name}
                    </label>
                    
                    {v.symbol === targetSymbol ? (
                      <div className="flex items-center justify-between text-blue-600 dark:text-blue-400">
                        <span className="font-mono font-bold text-xl">?</span>
                        {result && <span className="font-mono font-black text-lg">{formatScientific(result.value)} {result.unit}</span>}
                      </div>
                    ) : v.isConstant ? (
                      <div className="flex items-center justify-between text-slate-500">
                        <span className="font-mono">{formatScientific(v.defaultValue)} {v.unit}</span>
                        <span className="text-xs uppercase tracking-wider font-bold opacity-70 bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded">Constant</span>
                      </div>
                    ) : (
                      <div className="flex items-center relative">
                        <input
                          type="number"
                          className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-slate-900 dark:text-white shadow-inner"
                          value={inputs[v.symbol] || ''}
                          onChange={(e) => handleInputChange(v.symbol, e.target.value)}
                          placeholder={\`e.g. \${v.defaultValue}\`}
                        />
                        <span className="absolute right-3 text-slate-400 font-medium font-mono pointer-events-none">
                          {v.unit}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {error && (
                <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl text-rose-600 dark:text-rose-400 text-sm font-bold flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mr-2 flex-shrink-0"></div>
                  {error}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/30">
              <button
                onClick={calculateResult}
                className="w-full md:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-md shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center space-x-2"
              >
                <span>Calculate Result</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {result && (
            <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl p-6 shadow-sm overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <CheckCircle className="w-24 h-24 text-emerald-500" />
              </div>
              <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider mb-4 relative z-10">Final Result</h4>
              <div className="flex items-baseline space-x-2 mb-6 relative z-10">
                <span className="text-4xl md:text-5xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
                  {formatScientific(result.value)}
                </span>
                <span className="text-xl md:text-2xl font-bold text-emerald-700/70 dark:text-emerald-500/70">
                  {result.unit}
                </span>
              </div>
              
              {result.latexSteps && result.latexSteps.length > 0 && (
                <div className="mt-6 border-t border-emerald-200/50 dark:border-emerald-800/30 pt-6 relative z-10">
                  <h5 className="text-xs font-bold text-emerald-800/70 dark:text-emerald-400/70 uppercase tracking-wider mb-4">Step-by-step Solution</h5>
                  <div className="space-y-4 font-medium text-emerald-900 dark:text-emerald-200 bg-white/50 dark:bg-emerald-900/10 p-4 rounded-xl">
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
    </div>
  );
}
`;
fs.writeFileSync('src/components/CalculatorView.tsx', content);
