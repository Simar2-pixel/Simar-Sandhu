import { PhysicalConstant } from '../types';

export const PHYSICAL_CONSTANTS: PhysicalConstant[] = [
  {
    symbol: 'k',
    latexSymbol: '\\frac{1}{4\\pi\\varepsilon_0}',
    name: 'Coulomb Constant',
    value: 8.9875517923e9,
    formattedValue: '8.99 × 10⁹',
    unit: 'N·m²/C²',
    description: 'Electrostatic force constant in vacuum/free space.'
  },
  {
    symbol: 'ε₀',
    latexSymbol: '\\varepsilon_0',
    name: 'Vacuum Permittivity',
    value: 8.8541878128e-12,
    formattedValue: '8.854 × 10⁻¹²',
    unit: 'F/m (C²/N·m²)',
    description: 'Permittivity of free space / electric constant.'
  },
  {
    symbol: 'μ₀',
    latexSymbol: '\\mu_0',
    name: 'Vacuum Permeability',
    value: 1.25663706212e-6, // 4 * Math.PI * 1e-7
    formattedValue: '4π × 10⁻⁷ ≈ 1.257 × 10⁻⁶',
    unit: 'T·m/A (H/m)',
    description: 'Magnetic permeability of free space.'
  },
  {
    symbol: 'e',
    latexSymbol: 'e',
    name: 'Elementary Charge',
    value: 1.602176634e-19,
    formattedValue: '1.60 × 10⁻¹⁹',
    unit: 'C',
    description: 'Magnitude of electric charge carried by a single proton/electron.'
  },
  {
    symbol: 'h',
    latexSymbol: 'h',
    name: "Planck's Constant",
    value: 6.62607015e-34,
    formattedValue: '6.63 × 10⁻³⁴',
    unit: 'J·s',
    description: 'Fundamental quantum of electromagnetic action.'
  },
  {
    symbol: 'c',
    latexSymbol: 'c',
    name: 'Speed of Light in Vacuum',
    value: 299792458,
    formattedValue: '3.00 × 10⁸',
    unit: 'm/s',
    description: 'Universal physical constant for speed of electromagnetic waves in vacuum.'
  },
  {
    symbol: 'm_e',
    latexSymbol: 'm_e',
    name: 'Electron Rest Mass',
    value: 9.1093837e-31,
    formattedValue: '9.11 × 10⁻³¹',
    unit: 'kg',
    description: 'Invariant mass of a stationary electron.'
  },
  {
    symbol: 'm_p',
    latexSymbol: 'm_p',
    name: 'Proton Rest Mass',
    value: 1.67262192e-27,
    formattedValue: '1.67 × 10⁻²⁷',
    unit: 'kg',
    description: 'Invariant mass of a stationary proton.'
  },
  {
    symbol: 'R',
    latexSymbol: 'R_\\infty',
    name: 'Rydberg Constant',
    value: 10973731.568,
    formattedValue: '1.097 × 10⁷',
    unit: 'm⁻¹',
    description: 'Physical constant related to the electromagnetic spectra of an atom.'
  },
  {
    symbol: 'a₀',
    latexSymbol: 'r_0 / a_0',
    name: 'Bohr Radius (Hydrogen ground state)',
    value: 5.291772109e-11,
    formattedValue: '0.529 × 10⁻¹⁰ (0.529 Å)',
    unit: 'm',
    description: 'Most probable distance between the nucleus and the electron in a hydrogen atom in its ground state.'
  },
  {
    symbol: 'R₀',
    latexSymbol: 'R_0',
    name: 'Nuclear Radius Constant',
    value: 1.2e-15,
    formattedValue: '1.2 × 10⁻¹⁵ (1.2 fm)',
    unit: 'm',
    description: 'Empirical proportionality constant in nuclear radius formula R = R₀ A^(1/3).'
  },
  {
    symbol: '1 eV',
    latexSymbol: '1\\text{ eV}',
    name: 'Electron-Volt Energy Equivalence',
    value: 1.602176634e-19,
    formattedValue: '1.602 × 10⁻¹⁹',
    unit: 'J',
    description: 'Kinetic energy gained or lost by an electron accelerated across 1 Volt.'
  },
  {
    symbol: '1 amu (u)',
    latexSymbol: '1\\text{ u}',
    name: 'Unified Atomic Mass Unit',
    value: 1.6605390666e-27,
    formattedValue: '1.66 × 10⁻²⁷ kg (931.5 MeV/c²)',
    unit: 'kg',
    description: 'Mass of one-twelfth of an unbound neutral carbon-12 atom in its ground state.'
  }
];
