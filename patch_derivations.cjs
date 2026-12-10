const fs = require('fs');

let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

// The issue is that some derivations have `steps: ['string', 'string']`.
// We need to convert them to `steps: [{ text: 'string' }, { text: 'string' }]`.
// However, Numerical steps are ALSO `steps: string[]`. We must not touch them.
// Let's use a regex to match the `derivations: [` block and do the replacements inside.

// Actually, we can just replace all `steps: [` followed by strings, but only inside derivations.
// We can use Babel or TS compiler API, but regex is easier.
// A simpler way: we know the files where derivations are not updated. We can just run a script that imports physicsData, mutates the array, and then overwrites the file? No, we can't easily overwrite the source file with JSON stringify because it has functions/imports/types.

// Let's use regex to find all derivations blocks and update them.
let inDerivations = false;
let inNumericals = false;
let lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('derivations: [')) {
    inDerivations = true;
    inNumericals = false;
  }
  if (lines[i].includes('numericals: [')) {
    inDerivations = false;
    inNumericals = true;
  }
  
  if (inDerivations) {
    // If we see a string array item like `'Some string',` or `'Some string'` inside steps
    // Wait, the safest way is to look for lines that just have a string literal inside the steps array.
    // E.g. `          'f = c / λ',`
    // Let's match: `          '(.*)',?`
    let match = lines[i].match(/^(\s*)'([^']*)'(,?)\s*$/);
    if (match) {
      // Is it inside steps? Well, if we are in derivations and it's a string, it's very likely a step string.
      // Wait, could it be title, formula, etc?
      // No, those are `key: 'value'`. This matches `  'string',`.
      lines[i] = `${match[1]}{ text: '${match[2].replace(/'/g, "\\'")}' }${match[3]}`;
    }
    
    // Also handle double quotes if any
    let match2 = lines[i].match(/^(\s*)"([^"]*)"(,?)\s*$/);
    if (match2) {
      lines[i] = `${match2[1]}{ text: "${match2[2].replace(/"/g, '\\"')}" }${match2[3]}`;
    }
  }
}

fs.writeFileSync('src/data/physicsData.ts', lines.join('\n'));
console.log('Derivation steps patched!');
