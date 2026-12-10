const constants = [
  { symbol: 'k', name: 'Coulomb Constant', unit: 'N·m²/C²', isConstant: true, defaultValue: 8.99e9 },
  { symbol: 'eps0', name: 'Vacuum Permittivity', unit: 'F/m', isConstant: true, defaultValue: 8.854e-12 },
  { symbol: 'mu0', name: 'Vacuum Permeability', unit: 'T·m/A', isConstant: true, defaultValue: 1.2566e-6 },
  { symbol: 'c', name: 'Speed of Light', unit: 'm/s', isConstant: true, defaultValue: 3e8 },
  { symbol: 'h', name: 'Planck Constant', unit: 'J·s', isConstant: true, defaultValue: 6.626e-34 },
  { symbol: 'e', name: 'Elementary Charge', unit: 'C', isConstant: true, defaultValue: 1.602e-19 },
  { symbol: 'me', name: 'Electron Mass', unit: 'kg', isConstant: true, defaultValue: 9.109e-31 },
  { symbol: 'mp', name: 'Proton Mass', unit: 'kg', isConstant: true, defaultValue: 1.673e-27 }
];

const formulas = [
  {
    id: 'coulombs_law',
    name: "Coulomb's Law",
    chapterId: 'electrostatics',
    equation: "F = k * q1 * q2 / (r * r)",
    latexEquation: "F = k \\frac{q_1 q_2}{r^2}",
    description: "Calculates the electrostatic force between two point charges.",
    variables: [
      { symbol: 'F', name: 'Force', unit: 'N', defaultValue: 89.9 },
      { symbol: 'q1', name: 'Charge 1', unit: 'C', defaultValue: 1e-4 },
      { symbol: 'q2', name: 'Charge 2', unit: 'C', defaultValue: 1e-4 },
      { symbol: 'r', name: 'Distance', unit: 'm', defaultValue: 1 },
      constants.find(c => c.symbol === 'k')
    ],
    solveFor: {
      'F': 'k * q1 * q2 / (r * r)',
      'q1': 'F * (r * r) / (k * q2)',
      'q2': 'F * (r * r) / (k * q1)',
      'r': 'Math.sqrt((k * q1 * q2) / F)'
    },
    solveSteps: {},
    latexSolveSteps: {
      'F': [
        "F = k \\frac{q_1 q_2}{r^2}",
        "F = {k} \\frac{ {q1} \\times {q2} }{ {r}^2 }",
        "F = {result} \\text{ N}"
      ],
      'r': [
        "r = \\sqrt{ \\frac{k q_1 q_2}{F} }",
        "r = \\sqrt{ \\frac{ {k} \\times {q1} \\times {q2} }{ {F} } }",
        "r = {result} \\text{ m}"
      ]
    },
    visualizationId: 'coulombs_law'
  },
  {
    id: 'electric_field_point',
    name: "Electric Field of a Point Charge",
    chapterId: 'electrostatics',
    equation: "E = k * q / (r * r)",
    latexEquation: "E = k \\frac{q}{r^2}",
    description: "Electric field magnitude created by a single point charge.",
    variables: [
      { symbol: 'E', name: 'Electric Field', unit: 'N/C', defaultValue: 8.99e9 },
      { symbol: 'q', name: 'Charge', unit: 'C', defaultValue: 1 },
      { symbol: 'r', name: 'Distance', unit: 'm', defaultValue: 1 },
      constants.find(c => c.symbol === 'k')
    ],
    solveFor: {
      'E': 'k * q / (r * r)',
      'q': 'E * (r * r) / k',
      'r': 'Math.sqrt((k * q) / E)'
    },
    solveSteps: {}, latexSolveSteps: {
      'E': ["E = k \\frac{q}{r^2}", "E = {result} \\text{ N/C}"]
    },
    visualizationId: 'coulombs_law'
  },
  {
    id: 'gauss_law',
    name: "Gauss's Law",
    chapterId: 'electrostatics',
    equation: "Phi = q_enc / eps0",
    latexEquation: "\\Phi_E = \\frac{q_{enc}}{\\varepsilon_0}",
    description: "The net electric flux through any closed surface is equal to the enclosed charge divided by the permittivity.",
    variables: [
      { symbol: 'Phi', name: 'Electric Flux', unit: 'V·m', defaultValue: 112.9 },
      { symbol: 'q_enc', name: 'Enclosed Charge', unit: 'C', defaultValue: 1e-9 },
      constants.find(c => c.symbol === 'eps0')
    ],
    solveFor: {
      'Phi': 'q_enc / eps0',
      'q_enc': 'Phi * eps0'
    },
    solveSteps: {}, latexSolveSteps: {
      'Phi': ["\\Phi_E = \\frac{q_{enc}}{\\varepsilon_0}", "\\Phi_E = {result} \\text{ V\\cdot m}"]
    },
    visualizationId: 'gauss_law'
  },
  {
    id: 'capacitance',
    name: "Capacitance of Parallel Plates",
    chapterId: 'electrostatics',
    equation: "C = eps0 * A / d",
    latexEquation: "C = \\frac{\\varepsilon_0 A}{d}",
    description: "Capacitance of a parallel plate capacitor.",
    variables: [
      { symbol: 'C', name: 'Capacitance', unit: 'F', defaultValue: 8.85e-12 },
      { symbol: 'A', name: 'Area', unit: 'm²', defaultValue: 1 },
      { symbol: 'd', name: 'Separation', unit: 'm', defaultValue: 1 },
      constants.find(c => c.symbol === 'eps0')
    ],
    solveFor: {
      'C': 'eps0 * A / d',
      'A': 'C * d / eps0',
      'd': 'eps0 * A / C'
    },
    solveSteps: {}, latexSolveSteps: {
      'C': ["C = \\frac{\\varepsilon_0 A}{d}", "C = {result} \\text{ F}"]
    },
    visualizationId: 'gauss_law' // Close enough to plates with flux
  },
  {
    id: 'ohms_law',
    name: "Ohm's Law",
    chapterId: 'current_electricity',
    equation: "V = I * R",
    latexEquation: "V = IR",
    description: "Relates voltage, current, and resistance in an electrical circuit.",
    variables: [
      { symbol: 'V', name: 'Voltage', unit: 'V', defaultValue: 12 },
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 2 },
      { symbol: 'R', name: 'Resistance', unit: 'Ω', defaultValue: 6 }
    ],
    solveFor: {
      'V': 'I * R',
      'I': 'V / R',
      'R': 'V / I'
    },
    solveSteps: {}, latexSolveSteps: {
      'V': ["V = I R", "V = {I} \\times {R}", "V = {result} \\text{ V}"],
      'I': ["I = \\frac{V}{R}", "I = \\frac{{V}}{{R}}", "I = {result} \\text{ A}"],
      'R': ["R = \\frac{V}{I}", "R = \\frac{{V}}{{I}}", "R = {result} \\text{ \\Omega}"]
    },
    visualizationId: 'ohms_law'
  },
  {
    id: 'power_electric',
    name: "Electrical Power",
    chapterId: 'current_electricity',
    equation: "P = V * I",
    latexEquation: "P = VI",
    description: "Power dissipated in an electrical component.",
    variables: [
      { symbol: 'P', name: 'Power', unit: 'W', defaultValue: 24 },
      { symbol: 'V', name: 'Voltage', unit: 'V', defaultValue: 12 },
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 2 }
    ],
    solveFor: {
      'P': 'V * I',
      'V': 'P / I',
      'I': 'P / V'
    },
    solveSteps: {}, latexSolveSteps: {
      'P': ["P = VI", "P = {result} \\text{ W}"]
    },
    visualizationId: 'ohms_law'
  },
  {
    id: 'resistivity',
    name: "Resistance & Resistivity",
    chapterId: 'current_electricity',
    equation: "R = rho * L / A",
    latexEquation: "R = \\rho \\frac{L}{A}",
    description: "Resistance of a conductor in terms of its dimensions and resistivity.",
    variables: [
      { symbol: 'R', name: 'Resistance', unit: 'Ω', defaultValue: 1 },
      { symbol: 'rho', name: 'Resistivity', unit: 'Ω·m', defaultValue: 1.68e-8 },
      { symbol: 'L', name: 'Length', unit: 'm', defaultValue: 1 },
      { symbol: 'A', name: 'Area', unit: 'm²', defaultValue: 1.68e-8 }
    ],
    solveFor: {
      'R': 'rho * L / A',
      'rho': 'R * A / L',
      'L': 'R * A / rho',
      'A': 'rho * L / R'
    },
    solveSteps: {}, latexSolveSteps: {
      'R': ["R = \\rho \\frac{L}{A}", "R = {result} \\text{ \\Omega}"]
    },
    visualizationId: 'ohms_law'
  },
  {
    id: 'biot_savart',
    name: "Magnetic Field (Straight Wire)",
    chapterId: 'magnetic_effects',
    equation: "B = (mu0 * I) / (2 * Math.PI * r)",
    latexEquation: "B = \\frac{\\mu_0 I}{2\\pi r}",
    description: "Magnetic field generated by a long straight current-carrying wire.",
    variables: [
      { symbol: 'B', name: 'Magnetic Field', unit: 'T', defaultValue: 2e-7 },
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 1 },
      { symbol: 'r', name: 'Distance', unit: 'm', defaultValue: 1 },
      constants.find(c => c.symbol === 'mu0')
    ],
    solveFor: {
      'B': '(mu0 * I) / (2 * Math.PI * r)',
      'I': 'B * (2 * Math.PI * r) / mu0',
      'r': '(mu0 * I) / (2 * Math.PI * B)'
    },
    solveSteps: {}, latexSolveSteps: {
      'B': ["B = \\frac{\\mu_0 I}{2\\pi r}", "B = {result} \\text{ T}"]
    },
    visualizationId: 'biot_savart'
  },
  {
    id: 'magnetic_force_charge',
    name: "Magnetic Force on Charge",
    chapterId: 'magnetic_effects',
    equation: "F = q * v * B * Math.sin(theta * Math.PI / 180)",
    latexEquation: "F = qvB \\sin(\\theta)",
    description: "Lorentz force on a moving charge in a magnetic field.",
    variables: [
      { symbol: 'F', name: 'Force', unit: 'N', defaultValue: 1 },
      { symbol: 'q', name: 'Charge', unit: 'C', defaultValue: 1 },
      { symbol: 'v', name: 'Velocity', unit: 'm/s', defaultValue: 1 },
      { symbol: 'B', name: 'Magnetic Field', unit: 'T', defaultValue: 1 },
      { symbol: 'theta', name: 'Angle', unit: 'deg', defaultValue: 90 }
    ],
    solveFor: {
      'F': 'q * v * B * Math.sin(theta * Math.PI / 180)',
      'q': 'F / (v * B * Math.sin(theta * Math.PI / 180))',
      'v': 'F / (q * B * Math.sin(theta * Math.PI / 180))',
      'B': 'F / (q * v * Math.sin(theta * Math.PI / 180))'
    },
    solveSteps: {}, latexSolveSteps: {
      'F': ["F = qvB \\sin(\\theta)", "F = {result} \\text{ N}"]
    },
    visualizationId: 'biot_savart' // Use biot_savart as placeholder for magnetic fields
  },
  {
    id: 'faradays_law',
    name: "Faraday's Law of EMI",
    chapterId: 'emi_ac',
    equation: "EMF = N * dPhi / dt",
    latexEquation: "\\varepsilon = N \\frac{\\Delta \\Phi_B}{\\Delta t}",
    description: "Induced EMF from a changing magnetic flux (magnitude).",
    variables: [
      { symbol: 'EMF', name: 'Induced EMF', unit: 'V', defaultValue: 10 },
      { symbol: 'N', name: 'Turns', unit: '', defaultValue: 100 },
      { symbol: 'dPhi', name: 'Change in Flux', unit: 'Wb', defaultValue: 0.1 },
      { symbol: 'dt', name: 'Time Interval', unit: 's', defaultValue: 1 }
    ],
    solveFor: {
      'EMF': 'N * dPhi / dt',
      'N': 'EMF * dt / dPhi',
      'dPhi': 'EMF * dt / N',
      'dt': 'N * dPhi / EMF'
    },
    solveSteps: {}, latexSolveSteps: {
      'EMF': ["\\varepsilon = N \\frac{\\Delta \\Phi_B}{\\Delta t}", "\\varepsilon = {result} \\text{ V}"]
    },
    visualizationId: 'biot_savart'
  },
  {
    id: 'ac_rms_current',
    name: "RMS Current (AC)",
    chapterId: 'emi_ac',
    equation: "I_rms = I_0 / Math.sqrt(2)",
    latexEquation: "I_{rms} = \\frac{I_0}{\\sqrt{2}}",
    description: "Root mean square current for a sinusoidal AC.",
    variables: [
      { symbol: 'I_rms', name: 'RMS Current', unit: 'A', defaultValue: 7.07 },
      { symbol: 'I_0', name: 'Peak Current', unit: 'A', defaultValue: 10 }
    ],
    solveFor: {
      'I_rms': 'I_0 / Math.sqrt(2)',
      'I_0': 'I_rms * Math.sqrt(2)'
    },
    solveSteps: {}, latexSolveSteps: {
      'I_rms': ["I_{rms} = \\frac{I_0}{\\sqrt{2}}", "I_{rms} = {result} \\text{ A}"]
    },
    visualizationId: 'photoelectric' // Placeholder for waves
  },
  {
    id: 'speed_of_light_em',
    name: "Speed of EM Waves",
    chapterId: 'em_waves',
    equation: "c = 1 / Math.sqrt(mu0 * eps0)",
    latexEquation: "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}",
    description: "Speed of light in vacuum derived from permeability and permittivity.",
    variables: [
      { symbol: 'c', name: 'Speed of Light', unit: 'm/s', defaultValue: 3e8 },
      constants.find(c => c.symbol === 'mu0'),
      constants.find(c => c.symbol === 'eps0')
    ],
    solveFor: {
      'c': '1 / Math.sqrt(mu0 * eps0)'
    },
    solveSteps: {}, latexSolveSteps: {
      'c': ["c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}", "c = {result} \\text{ m/s}"]
    },
    visualizationId: 'photoelectric'
  },
  {
    id: 'wave_equation',
    name: "Wave Equation",
    chapterId: 'em_waves',
    equation: "v = f * lambda",
    latexEquation: "v = f \\lambda",
    description: "Relationship between speed, frequency, and wavelength.",
    variables: [
      { symbol: 'v', name: 'Speed', unit: 'm/s', defaultValue: 3e8 },
      { symbol: 'f', name: 'Frequency', unit: 'Hz', defaultValue: 5e14 },
      { symbol: 'lambda', name: 'Wavelength', unit: 'm', defaultValue: 6e-7 }
    ],
    solveFor: {
      'v': 'f * lambda',
      'f': 'v / lambda',
      'lambda': 'v / f'
    },
    solveSteps: {}, latexSolveSteps: {
      'v': ["v = f \\lambda", "v = {result} \\text{ m/s}"]
    },
    visualizationId: 'photoelectric'
  },
  {
    id: 'lens_formula',
    name: "Thin Lens Formula",
    chapterId: 'optics',
    equation: "(1/f) = (1/v) - (1/u)",
    latexEquation: "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}",
    description: "Relates object distance (u), image distance (v), and focal length (f).",
    variables: [
      { symbol: 'f', name: 'Focal Length', unit: 'cm', defaultValue: 15 },
      { symbol: 'v', name: 'Image Distance', unit: 'cm', defaultValue: 30 },
      { symbol: 'u', name: 'Object Distance', unit: 'cm', defaultValue: -30 }
    ],
    solveFor: {
      'f': '1 / ((1/v) - (1/u))',
      'v': '1 / ((1/f) + (1/u))',
      'u': '1 / ((1/v) - (1/f))'
    },
    solveSteps: {}, latexSolveSteps: {
      'f': [
        "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}",
        "\\frac{1}{f} = \\frac{1}{{v}} - \\frac{1}{{u}}",
        "f = {result} \\text{ cm}"
      ],
      'v': [
        "\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}",
        "\\frac{1}{v} = \\frac{1}{{f}} + \\frac{1}{{u}}",
        "v = {result} \\text{ cm}"
      ],
      'u': [
        "\\frac{1}{u} = \\frac{1}{v} - \\frac{1}{f}",
        "\\frac{1}{u} = \\frac{1}{{v}} - \\frac{1}{{f}}",
        "u = {result} \\text{ cm}"
      ]
    },
    visualizationId: 'lens_formula'
  },
  {
    id: 'ydse_fringe',
    name: "YDSE Fringe Width",
    chapterId: 'optics',
    equation: "beta = lambda * D / d",
    latexEquation: "\\beta = \\frac{\\lambda D}{d}",
    description: "Fringe width in Young's Double Slit Experiment.",
    variables: [
      { symbol: 'beta', name: 'Fringe Width', unit: 'm', defaultValue: 0.001 },
      { symbol: 'lambda', name: 'Wavelength', unit: 'm', defaultValue: 500e-9 },
      { symbol: 'D', name: 'Screen Dist.', unit: 'm', defaultValue: 1 },
      { symbol: 'd', name: 'Slit Sep.', unit: 'm', defaultValue: 0.0005 }
    ],
    solveFor: {
      'beta': 'lambda * D / d',
      'lambda': 'beta * d / D',
      'D': 'beta * d / lambda',
      'd': 'lambda * D / beta'
    },
    solveSteps: {}, latexSolveSteps: {
      'beta': ["\\beta = \\frac{\\lambda D}{d}", "\\beta = {result} \\text{ m}"]
    },
    visualizationId: 'lens_formula' // Will modify FormulaVisualization later
  },
  {
    id: 'photoelectric',
    name: "Einstein's Photoelectric Eq.",
    chapterId: 'dual_nature',
    equation: "K = (h * f) - Phi",
    latexEquation: "K_{max} = hf - \\Phi",
    description: "Max kinetic energy of emitted photoelectrons.",
    variables: [
      { symbol: 'K', name: 'Max Kinetic Energy', unit: 'J', defaultValue: 1e-19 },
      { symbol: 'f', name: 'Frequency', unit: 'Hz', defaultValue: 1e15 },
      { symbol: 'Phi', name: 'Work Function', unit: 'J', defaultValue: 3e-19 },
      constants.find(c => c.symbol === 'h')
    ],
    solveFor: {
      'K': '(h * f) - Phi',
      'f': '(K + Phi) / h',
      'Phi': '(h * f) - K'
    },
    solveSteps: {}, latexSolveSteps: {
      'K': ["K_{max} = hf - \\Phi", "K_{max} = {result} \\text{ J}"]
    },
    visualizationId: 'photoelectric'
  },
  {
    id: 'bohr_energy',
    name: "Bohr Orbit Energy",
    chapterId: 'atoms_nuclei',
    equation: "E = -13.6 / (n * n)",
    latexEquation: "E_n = -\\frac{13.6}{n^2} \\text{ eV}",
    description: "Energy of an electron in the nth orbit of a hydrogen atom.",
    variables: [
      { symbol: 'E', name: 'Energy', unit: 'eV', defaultValue: -13.6 },
      { symbol: 'n', name: 'Principal Quantum No.', unit: '', defaultValue: 1 }
    ],
    solveFor: {
      'E': '-13.6 / (n * n)',
      'n': 'Math.sqrt(-13.6 / E)'
    },
    solveSteps: {}, latexSolveSteps: {
      'E': ["E_n = -\\frac{13.6}{n^2}", "E_n = {result} \\text{ eV}"]
    },
    visualizationId: 'bohr_energy'
  },
  {
    id: 'radioactive_decay',
    name: "Radioactive Decay Law",
    chapterId: 'atoms_nuclei',
    equation: "N = N0 * Math.exp(-lam * t)",
    latexEquation: "N = N_0 e^{-\\lambda t}",
    description: "Number of undecayed nuclei at time t.",
    variables: [
      { symbol: 'N', name: 'Remaining Nuclei', unit: '', defaultValue: 50 },
      { symbol: 'N0', name: 'Initial Nuclei', unit: '', defaultValue: 100 },
      { symbol: 'lam', name: 'Decay Const.', unit: 's⁻¹', defaultValue: 0.693 },
      { symbol: 't', name: 'Time', unit: 's', defaultValue: 1 }
    ],
    solveFor: {
      'N': 'N0 * Math.exp(-lam * t)',
      'N0': 'N / Math.exp(-lam * t)',
      'lam': '-Math.log(N / N0) / t',
      't': '-Math.log(N / N0) / lam'
    },
    solveSteps: {}, latexSolveSteps: {
      'N': ["N = N_0 e^{-\\lambda t}", "N = {result}"]
    },
    visualizationId: 'bohr_energy' // Adapt later
  },
  {
    id: 'semiconductor_current',
    name: "Semiconductor Current",
    chapterId: 'electronic_devices',
    equation: "I = I_e + I_h",
    latexEquation: "I = I_e + I_h",
    description: "Total current in a semiconductor is the sum of electron and hole currents.",
    variables: [
      { symbol: 'I', name: 'Total Current', unit: 'A', defaultValue: 5e-3 },
      { symbol: 'I_e', name: 'Electron Current', unit: 'A', defaultValue: 3e-3 },
      { symbol: 'I_h', name: 'Hole Current', unit: 'A', defaultValue: 2e-3 }
    ],
    solveFor: {
      'I': 'I_e + I_h',
      'I_e': 'I - I_h',
      'I_h': 'I - I_e'
    },
    solveSteps: {}, latexSolveSteps: {
      'I': ["I = I_e + I_h", "I = {result} \\text{ A}"]
    },
    visualizationId: 'photoelectric' // Adapt later
  }
];

const fs = require('fs');
let dataStr = fs.readFileSync('src/data/physicsData.ts', 'utf8');

// Replace export const formulas...
const startIdx = dataStr.indexOf('export const formulas: Formula[]');
if (startIdx !== -1) {
  const newStr = dataStr.substring(0, startIdx) + 
  "export const formulas: Formula[] = " + 
  JSON.stringify(formulas, null, 2).replace(/"([^"]+)":/g, '$1:') + ";\n";
  
  fs.writeFileSync('src/data/physicsData.ts', newStr);
  console.log("Updated formulas in physicsData.ts");
} else {
  console.log("Could not find formulas export");
}
