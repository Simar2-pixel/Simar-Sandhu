const fs = require('fs');
let content = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');

const oldSection = `<div className="order-1 lg:order-2 space-y-6 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Learn Visually</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Math makes sense when you can see what it describes. Every major formula is paired with a visual diagram or an interactive solver.
          </p>
          <ul className="space-y-4 text-left inline-block mt-4">
            <li className="flex items-center text-slate-700 dark:text-slate-300 font-medium text-lg">
              <div className="w-6 h-6 mr-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">✓</div>
              Step-by-step mathematical derivations
            </li>
            <li className="flex items-center text-slate-700 dark:text-slate-300 font-medium text-lg">
              <div className="w-6 h-6 mr-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">✓</div>
              Interactive solve-for calculator
            </li>
            <li className="flex items-center text-slate-700 dark:text-slate-300 font-medium text-lg">
              <div className="w-6 h-6 mr-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">✓</div>
              Scientific notation handled automatically
            </li>
          </ul>
        </div>`;

const newSection = `<div className="order-1 lg:order-2 space-y-6 text-center lg:text-left w-full h-full flex flex-col justify-center">
          <div className="flex items-center space-x-2 px-3 py-1 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full text-xs font-bold tracking-widest uppercase self-start mx-auto lg:mx-0">
            <Layers className="w-4 h-4" />
            <span>Interactive Animation</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">See it in action</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Every formula is paired with a live physical simulation. Observe how variables interact in real-time.
          </p>
          <div className="mt-4 w-full h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xl shadow-slate-200/20 dark:shadow-none min-h-[300px] flex items-center justify-center">
             <FormulaVisualization 
               formulaId={formulaOfTheDay.id} 
               visualizationId={formulaOfTheDay.visualizationId || formulaOfTheDay.id}
               inputs={formulaOfTheDay.variables.reduce((acc, v) => ({...acc, [v.symbol]: v.defaultValue.toString()}), {})}
             />
          </div>
        </div>`;

content = content.replace(oldSection, newSection);
fs.writeFileSync('src/components/Dashboard.tsx', content);
