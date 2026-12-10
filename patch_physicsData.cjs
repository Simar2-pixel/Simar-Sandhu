const fs = require('fs');

let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

// The `derivations` field in electrostatics needs to be replaced.
// Since the file is large, we can use a regex or string replacement for the first chapter.
const target = `    derivations: [
      {
        title: 'Electric Field due to a Dipole (Axial Line)',
        formula: 'E = (1 / 4πε₀) * (2pr / (r² - a²)²)',
        steps: [
          'Consider a dipole with charges +q and -q separated by distance 2a.',
          'Let P be a point on the axial line at distance r from the center.',
          'Electric field due to +q: E₁ = (1 / 4πε₀) * (q / (r - a)²)',
          'Electric field due to -q: E₂ = (1 / 4πε₀) * (q / (r + a)²)',
          'Net electric field: E = E₁ - E₂',
          'E = (q / 4πε₀) * [1/(r - a)² - 1/(r + a)²]',
          'Using dipole moment p = q * 2a, we get E = (1 / 4πε₀) * (2pr / (r² - a²)²)'
        ],
        finalFormula: 'E = (1 / 4πε₀) * (2pr / (r² - a²)²)'
      },
      {
        title: 'Electric Field due to a Dipole (Equatorial Line)',
        formula: 'E = (1 / 4πε₀) * (p / (r² + a²)^(3/2))',
        steps: [
          'Consider a dipole with charges +q and -q separated by distance 2a.',
          'Let P be a point on the equatorial line at distance r from the center.',
          'Electric field magnitude due to +q and -q are equal: E₁ = E₂ = (1 / 4πε₀) * (q / (r² + a²))',
          'The vertical components cancel out (E₁sinθ - E₂sinθ = 0).',
          'The horizontal components add up: E = E₁cosθ + E₂cosθ = 2E₁cosθ',
          'cosθ = a / √(r² + a²)',
          'E = 2 * (1 / 4πε₀) * (q / (r² + a²)) * (a / √(r² + a²))',
          'Using dipole moment p = q * 2a, we get E = (1 / 4πε₀) * (p / (r² + a²)^(3/2))'
        ],
        finalFormula: 'E = (1 / 4πε₀) * (p / (r² + a²)^(3/2))'
      },
      {
        title: 'Capacitance of Parallel Plate Capacitor',
        formula: 'C = ε₀A / d',
        steps: [
          'Consider two parallel plates of area A separated by distance d.',
          'Let the plates have charge +Q and -Q, so surface charge density σ = Q/A.',
          'Electric field between plates: E = σ/ε₀ = Q / (Aε₀)',
          'Potential difference between plates: V = E * d = (Q * d) / (Aε₀)',
          'Capacitance C = Q / V',
          'C = Q / [(Q * d) / (Aε₀)] = ε₀A / d'
        ],
        finalFormula: 'C = ε₀A / d'
      }
    ],`;

const replacement = `    derivations: [
      {
        title: 'Electric Field due to a Dipole (Axial Line)',
        formula: 'E = (1 / 4πε₀) * (2pr / (r² - a²)²)',
        latexFormula: 'E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2pr}{(r^2 - a^2)^2}',
        iscRequirement: 'Required',
        steps: [
          { text: 'Consider a dipole with charges +q and -q separated by distance 2a.' },
          { text: 'Let P be a point on the axial line at distance r from the center.' },
          { text: 'Electric field due to +q:', math: 'E_1 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{(r - a)^2}' },
          { text: 'Electric field due to -q:', math: 'E_2 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{(r + a)^2}' },
          { text: 'Net electric field E is the difference:', math: 'E = E_1 - E_2' },
          { text: 'Substituting E₁ and E₂:', math: 'E = \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{1}{(r - a)^2} - \\frac{1}{(r + a)^2} \\right]' },
          { text: 'Using dipole moment p = q × 2a, we get:' }
        ],
        finalFormula: 'E = (1 / 4πε₀) * (2pr / (r² - a²)²)',
        latexFinalFormula: 'E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2pr}{(r^2 - a^2)^2}'
      },
      {
        title: 'Electric Field due to a Dipole (Equatorial Line)',
        formula: 'E = (1 / 4πε₀) * (p / (r² + a²)^(3/2))',
        latexFormula: 'E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{(r^2 + a^2)^{3/2}}',
        iscRequirement: 'Required',
        steps: [
          { text: 'Consider a dipole with charges +q and -q separated by distance 2a.' },
          { text: 'Let P be a point on the equatorial line at distance r from the center.' },
          { text: 'Electric field magnitude due to +q and -q are equal:', math: 'E_1 = E_2 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2 + a^2}' },
          { text: 'The vertical components cancel out ($E_1\\sin\\theta - E_2\\sin\\theta = 0$).' },
          { text: 'The horizontal components add up:', math: 'E = E_1\\cos\\theta + E_2\\cos\\theta = 2E_1\\cos\\theta' },
          { text: 'From geometry, cos(θ) is:', math: '\\cos\\theta = \\frac{a}{\\sqrt{r^2 + a^2}}' },
          { text: 'Substituting E₁ and cos(θ):', math: 'E = 2 \\left( \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2 + a^2} \\right) \\left( \\frac{a}{\\sqrt{r^2 + a^2}} \\right)' },
          { text: 'Using dipole moment p = q × 2a:' }
        ],
        finalFormula: 'E = (1 / 4πε₀) * (p / (r² + a²)^(3/2))',
        latexFinalFormula: 'E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{(r^2 + a^2)^{3/2}}'
      },
      {
        title: 'Capacitance of Parallel Plate Capacitor',
        formula: 'C = ε₀A / d',
        latexFormula: 'C = \\frac{\\varepsilon_0 A}{d}',
        iscRequirement: 'Required',
        steps: [
          { text: 'Consider two parallel plates of area A separated by distance d.' },
          { text: 'Let the plates have charge +Q and -Q, so surface charge density is:', math: '\\sigma = \\frac{Q}{A}' },
          { text: 'Electric field between plates:', math: 'E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{A\\varepsilon_0}' },
          { text: 'Potential difference between plates:', math: 'V = E \\cdot d = \\frac{Q \\cdot d}{A\\varepsilon_0}' },
          { text: 'Capacitance is defined as:', math: 'C = \\frac{Q}{V}' },
          { text: 'Substitute V:', math: 'C = \\frac{Q}{\\frac{Q \\cdot d}{A\\varepsilon_0}}' }
        ],
        finalFormula: 'C = ε₀A / d',
        latexFinalFormula: 'C = \\frac{\\varepsilon_0 A}{d}'
      }
    ],`;

content = content.replace(target, replacement);

fs.writeFileSync('src/data/physicsData.ts', content);
