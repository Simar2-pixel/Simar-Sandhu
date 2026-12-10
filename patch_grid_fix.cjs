const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf8');
app = app.replace('className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.02]" className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.02]"', 'className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.02] text-slate-900 dark:text-white"');
fs.writeFileSync('src/App.tsx', app);
