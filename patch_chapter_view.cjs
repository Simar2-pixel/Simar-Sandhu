const fs = require('fs');

let content = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

const target = `<span className="text-base font-black text-blue-600 dark:text-blue-400 font-mono">{deriv.finalFormula}</span>`;
const replacement = `<span className="text-base font-black text-blue-600 dark:text-blue-400 font-mono overflow-x-auto block">
                            {deriv.latexFinalFormula ? <MathDisplay math={deriv.latexFinalFormula} /> : deriv.finalFormula}
                          </span>`;
                          
content = content.replace(target, replacement);

fs.writeFileSync('src/components/ChapterView.tsx', content);
