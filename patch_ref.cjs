const fs = require('fs');
let content = fs.readFileSync('src/components/FormulaVisualization.tsx', 'utf8');
content = content.replace('const reqRef = useRef<number>();', 'const reqRef = useRef<number>(0);');
fs.writeFileSync('src/components/FormulaVisualization.tsx', content);
