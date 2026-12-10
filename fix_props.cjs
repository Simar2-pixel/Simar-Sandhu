const fs = require('fs');
let content = fs.readFileSync('src/components/FormulaVisualization.tsx', 'utf8');

content = content.replace(
  'interface FormulaVisualizationProps {\n  formulaId: string;\n  inputs?: { [symbol: string]: string };\n}',
  'interface FormulaVisualizationProps {\n  formulaId: string;\n  visualizationId?: string;\n  inputs?: { [symbol: string]: string };\n}'
);

content = content.replace(
  'export function FormulaVisualization({ formulaId, inputs = {} }: FormulaVisualizationProps) {',
  'export function FormulaVisualization({ formulaId, visualizationId, inputs = {} }: FormulaVisualizationProps) {'
);

fs.writeFileSync('src/components/FormulaVisualization.tsx', content);
