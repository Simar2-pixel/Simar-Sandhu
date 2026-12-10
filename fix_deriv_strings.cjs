const fs = require('fs');
let data = fs.readFileSync('src/data/physicsData.ts', 'utf8');

let lines = data.split('\n');
let inDeriv = false;
let inNum = false;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('derivations: [')) { inDeriv = true; inNum = false; }
  if (lines[i].includes('numericals: [')) { inDeriv = false; inNum = true; }
  
  if (inDeriv && lines[i].match(/^\s*'([^']+)'(,?)\s*$/)) {
    lines[i] = lines[i].replace(/'([^']+)'/, "{ text: '$1' }");
  }
}
fs.writeFileSync('src/data/physicsData.ts', lines.join('\n'));
