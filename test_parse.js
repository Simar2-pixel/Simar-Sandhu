const parseScientificInput = (str) => {
  if (!str) return NaN;
  // Clean the string
  let s = str.replace(/\s+/g, '').replace(/×/g, '*');
  // Handle superscripts
  const superToNormal = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-'
  };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, match => {
    return match.split('').map(c => superToNormal[c]).join('');
  });
  
  // Now we might have something like 2.1*10^-12 or 2.1*10-12
  // Or just a normal number or e-notation
  
  // Try to parse `A * 10^B` or `A * 10B`
  const match = s.match(/^(.*?)\*?10\^?([-\d]+)$/);
  if (match) {
    const mantissa = match[1] === '' ? 1 : Number(match[1]);
    const exp = Number(match[2]);
    return mantissa * Math.pow(10, exp);
  }
  return Number(s);
};

console.log(parseScientificInput("2.1 × 10⁻¹²"));
console.log(parseScientificInput("3.5e4"));
console.log(parseScientificInput("4"));
console.log(parseScientificInput("10⁻⁴"));
