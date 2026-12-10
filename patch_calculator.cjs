const fs = require('fs');

let content = fs.readFileSync('src/components/CalculatorView.tsx', 'utf8');

// Function to format numbers in scientific notation properly.
const formatScientific = `const formatScientific = (num: number): string => {
  if (num === 0) return '0';
  if (Math.abs(num) >= 1e4 || Math.abs(num) <= 1e-3) {
    const parts = num.toExponential(2).split('e');
    const mantissa = parseFloat(parts[0]);
    const exponent = parseInt(parts[1].replace('+', ''));
    return \`\${mantissa} × 10^\${exponent}\`;
  }
  return num.toString();
};

const formatScientificInput = (num: number): string => {
  if (num === 0) return '0';
  if (Math.abs(num) >= 1e4 || Math.abs(num) <= 1e-3) {
    return num.toExponential(2); // Keep it as standard scientific notation for inputs (e.g. 8.99e+9)
  }
  return num.toString();
};`

if (!content.includes('formatScientific')) {
  content = content.replace("export default function CalculatorView", `${formatScientific}\n\nexport default function CalculatorView`);
}

// Replace String(v.defaultValue)
content = content.replace(/String\(v\.defaultValue\)/g, 'formatScientificInput(v.defaultValue)');

// Replace the table display
const targetTableDisplay = `{v.defaultValue} {v.unit}`;
const replacementTableDisplay = `{formatScientific(v.defaultValue)} {v.unit}`;
content = content.replace(targetTableDisplay, replacementTableDisplay);

fs.writeFileSync('src/components/CalculatorView.tsx', content);
