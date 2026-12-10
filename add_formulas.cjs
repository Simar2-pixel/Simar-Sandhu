const fs = require('fs');

let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

const newFormulas = `
  {
    id: "dipole_axial",
    name: "Electric Field of Dipole (Axial)",
    chapterId: "electrostatics",
    equation: "E = (1 / (4 * Math.PI * eps0)) * (2 * p * r) / Math.pow(r * r - a * a, 2)",
    latexEquation: "E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2pr}{(r^2 - a^2)^2}",
    description: "Calculates the electric field on the axial line of a dipole.",
    variables: [
      { symbol: "E", name: "Electric Field", unit: "N/C", defaultValue: 1000 },
      { symbol: "p", name: "Dipole Moment", unit: "C·m", defaultValue: 0.0001 },
      { symbol: "r", name: "Distance from Center", unit: "m", defaultValue: 0.1 },
      { symbol: "a", name: "Half Dipole Length", unit: "m", defaultValue: 0.01 },
      { symbol: "eps0", name: "Vacuum Permittivity", unit: "F/m", isConstant: true, defaultValue: 8.854e-12 }
    ],
    solveFor: {
      E: "(1 / (4 * Math.PI * eps0)) * (2 * p * r) / Math.pow(r * r - a * a, 2)"
    },
    solveSteps: {},
    latexSolveSteps: {}
  },
  {
    id: "drift_velocity",
    name: "Drift Velocity",
    chapterId: "current_electricity",
    equation: "I = n * A * e * v_d",
    latexEquation: "I = n A e v_d",
    description: "Relates electric current to the drift velocity of charge carriers.",
    variables: [
      { symbol: "I", name: "Current", unit: "A", defaultValue: 1.5 },
      { symbol: "n", name: "Number Density", unit: "m⁻³", defaultValue: 8.5e28 },
      { symbol: "A", name: "Area", unit: "m²", defaultValue: 1e-6 },
      { symbol: "e", name: "Elementary Charge", unit: "C", isConstant: true, defaultValue: 1.6e-19 },
      { symbol: "v_d", name: "Drift Velocity", unit: "m/s", defaultValue: 0.0001 }
    ],
    solveFor: {
      I: "n * A * e * v_d",
      v_d: "I / (n * A * e)",
      A: "I / (n * e * v_d)"
    },
    solveSteps: {},
    latexSolveSteps: {}
  },
  {
    id: "wheatstone",
    name: "Wheatstone Bridge",
    chapterId: "current_electricity",
    equation: "P / Q = R / S",
    latexEquation: "\\frac{P}{Q} = \\frac{R}{S}",
    description: "The balancing condition for a Wheatstone bridge.",
    variables: [
      { symbol: "P", name: "Resistance P", unit: "Ω", defaultValue: 10 },
      { symbol: "Q", name: "Resistance Q", unit: "Ω", defaultValue: 20 },
      { symbol: "R", name: "Resistance R", unit: "Ω", defaultValue: 30 },
      { symbol: "S", name: "Resistance S", unit: "Ω", defaultValue: 60 }
    ],
    solveFor: {
      P: "(R * Q) / S",
      Q: "(P * S) / R",
      R: "(P * S) / Q",
      S: "(R * Q) / P"
    },
    solveSteps: {},
    latexSolveSteps: {}
  },
  {
    id: "lens_makers",
    name: "Lens Maker's Formula",
    chapterId: "optics",
    equation: "1 / f = (mu - 1) * (1 / R1 - 1 / R2)",
    latexEquation: "\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
    description: "Calculates the focal length of a lens based on its radii of curvature and refractive index.",
    variables: [
      { symbol: "f", name: "Focal Length", unit: "m", defaultValue: 0.2 },
      { symbol: "mu", name: "Refractive Index", unit: "", defaultValue: 1.5 },
      { symbol: "R1", name: "Radius 1", unit: "m", defaultValue: 0.1 },
      { symbol: "R2", name: "Radius 2", unit: "m", defaultValue: -0.1 }
    ],
    solveFor: {
      f: "1 / ((mu - 1) * (1 / R1 - 1 / R2))"
    },
    solveSteps: {},
    latexSolveSteps: {}
  },
  {
    id: "force_between_wires",
    name: "Force Between Parallel Wires",
    chapterId: "magnetic_effects",
    equation: "F_L = (mu0 * I1 * I2) / (2 * Math.PI * d)",
    latexEquation: "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}",
    description: "Magnetic force per unit length between two parallel current-carrying wires.",
    variables: [
      { symbol: "F_L", name: "Force per Length", unit: "N/m", defaultValue: 2e-7 },
      { symbol: "I1", name: "Current 1", unit: "A", defaultValue: 1 },
      { symbol: "I2", name: "Current 2", unit: "A", defaultValue: 1 },
      { symbol: "d", name: "Separation", unit: "m", defaultValue: 1 },
      { symbol: "mu0", name: "Vacuum Permeability", unit: "T·m/A", isConstant: true, defaultValue: 1.25663706e-6 }
    ],
    solveFor: {
      F_L: "(mu0 * I1 * I2) / (2 * Math.PI * d)",
      I1: "(F_L * 2 * Math.PI * d) / (mu0 * I2)",
      I2: "(F_L * 2 * Math.PI * d) / (mu0 * I1)",
      d: "(mu0 * I1 * I2) / (2 * Math.PI * F_L)"
    },
    solveSteps: {},
    latexSolveSteps: {}
  },
  {
    id: "capacitor_energy",
    name: "Energy in Capacitor",
    chapterId: "electrostatics",
    equation: "U = 0.5 * C * V * V",
    latexEquation: "U = \\frac{1}{2} C V^2",
    description: "Calculates the energy stored in a charged capacitor.",
    variables: [
      { symbol: "U", name: "Energy", unit: "J", defaultValue: 0.05 },
      { symbol: "C", name: "Capacitance", unit: "F", defaultValue: 1e-6 },
      { symbol: "V", name: "Voltage", unit: "V", defaultValue: 100 }
    ],
    solveFor: {
      U: "0.5 * C * V * V",
      C: "(2 * U) / (V * V)",
      V: "Math.sqrt((2 * U) / C)"
    },
    solveSteps: {},
    latexSolveSteps: {}
  }
`;

// Insert the new formulas right after `export const formulas: Formula[] = [`
const replaceRegex = /(export const formulas:\s*Formula\[\]\s*=\s*\[)/;
const updatedContent = content.replace(replaceRegex, `$1\n${newFormulas},`);

fs.writeFileSync('src/data/physicsData.ts', updatedContent);
