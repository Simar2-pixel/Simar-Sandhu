const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf8');

content = content.replace(
  'export interface Derivation {',
  'export interface Derivation {\n  formulaId?: string;'
);

content = content.replace(
  'export interface Numerical {',
  'export interface Numerical {\n  formulaId?: string;'
);

fs.writeFileSync('src/types.ts', content);
