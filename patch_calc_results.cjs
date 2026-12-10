const fs = require('fs');
let content = fs.readFileSync('src/components/CalculatorView.tsx', 'utf8');

const calcTarget = `      const val = eval(jsExpression);
      
      const calculatedValue = Number(val);
      
      if (!isFinite(calculatedValue) || isNaN(calculatedValue)) {
        setError('Calculation resulted in an invalid number (e.g. division by zero).');
        return;
      }`;
      
const calcRepl = `      const val = eval(jsExpression);
      
      const calculatedValue = Number(val);
      
      if (isNaN(calculatedValue)) {
        setError('Calculation resulted in Not-a-Number (NaN). Check for negative values in square roots.');
        return;
      }
      if (!isFinite(calculatedValue)) {
        setError('Calculation resulted in Infinity. Check for division by zero.');
        return;
      }`;
      
content = content.replace(calcTarget, calcRepl);

// Render results
const resultTarget = `<div className="space-y-4">
              <button 
                onClick={calculateResult}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-lg transition-colors flex items-center justify-center shadow-md shadow-blue-500/20"
              >
                Calculate {targetSymbol}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>`;
            
const resultRepl = `<div className="space-y-4">
              <button 
                onClick={calculateResult}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-lg transition-colors flex items-center justify-center shadow-md shadow-blue-500/20"
              >
                Calculate {targetSymbol}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              
              {/* RESULTS SECTION ADDED HERE */}
              {error && (
                <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/50 p-4 rounded-xl text-rose-600 dark:text-rose-400 font-semibold text-sm">
                  {error}
                </div>
              )}
              
              {result !== null && !error && targetVarObj && (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 p-6 rounded-2xl space-y-4 mt-6 shadow-sm">
                  <h3 className="text-sm font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-widest flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Final Result
                  </h3>
                  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-center flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono tracking-tight">
                      {targetSymbol} = {formatScientific(result)} {targetVarObj.unit}
                    </span>
                  </div>
                  
                  {calculationSteps.length > 0 && (
                    <div className="space-y-2 mt-4 pt-4 border-t border-emerald-200/50 dark:border-emerald-900/50">
                      <p className="text-xs font-bold text-emerald-700/60 dark:text-emerald-500/60 uppercase">Calculation Steps:</p>
                      <div className="space-y-3 overflow-x-auto pb-2 text-emerald-800 dark:text-emerald-300">
                        {calculationSteps.map((step, idx) => (
                          <div key={idx} className="flex flex-col">
                            <span className="text-xs font-bold opacity-50 mb-1">Step {idx + 1}</span>
                            <MathDisplay math={step} block={false} />
                          </div>
                        ))}
                        <div className="flex flex-col mt-2 pt-2 border-t border-emerald-200/50 dark:border-emerald-900/50">
                            <span className="text-xs font-bold opacity-50 mb-1">Final Result</span>
                            <MathDisplay math={\`\${targetSymbol} = \${formatScientific(result).replace('×', '\\\\times').replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (match) => {
                              const map: Record<string,string> = { '⁰':'0', '¹':'1', '²':'2', '³':'3', '⁴':'4', '⁵':'5', '⁶':'6', '⁷':'7', '⁸':'8', '⁹':'9', '⁻':'-' };
                              return '^{' + match.split('').map(c=>map[c]).join('') + '}';
                            })} \\\\text{ \${targetVarObj.unit}}\`} block={false} />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <button onClick={() => {
                    navigator.clipboard.writeText(\`\${targetSymbol} = \${formatScientific(result)} \${targetVarObj.unit}\`);
                  }} className="text-xs font-bold text-emerald-600 hover:text-emerald-700 w-full text-center p-2 rounded-lg hover:bg-emerald-100/50 transition-colors">
                    Copy Result
                  </button>
                </div>
              )}
            </div>`;

content = content.replace(resultTarget, resultRepl);
fs.writeFileSync('src/components/CalculatorView.tsx', content);

