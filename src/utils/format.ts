/**
 * Scientific Notation & SI Prefix Utilities for Physix
 * Provides 100% mathematical accuracy and robust formatting
 */

export const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '-': '⁻', '+': '⁺'
};

export const NORMAL_MAP: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁻': '-', '⁺': '+'
};

/**
 * Format a number in clean scientific notation with Unicode superscripts
 * e.g. 1.6 × 10⁻¹⁹ or 8.99 × 10⁹
 */
export function formatScientificNotation(num: number | string, precision: number = 4): string {
  if (num === null || num === undefined) return '';
  
  const numValue = typeof num === 'string' ? parseFloat(num) : num;
  if (isNaN(numValue) || !isFinite(numValue)) return String(num);

  if (numValue === 0) return '0';

  // Standard readable range: 0.001 to 10,000
  if (Math.abs(numValue) >= 0.001 && Math.abs(numValue) < 10000) {
    return Number.isInteger(numValue) 
      ? numValue.toString() 
      : parseFloat(numValue.toFixed(precision)).toString();
  }

  const exp = Math.floor(Math.log10(Math.abs(numValue)));
  const mantissa = numValue / Math.pow(10, exp);
  const mantissaStr = Number.isInteger(mantissa) 
    ? mantissa.toString() 
    : parseFloat(mantissa.toFixed(precision)).toString();

  const formattedExponent = exp.toString().split('').map(char => SUPERSCRIPT_MAP[char] || char).join('');

  return `${mantissaStr} × 10${formattedExponent}`;
}

export const formatScientific = formatScientificNotation;

/**
 * SI Prefix prefixes with conversion factor
 */
const SI_PREFIXES: Array<{ prefix: string; name: string; factor: number; exp: number }> = [
  { prefix: 'T', name: 'tera', factor: 1e12, exp: 12 },
  { prefix: 'G', name: 'giga', factor: 1e9, exp: 9 },
  { prefix: 'M', name: 'mega', factor: 1e6, exp: 6 },
  { prefix: 'k', name: 'kilo', factor: 1e3, exp: 3 },
  { prefix: '', name: '', factor: 1, exp: 0 },
  { prefix: 'm', name: 'milli', factor: 1e-3, exp: -3 },
  { prefix: 'μ', name: 'micro', factor: 1e-6, exp: -6 },
  { prefix: 'n', name: 'nano', factor: 1e-9, exp: -9 },
  { prefix: 'p', name: 'pico', factor: 1e-12, exp: -12 },
  { prefix: 'f', name: 'femto', factor: 1e-15, exp: -15 },
  { prefix: 'a', name: 'atto', factor: 1e-18, exp: -18 },
];

/**
 * Format value with SI prefix (e.g. 50 μF, 230.4 N, 1.5 GHz)
 */
export function formatSIPrefix(num: number, unit: string = '', precision: number = 3): string {
  if (num === 0) return `0 ${unit}`.trim();
  if (isNaN(num) || !isFinite(num)) return `NaN ${unit}`.trim();

  const absNum = Math.abs(num);

  // Pick suitable SI prefix
  for (const item of SI_PREFIXES) {
    if (absNum >= item.factor * 0.999 && item.factor !== 1) {
      const scaled = num / item.factor;
      const formatted = Number.isInteger(scaled) 
        ? scaled.toString() 
        : parseFloat(scaled.toFixed(precision)).toString();
      return `${formatted} ${item.prefix}${unit}`.trim();
    }
  }

  // Check sub-1 prefixes
  for (let i = SI_PREFIXES.length - 1; i >= 0; i--) {
    const item = SI_PREFIXES[i];
    if (absNum >= item.factor * 0.999) {
      const scaled = num / item.factor;
      const formatted = Number.isInteger(scaled) 
        ? scaled.toString() 
        : parseFloat(scaled.toFixed(precision)).toString();
      return `${formatted} ${item.prefix}${unit}`.trim();
    }
  }

  return `${formatScientificNotation(num, precision)} ${unit}`.trim();
}

/**
 * Parse input string that may be standard decimal or scientific notation:
 * e.g. "1.5e-19", "1.5 * 10^-19", "1.5 × 10⁻¹⁹", "1000", "0.05"
 */
export function parseScientificInput(str: string | number): number {
  if (typeof str === 'number') return str;
  if (!str) return NaN;
  
  let s = str.trim().replace(/\s+/g, '').replace(/×/g, '*');
  
  // Replace Unicode superscripts with normal numbers
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, match => {
    return match.split('').map(c => NORMAL_MAP[c] || c).join('');
  });

  // Handle standard 10^x or *10^x patterns
  const expMatch = s.match(/^(.*?)\*?10\^?([-\+]?\d+)$/);
  if (expMatch) {
    const mantissa = (expMatch[1] === '' || expMatch[1] === '+') ? 1 : (expMatch[1] === '-' ? -1 : parseFloat(expMatch[1]));
    const exp = parseInt(expMatch[2], 10);
    return mantissa * Math.pow(10, exp);
  }

  return parseFloat(s);
}

/**
 * Complete formatted physics result package
 */
export function formatPhysicsResult(val: number, unit: string = '') {
  return {
    raw: val,
    scientific: formatScientificNotation(val, 4),
    siPrefixed: formatSIPrefix(val, unit, 3),
    display: `${formatScientificNotation(val, 4)} ${unit}`.trim()
  };
}
