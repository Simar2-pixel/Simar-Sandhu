const fs = require('fs');

let content = fs.readFileSync('src/components/FormulaVisualization.tsx', 'utf8');

// replace max-w-xs and max-w-sm with w-full to allow it to be larger
content = content.replace(/max-w-xs/g, 'w-full px-4');
content = content.replace(/max-w-sm/g, 'w-full px-4');

// Update heights or padding to look more substantial
content = content.replace(/<div className="w-full flex items-center justify-center p-4">/g, '<div className="w-full flex items-center justify-center p-8 bg-slate-100/50 dark:bg-slate-950/50 rounded-xl my-4 border border-slate-200 dark:border-slate-800">');

content = content.replace(/<div className="w-full flex flex-col items-center justify-center p-4">/g, '<div className="w-full flex flex-col items-center justify-center p-8 bg-slate-100/50 dark:bg-slate-950/50 rounded-xl my-4 border border-slate-200 dark:border-slate-800">');

fs.writeFileSync('src/components/FormulaVisualization.tsx', content);
