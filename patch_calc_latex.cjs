const fs = require('fs');

let content = fs.readFileSync('src/components/CalculatorView.tsx', 'utf8');

if (!content.includes('import { MathDisplay }')) {
  content = content.replace("import { Calculator, ArrowRight, CheckCircle, RotateCcw } from 'lucide-react';", "import { Calculator, ArrowRight, CheckCircle, RotateCcw } from 'lucide-react';\nimport { MathDisplay } from './MathDisplay';");
}

const targetBaseEq = `<div className="text-xl font-bold font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-center">
                {activeFormula.equation}
              </div>`;

const replBaseEq = `<div className="text-xl font-bold font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-center overflow-x-auto">
                {activeFormula.latexEquation ? <MathDisplay math={activeFormula.latexEquation} block /> : activeFormula.equation}
              </div>`;

content = content.replace(targetBaseEq, replBaseEq);

const targetRearrangedEq = `<div className="text-xl font-bold font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-center">
                {targetSymbol} = {activeFormula.solveFor[targetSymbol]}
              </div>`;

const replRearrangedEq = `<div className="text-xl font-bold font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl text-center overflow-x-auto">
                <span className="opacity-50 text-sm block mb-1 uppercase tracking-widest text-slate-400">Rearranged Form:</span>
                {targetSymbol} = {activeFormula.solveFor[targetSymbol]}
              </div>`;
content = content.replace(targetRearrangedEq, replRearrangedEq);

// Wait, I should also make sure the rearranged form isn't just plain text.
// Unfortunately, solveFor maps to a JavaScript expression string like 'k * q1 * q2 / (r * r)'.
// I can't easily turn that into KaTeX without parsing. So I'll leave the rearranged as plain text for now,
// but the Base Equation will use KaTeX if available.

fs.writeFileSync('src/components/CalculatorView.tsx', content);
