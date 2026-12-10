const fs = require('fs');

let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

// I need to parse the file to find concepts. Since it's a TS file, I can use a simple regex.
const conceptRegex = /formulaId:\s*'([^']+)'/g;
let match;
const conceptFormulaIds = new Set();
while ((match = conceptRegex.exec(content)) !== null) {
  conceptFormulaIds.add(match[1]);
}

console.log("All formulaIds found:", Array.from(conceptFormulaIds));
