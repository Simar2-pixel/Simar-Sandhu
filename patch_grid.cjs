const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf8');

const oldGrid = `style={{ backgroundImage: 'linear-gradient(var(--slate-900) 1px, transparent 1px), linear-gradient(90deg, var(--slate-900) 1px, transparent 1px)', backgroundSize: '64px 64px' }}`;
const newGrid = `className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '64px 64px' }}`;

app = app.replace(oldGrid, newGrid);
fs.writeFileSync('src/App.tsx', app);
