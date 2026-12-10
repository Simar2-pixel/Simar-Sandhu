const fs = require('fs');
let content = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

// Add import
if (!content.includes('FormulaVisualization')) {
  content = content.replace(
    "import { chapters } from '../data/physicsData';",
    "import { chapters } from '../data/physicsData';\nimport { FormulaVisualization } from './FormulaVisualization';"
  );
}

// In derivations:
const derivBlockOld = `{deriv.latexFormula ? <MathDisplay math={deriv.latexFormula} /> : <span className="font-mono">{deriv.formula}</span>}
                        </div>
                        {deriv.iscRequirement && (`;

const derivBlockNew = `{deriv.latexFormula ? <MathDisplay math={deriv.latexFormula} /> : <span className="font-mono">{deriv.formula}</span>}
                        </div>
                        
                        {isExpanded && deriv.formulaId && (
                           <div className="mt-4 h-48 rounded-xl overflow-hidden shadow-inner border border-slate-100 dark:border-slate-800">
                             <FormulaVisualization formulaId={deriv.formulaId} />
                           </div>
                        )}

                        {deriv.iscRequirement && (`;

content = content.replace(derivBlockOld, derivBlockNew);

// In numericals:
const numericalBlockOld = `<div>
                            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">Formula Applied</p>
                            <p className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 mt-1">{numerical.formulaUsed}</p>
                          </div>
                        </div>

                        <div className="space-y-2">`;

const numericalBlockNew = `<div>
                            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">Formula Applied</p>
                            <p className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 mt-1">{numerical.formulaUsed}</p>
                          </div>
                        </div>
                        
                        {numerical.formulaId && (
                           <div className="h-48 rounded-xl overflow-hidden shadow-inner border border-slate-100 dark:border-slate-800 my-4">
                             <FormulaVisualization formulaId={numerical.formulaId} />
                           </div>
                        )}

                        <div className="space-y-2">`;

content = content.replace(numericalBlockOld, numericalBlockNew);

fs.writeFileSync('src/components/ChapterView.tsx', content);
