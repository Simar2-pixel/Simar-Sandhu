const fs = require('fs');
let content = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

// We need to import MathDisplay
if (!content.includes('MathDisplay')) {
  content = content.replace("import { ChevronRight, PlayCircle, BookOpen, Star, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';", 
    "import { ChevronRight, PlayCircle, BookOpen, Star, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';\nimport { MathDisplay } from './MathDisplay';");
}

// Replace the derivation steps rendering
const targetDerivHeader = `<div className="text-xs text-blue-600 dark:text-blue-400 font-mono mt-1 font-bold">{deriv.formula}</div>`;
const replacementDerivHeader = `<div className="mt-2 text-sm text-blue-600 dark:text-blue-400 font-bold overflow-hidden">
                          {deriv.latexFormula ? <MathDisplay math={deriv.latexFormula} /> : <span className="font-mono">{deriv.formula}</span>}
                        </div>
                        {deriv.iscRequirement && (
                          <div className="mt-2 text-xs font-bold text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/20 py-1 px-2 rounded inline-block">
                            ISC Requirement: {deriv.iscRequirement}
                          </div>
                        )}`;

content = content.replace(targetDerivHeader, replacementDerivHeader);

const targetDerivSteps = `<li key={sIdx} className="leading-relaxed pl-1">
                                {step}
                              </li>`;
const replacementDerivSteps = `<li key={sIdx} className="leading-relaxed pl-1">
                                {step.text}
                                {step.math && (
                                  <div className="my-2 overflow-x-auto text-blue-700 dark:text-blue-300">
                                    <MathDisplay math={step.math} />
                                  </div>
                                )}
                              </li>`;

content = content.replace(targetDerivSteps, replacementDerivSteps);

const targetFinalFormula = `</ol>
                        </div>
                      </div>
                    )}
                  </div>`;
const replacementFinalFormula = `</ol>
                          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Final Result:</p>
                            <div className="bg-white dark:bg-slate-950 p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-center font-bold text-lg text-emerald-600">
                              {deriv.latexFinalFormula ? <MathDisplay math={deriv.latexFinalFormula} /> : <span className="font-mono">{deriv.finalFormula}</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>`;

content = content.replace(`</ol>\n                        </div>\n                      </div>\n                    )}\n                  </div>`, replacementFinalFormula);

fs.writeFileSync('src/components/ChapterView.tsx', content);
