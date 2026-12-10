const fs = require('fs');

let content = fs.readFileSync('src/components/CalculatorView.tsx', 'utf8');

// 1. Add parseScientificInput
const parseFunc = `
export const parseScientificInput = (str: string): number => {
  if (!str) return NaN;
  let s = str.replace(/\\s+/g, '').replace(/×/g, '*');
  const superToNormal: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-'
  };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, match => {
    return match.split('').map(c => superToNormal[c]).join('');
  });
  
  const match = s.match(/^(.*?)\\*?10\\^?([-\\d]+)$/);
  if (match) {
    const mantissa = match[1] === '' ? 1 : Number(match[1]);
    const exp = Number(match[2]);
    return mantissa * Math.pow(10, exp);
  }
  return Number(s);
};
`;

if (!content.includes('parseScientificInput')) {
  content = content.replace(/(export const formatScientific = [^\n]+\n(?:.*?\n){15}\s*};\n)/, `$1\n${parseFunc}`);
}

// 2. Change (v.defaultValue ?? '').toString() to formatScientific(v.defaultValue ?? 0)
content = content.replace(/newInputs\[v\.symbol\] = \(v\.defaultValue \?\? ''\)\.toString\(\);/g, "newInputs[v.symbol] = v.defaultValue !== undefined ? formatScientific(v.defaultValue) : '';");

// 3. Change Number(inputs[v.symbol]) to parseScientificInput(inputs[v.symbol])
content = content.replace(/Number\(inputs\[v\.symbol\]\)/g, "parseScientificInput(inputs[v.symbol])");

// 4. Change input type="number" to type="text"
content = content.replace(/type="number"\s+className="w-full p-2.5/g, 'type="text"\n                          className="w-full p-2.5');

fs.writeFileSync('src/components/CalculatorView.tsx', content);
