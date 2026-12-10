const fs = require('fs');

let content = fs.readFileSync('src/components/CalculatorView.tsx', 'utf8');

const superscriptMap = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '-': '⁻'
};

const formatScientificTarget = `const formatScientific = (num: number): string => {
  if (num === 0) return '0';
  if (Math.abs(num) >= 1e4 || Math.abs(num) <= 1e-3) {
    const parts = num.toExponential(2).split('e');
    const mantissa = parseFloat(parts[0]);
    const exponent = parseInt(parts[1].replace('+', ''));
    return \`\${mantissa} × 10^\${exponent}\`;
  }
  return num.toString();
};`;

const formatScientificReplacement = `const toSuperscript = (str: string) => {
  const map: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '-': '⁻', '+': ''
  };
  return str.split('').map(char => map[char] || char).join('');
};

const formatScientific = (num: number): string => {
  if (num === 0) return '0';
  if (Math.abs(num) >= 1e4 || Math.abs(num) <= 1e-3) {
    const parts = num.toExponential(2).split('e');
    const mantissa = parseFloat(parts[0]);
    let exponent = parts[1];
    return \`\${mantissa} × 10\${toSuperscript(exponent)}\`;
  }
  return parseFloat(num.toFixed(4)).toString();
};`;

content = content.replace(formatScientificTarget, formatScientificReplacement);

fs.writeFileSync('src/components/CalculatorView.tsx', content);
