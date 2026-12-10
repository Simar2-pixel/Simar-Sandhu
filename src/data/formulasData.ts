import { Formula } from '../types';

export const FORMULAS_DATA: Formula[] = [
  // 1. Coulomb's Law
  {
    id: 'coulombs_law',
    visualizationId: 'coulombs_law',
    name: "Coulomb's Law",
    chapterId: 'ch1_electric_charges',
    equation: 'F = (k * |q1 * q2|) / r^2',
    latexEquation: 'F = \\frac{1}{4\\pi\\varepsilon_0} \\frac{|q_1 q_2|}{r^2}',
    description: 'Electrostatic force between two point charges in vacuum.',
    variables: [
      { symbol: 'F', name: 'Electrostatic Force', unit: 'N', defaultValue: 8.99, min: 0, max: 1e6, step: 0.1 },
      { symbol: 'k', name: 'Coulomb Constant (1/4πε₀)', unit: 'N·m²/C²', defaultValue: 8.99e9, isConstant: true },
      { symbol: 'q1', name: 'Charge 1', unit: 'C', defaultValue: 1e-6, min: -1e-2, max: 1e-2, step: 1e-7 },
      { symbol: 'q2', name: 'Charge 2', unit: 'C', defaultValue: 1e-6, min: -1e-2, max: 1e-2, step: 1e-7 },
      { symbol: 'r', name: 'Separation Distance', unit: 'm', defaultValue: 1.0, min: 0.001, max: 100, step: 0.01 }
    ],
    solveFor: {
      F: '(k * Math.abs(q1 * q2)) / (r * r)',
      q1: '(F * r * r) / (k * Math.abs(q2))',
      q2: '(F * r * r) / (k * Math.abs(q1))',
      r: 'Math.sqrt((k * Math.abs(q1 * q2)) / F)'
    },
    solveSteps: {
      F: ['F = (k * |q1 * q2|) / r²', 'Multiply charges and Coulomb constant k', 'Divide by r²'],
      q1: ['|q1| = (F * r²) / (k * |q2|)', 'Cross multiply by r²', 'Divide by (k * |q2|)'],
      q2: ['|q2| = (F * r²) / (k * |q1|)', 'Cross multiply by r²', 'Divide by (k * |q1|)'],
      r: ['r² = (k * |q1 * q2|) / F', 'Take the square root: r = √[(k * |q1 * q2|) / F]']
    },
    latexSolveSteps: {
      F: ['F = \\frac{k |q_1 q_2|}{r^2}'],
      q1: ['|q_1| = \\frac{F r^2}{k |q_2|}'],
      q2: ['|q_2| = \\frac{F r^2}{k |q_1|}'],
      r: ['r = \\sqrt{\\frac{k |q_1 q_2|}{F}}']
    }
  },

  // 2. Axial Electric Field of Dipole
  {
    id: 'dipole_axial_field',
    visualizationId: 'dipole_axial',
    name: 'Electric Field on Axial Line of Dipole',
    chapterId: 'ch1_electric_charges',
    equation: 'E = (k * 2 * p) / r^3',
    latexEquation: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2p}{r^3}',
    description: 'Electric field intensity along the axis of a short electric dipole.',
    variables: [
      { symbol: 'E', name: 'Electric Field', unit: 'N/C', defaultValue: 17980, min: 0, max: 1e8, step: 10 },
      { symbol: 'k', name: 'Coulomb Constant', unit: 'N·m²/C²', defaultValue: 8.99e9, isConstant: true },
      { symbol: 'p', name: 'Dipole Moment', unit: 'C·m', defaultValue: 1e-9, min: 1e-15, max: 1e-3, step: 1e-10 },
      { symbol: 'r', name: 'Distance from Center', unit: 'm', defaultValue: 0.1, min: 0.001, max: 10, step: 0.005 }
    ],
    solveFor: {
      E: '(k * 2 * p) / Math.pow(r, 3)',
      p: '(E * Math.pow(r, 3)) / (2 * k)',
      r: 'Math.cbrt((2 * k * p) / E)'
    },
    solveSteps: {
      E: ['E = (2 * k * p) / r³', 'Multiply 2 * k * p', 'Divide by r³'],
      p: ['p = (E * r³) / (2 * k)', 'Cross multiply by r³ and divide by 2k'],
      r: ['r³ = (2 * k * p) / E', 'Take the cube root: r = ∛[(2kp)/E]']
    },
    latexSolveSteps: {
      E: ['E = \\frac{2 k p}{r^3}'],
      p: ['p = \\frac{E r^3}{2 k}'],
      r: ['r = \\sqrt[3]{\\frac{2 k p}{E}}']
    }
  },

  // 3. Equatorial Electric Field of Dipole
  {
    id: 'dipole_equatorial_field',
    visualizationId: 'dipole_axial',
    name: 'Electric Field on Equatorial Line of Dipole',
    chapterId: 'ch1_electric_charges',
    equation: 'E = (k * p) / r^3',
    latexEquation: 'E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^3}',
    description: 'Electric field on the perpendicular bisector of a short dipole.',
    variables: [
      { symbol: 'E', name: 'Electric Field', unit: 'N/C', defaultValue: 8990, min: 0, max: 1e8, step: 10 },
      { symbol: 'k', name: 'Coulomb Constant', unit: 'N·m²/C²', defaultValue: 8.99e9, isConstant: true },
      { symbol: 'p', name: 'Dipole Moment', unit: 'C·m', defaultValue: 1e-9, min: 1e-15, max: 1e-3, step: 1e-10 },
      { symbol: 'r', name: 'Distance from Center', unit: 'm', defaultValue: 0.1, min: 0.001, max: 10, step: 0.005 }
    ],
    solveFor: {
      E: '(k * p) / Math.pow(r, 3)',
      p: '(E * Math.pow(r, 3)) / k,',
      r: 'Math.cbrt((k * p) / E)'
    },
    solveSteps: {
      E: ['E = (k * p) / r³'],
      p: ['p = (E * r³) / k'],
      r: ['r = ∛[(k * p) / E]']
    },
    latexSolveSteps: {
      E: ['E = \\frac{k p}{r^3}'],
      p: ['p = \\frac{E r^3}{k}'],
      r: ['r = \\sqrt[3]{\\frac{k p}{E}}']
    }
  },

  // 4. Torque on Electric Dipole
  {
    id: 'dipole_torque',
    visualizationId: 'dipole_axial',
    name: 'Torque on Electric Dipole',
    chapterId: 'ch1_electric_charges',
    equation: 'tau = p * E * sin(theta)',
    latexEquation: '\\tau = p E \\sin\\theta',
    description: 'Torque experienced by an electric dipole in a uniform electric field.',
    variables: [
      { symbol: 'tau', name: 'Torque', unit: 'N·m', defaultValue: 1e-4, min: 0, max: 100, step: 1e-5 },
      { symbol: 'p', name: 'Dipole Moment', unit: 'C·m', defaultValue: 4e-9, min: 1e-15, max: 1e-3, step: 1e-10 },
      { symbol: 'E', name: 'Electric Field', unit: 'N/C', defaultValue: 5e4, min: 0, max: 1e8, step: 100 },
      { symbol: 'theta', name: 'Angle with Field', unit: 'deg', defaultValue: 30, min: 0, max: 180, step: 1 }
    ],
    solveFor: {
      tau: 'p * E * Math.sin((theta * Math.PI) / 180)',
      p: 'tau / (E * Math.sin((theta * Math.PI) / 180))',
      E: 'tau / (p * Math.sin((theta * Math.PI) / 180))',
      theta: '(Math.asin(Math.min(1, Math.max(-1, tau / (p * E)))) * 180) / Math.PI'
    },
    solveSteps: {
      tau: ['Convert θ to radians', 'τ = p * E * sin(θ)'],
      p: ['p = τ / [E * sin(θ)]'],
      E: ['E = τ / [p * sin(θ)]'],
      theta: ['sin(θ) = τ / (p * E)', 'θ = arcsin[τ / (p * E)] in degrees']
    },
    latexSolveSteps: {
      tau: ['\\tau = p E \\sin\\theta'],
      p: ['p = \\frac{\\tau}{E \\sin\\theta}'],
      E: ['E = \\frac{\\tau}{p \\sin\\theta}'],
      theta: ['\\theta = \\arcsin\\left(\\frac{\\tau}{p E}\\right)']
    }
  },

  // 5. Electric Field of Long Wire (Gauss's Law)
  {
    id: 'gauss_straight_wire',
    visualizationId: 'gauss_law',
    name: "Gauss's Law: Infinite Straight Wire",
    chapterId: 'ch1_electric_charges',
    equation: 'E = lambda / (2 * pi * eps0 * r)',
    latexEquation: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}',
    description: 'Electric field due to an infinitely long uniformly charged wire.',
    variables: [
      { symbol: 'E', name: 'Electric Field', unit: 'N/C', defaultValue: 1.8e5, min: 0, max: 1e9, step: 100 },
      { symbol: 'lambda', name: 'Linear Charge Density', unit: 'C/m', defaultValue: 1e-6, min: 1e-12, max: 1e-2, step: 1e-8 },
      { symbol: 'eps0', name: 'Vacuum Permittivity', unit: 'F/m', defaultValue: 8.854e-12, isConstant: true },
      { symbol: 'r', name: 'Perpendicular Distance', unit: 'm', defaultValue: 0.1, min: 0.001, max: 50, step: 0.01 }
    ],
    solveFor: {
      E: 'lambda / (2 * Math.PI * eps0 * r)',
      lambda: 'E * 2 * Math.PI * eps0 * r',
      r: 'lambda / (2 * Math.PI * eps0 * E)'
    },
    solveSteps: {
      E: ['E = λ / (2 * π * ε₀ * r)'],
      lambda: ['λ = 2 * π * ε₀ * r * E'],
      r: ['r = λ / (2 * π * ε₀ * E)']
    },
    latexSolveSteps: {
      E: ['E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}'],
      lambda: ['\\lambda = 2\\pi\\varepsilon_0 r E'],
      r: ['r = \\frac{\\lambda}{2\\pi\\varepsilon_0 E}']
    }
  },

  // 6. Capacitor Energy
  {
    id: 'capacitor_energy',
    visualizationId: 'capacitor_energy',
    name: 'Energy Stored in a Capacitor',
    chapterId: 'ch2_potential_capacitance',
    equation: 'U = 0.5 * C * V^2',
    latexEquation: 'U = \\frac{1}{2} C V^2',
    description: 'Electrostatic potential energy stored in a charged capacitor.',
    variables: [
      { symbol: 'U', name: 'Stored Energy', unit: 'J', defaultValue: 4.5e-6, min: 0, max: 1e6, step: 1e-7 },
      { symbol: 'C', name: 'Capacitance', unit: 'F', defaultValue: 9e-10, min: 1e-15, max: 1, step: 1e-11 },
      { symbol: 'V', name: 'Potential Difference', unit: 'V', defaultValue: 100, min: 0, max: 1e5, step: 1 }
    ],
    solveFor: {
      U: '0.5 * C * Math.pow(V, 2)',
      C: '(2 * U) / Math.pow(V, 2)',
      V: 'Math.sqrt((2 * U) / C)'
    },
    solveSteps: {
      U: ['U = ½ * C * V² = 0.5 * C * V²'],
      C: ['C = (2 * U) / V²'],
      V: ['V = √[(2 * U) / C]']
    },
    latexSolveSteps: {
      U: ['U = \\frac{1}{2} C V^2'],
      C: ['C = \\frac{2U}{V^2}'],
      V: ['V = \\sqrt{\\frac{2U}{C}}']
    }
  },

  // 7. Parallel Plate Capacitance with Dielectric
  {
    id: 'capacitance_dielectric_slab',
    visualizationId: 'capacitance',
    name: 'Capacitance with Dielectric Slab',
    chapterId: 'ch2_potential_capacitance',
    equation: 'C = (eps0 * A) / (d - t * (1 - 1/K))',
    latexEquation: 'C = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\frac{1}{K}\\right)}',
    description: 'Capacitance of a parallel plate capacitor containing a dielectric slab of thickness t.',
    variables: [
      { symbol: 'C', name: 'Capacitance', unit: 'F', defaultValue: 1.77e-11, min: 1e-15, max: 1e-3, step: 1e-13 },
      { symbol: 'eps0', name: 'Permittivity ε₀', unit: 'F/m', defaultValue: 8.854e-12, isConstant: true },
      { symbol: 'A', name: 'Plate Area', unit: 'm²', defaultValue: 0.01, min: 1e-6, max: 10, step: 0.001 },
      { symbol: 'd', name: 'Plate Separation', unit: 'm', defaultValue: 0.01, min: 1e-5, max: 1, step: 0.0005 },
      { symbol: 't', name: 'Slab Thickness', unit: 'm', defaultValue: 0.005, min: 0, max: 1, step: 0.0005 },
      { symbol: 'K', name: 'Dielectric Constant', unit: 'ratio', defaultValue: 4.0, min: 1, max: 1000, step: 0.1 }
    ],
    solveFor: {
      C: '(eps0 * A) / (d - t * (1 - 1 / K))',
      A: '(C * (d - t * (1 - 1 / K))) / eps0',
      d: '((eps0 * A) / C) + t * (1 - 1 / K)'
    },
    solveSteps: {
      C: ['Effective separation d_eff = d - t(1 - 1/K)', 'C = (ε₀ * A) / d_eff'],
      A: ['A = [C * (d - t(1 - 1/K))] / ε₀'],
      d: ['d = (ε₀ * A / C) + t(1 - 1/K)']
    },
    latexSolveSteps: {
      C: ['C = \\frac{\\varepsilon_0 A}{d - t(1 - 1/K)}'],
      A: ['A = \\frac{C [d - t(1 - 1/K)]}{\\varepsilon_0}'],
      d: ['d = \\frac{\\varepsilon_0 A}{C} + t\\left(1 - \\frac{1}{K}\\right)']
    }
  },

  // 8. Drift Velocity & Current
  {
    id: 'drift_velocity',
    visualizationId: 'drift_velocity',
    name: 'Current and Drift Velocity',
    chapterId: 'ch3_current_electricity',
    equation: 'I = n * A * e * vd',
    latexEquation: 'I = n A e v_d',
    description: 'Electric current in terms of electron density, cross-sectional area, and drift velocity.',
    variables: [
      { symbol: 'I', name: 'Electric Current', unit: 'A', defaultValue: 1.5, min: 0, max: 1000, step: 0.1 },
      { symbol: 'n', name: 'Free Electron Density', unit: 'm⁻³', defaultValue: 8.5e28, min: 1e20, max: 1e30, step: 1e26 },
      { symbol: 'A', name: 'Cross-sectional Area', unit: 'm²', defaultValue: 1e-6, min: 1e-10, max: 1, step: 1e-7 },
      { symbol: 'e', name: 'Elementary Charge', unit: 'C', defaultValue: 1.6e-19, isConstant: true },
      { symbol: 'vd', name: 'Drift Velocity', unit: 'm/s', defaultValue: 1.1e-4, min: 0, max: 10, step: 1e-6 }
    ],
    solveFor: {
      I: 'n * A * e * vd',
      vd: 'I / (n * A * e)',
      n: 'I / (A * e * vd)',
      A: 'I / (n * e * vd)'
    },
    solveSteps: {
      I: ['I = n * A * e * v_d'],
      vd: ['v_d = I / (n * A * e)'],
      n: ['n = I / (A * e * v_d)'],
      A: ['A = I / (n * e * v_d)']
    },
    latexSolveSteps: {
      I: ['I = n A e v_d'],
      vd: ['v_d = \\frac{I}{n A e}'],
      n: ['n = \\frac{I}{A e v_d}'],
      A: ['A = \\frac{I}{n e v_d}']
    }
  },

  // 9. Resistance & Resistivity
  {
    id: 'resistance_resistivity',
    visualizationId: 'resistivity',
    name: 'Resistance and Resistivity',
    chapterId: 'ch3_current_electricity',
    equation: 'R = rho * (L / A)',
    latexEquation: 'R = \\rho \\frac{L}{A}',
    description: 'Electrical resistance of a uniform conductor.',
    variables: [
      { symbol: 'R', name: 'Resistance', unit: 'Ω', defaultValue: 1.7, min: 0, max: 1e8, step: 0.1 },
      { symbol: 'rho', name: 'Resistivity', unit: 'Ω·m', defaultValue: 1.7e-8, min: 1e-12, max: 1e16, step: 1e-9 },
      { symbol: 'L', name: 'Conductor Length', unit: 'm', defaultValue: 100, min: 0.01, max: 1e6, step: 1 },
      { symbol: 'A', name: 'Cross-sectional Area', unit: 'm²', defaultValue: 1e-6, min: 1e-10, max: 1, step: 1e-7 }
    ],
    solveFor: {
      R: 'rho * (L / A)',
      rho: '(R * A) / L',
      L: '(R * A) / rho',
      A: '(rho * L) / R'
    },
    solveSteps: {
      R: ['R = ρ * (L / A)'],
      rho: ['ρ = (R * A) / L'],
      L: ['L = (R * A) / ρ'],
      A: ['A = (ρ * L) / R']
    },
    latexSolveSteps: {
      R: ['R = \\rho \\frac{L}{A}'],
      rho: ['\\rho = \\frac{R A}{L}'],
      L: ['L = \\frac{R A}{\\rho}'],
      A: ['A = \\frac{\\rho L}{R}']
    }
  },

  // 10. Biot-Savart Circular Loop Axis
  {
    id: 'biot_savart_loop_axis',
    visualizationId: 'biot_savart',
    name: 'Magnetic Field on Loop Axis',
    chapterId: 'ch4_moving_charges_magnetism',
    equation: 'B = (mu0 * I * R^2) / (2 * (R^2 + x^2)^(3/2))',
    latexEquation: 'B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}',
    description: 'Axial magnetic field generated by a circular current-carrying loop.',
    variables: [
      { symbol: 'B', name: 'Magnetic Field', unit: 'T', defaultValue: 1.25e-4, min: 0, max: 100, step: 1e-6 },
      { symbol: 'mu0', name: 'Permeability μ₀', unit: 'T·m/A', defaultValue: 1.2566e-6, isConstant: true },
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 10, min: 0, max: 1000, step: 0.5 },
      { symbol: 'R', name: 'Loop Radius', unit: 'm', defaultValue: 0.05, min: 0.001, max: 10, step: 0.005 },
      { symbol: 'x', name: 'Axial Distance', unit: 'm', defaultValue: 0.0, min: 0, max: 10, step: 0.005 }
    ],
    solveFor: {
      B: '(mu0 * I * Math.pow(R, 2)) / (2 * Math.pow(Math.pow(R, 2) + Math.pow(x, 2), 1.5))',
      I: '(B * 2 * Math.pow(Math.pow(R, 2) + Math.pow(x, 2), 1.5)) / (mu0 * Math.pow(R, 2))'
    },
    solveSteps: {
      B: ['Compute (R² + x²)^(3/2)', 'B = (μ₀ * I * R²) / [2 * (R² + x²)^(3/2)]'],
      I: ['I = [2 * B * (R² + x²)^(3/2)] / (μ₀ * R²)']
    },
    latexSolveSteps: {
      B: ['B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}'],
      I: ['I = \\frac{2 B (R^2 + x^2)^{3/2}}{\\mu_0 R^2}']
    }
  },

  // 11. Force between Parallel Wires
  {
    id: 'force_parallel_wires',
    visualizationId: 'force_between_wires',
    name: 'Force between Parallel Conductors',
    chapterId: 'ch4_moving_charges_magnetism',
    equation: 'f = (mu0 * I1 * I2) / (2 * pi * d)',
    latexEquation: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
    description: 'Force per unit length between two infinitely long parallel current-carrying wires.',
    variables: [
      { symbol: 'f', name: 'Force per unit length (F/L)', unit: 'N/m', defaultValue: 2e-7, min: 0, max: 100, step: 1e-8 },
      { symbol: 'mu0', name: 'Permeability μ₀', unit: 'T·m/A', defaultValue: 1.2566e-6, isConstant: true },
      { symbol: 'I1', name: 'Current in Wire 1', unit: 'A', defaultValue: 1.0, min: 0, max: 1000, step: 0.1 },
      { symbol: 'I2', name: 'Current in Wire 2', unit: 'A', defaultValue: 1.0, min: 0, max: 1000, step: 0.1 },
      { symbol: 'd', name: 'Separation Distance', unit: 'm', defaultValue: 1.0, min: 0.001, max: 50, step: 0.01 }
    ],
    solveFor: {
      f: '(mu0 * I1 * I2) / (2 * Math.PI * d)',
      I1: '(f * 2 * Math.PI * d) / (mu0 * I2)',
      I2: '(f * 2 * Math.PI * d) / (mu0 * I1)',
      d: '(mu0 * I1 * I2) / (2 * Math.PI * f)'
    },
    solveSteps: {
      f: ['f = (μ₀ * I₁ * I₂) / (2π * d)'],
      I1: ['I₁ = (2π * d * f) / (μ₀ * I₂)'],
      I2: ['I₂ = (2π * d * f) / (μ₀ * I₁)'],
      d: ['d = (μ₀ * I₁ * I₂) / (2π * f)']
    },
    latexSolveSteps: {
      f: ['\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}'],
      I1: ['I_1 = \\frac{2\\pi d (F/L)}{\\mu_0 I_2}'],
      I2: ['I_2 = \\frac{2\\pi d (F/L)}{\\mu_0 I_1}'],
      d: ['d = \\frac{\\mu_0 I_1 I_2}{2\\pi (F/L)}']
    }
  },

  // 12. Motional EMF
  {
    id: 'motional_emf',
    visualizationId: 'faradays_law',
    name: 'Motional EMF',
    chapterId: 'ch6_emi',
    equation: 'eps = B * v * l',
    latexEquation: '\\mathcal{E} = B v l',
    description: 'Induced EMF across a conductor moving through a magnetic field.',
    variables: [
      { symbol: 'eps', name: 'Induced EMF', unit: 'V', defaultValue: 2.0, min: 0, max: 1e5, step: 0.1 },
      { symbol: 'B', name: 'Magnetic Field', unit: 'T', defaultValue: 0.5, min: 0, max: 100, step: 0.05 },
      { symbol: 'v', name: 'Velocity', unit: 'm/s', defaultValue: 4.0, min: 0, max: 1000, step: 0.1 },
      { symbol: 'l', name: 'Length of Conductor', unit: 'm', defaultValue: 1.0, min: 0.01, max: 100, step: 0.05 }
    ],
    solveFor: {
      eps: 'B * v * l',
      B: 'eps / (v * l)',
      v: 'eps / (B * l)',
      l: 'eps / (B * v)'
    },
    solveSteps: {
      eps: ['ε = B * v * l'],
      B: ['B = ε / (v * l)'],
      v: ['v = ε / (B * l)'],
      l: ['l = ε / (B * v)']
    },
    latexSolveSteps: {
      eps: ['\\mathcal{E} = B v l'],
      B: ['B = \\frac{\\mathcal{E}}{v l}'],
      v: ['v = \\frac{\\mathcal{E}}{B l}'],
      l: ['l = \\frac{\\mathcal{E}}{B v}']
    }
  },

  // 13. Series LCR Resonant Frequency
  {
    id: 'lcr_resonant_frequency',
    visualizationId: 'ac_rms_current',
    name: 'Series LCR Resonant Frequency',
    chapterId: 'ch7_alternating_currents',
    equation: 'f0 = 1 / (2 * pi * sqrt(L * C))',
    latexEquation: 'f_0 = \\frac{1}{2\\pi\\sqrt{LC}}',
    description: 'Natural resonant frequency of an LCR series electrical circuit.',
    variables: [
      { symbol: 'f0', name: 'Resonant Frequency', unit: 'Hz', defaultValue: 21.96, min: 0, max: 1e9, step: 0.1 },
      { symbol: 'L', name: 'Inductance', unit: 'H', defaultValue: 1.5, min: 1e-9, max: 100, step: 0.05 },
      { symbol: 'C', name: 'Capacitance', unit: 'F', defaultValue: 35e-6, min: 1e-15, max: 1, step: 1e-6 }
    ],
    solveFor: {
      f0: '1 / (2 * Math.PI * Math.sqrt(L * C))',
      L: '1 / (4 * Math.PI * Math.PI * Math.pow(f0, 2) * C)',
      C: '1 / (4 * Math.PI * Math.PI * Math.pow(f0, 2) * L)'
    },
    solveSteps: {
      f0: ['f₀ = 1 / [2π √(LC)]'],
      L: ['L = 1 / [4π² f₀² C]'],
      C: ['C = 1 / [4π² f₀² L]']
    },
    latexSolveSteps: {
      f0: ['f_0 = \\frac{1}{2\\pi\\sqrt{LC}}'],
      L: ['L = \\frac{1}{4\\pi^2 f_0^2 C}'],
      C: ['C = \\frac{1}{4\\pi^2 f_0^2 L}']
    }
  },

  // 14. Lens Maker's Formula
  {
    id: 'lens_makers_formula',
    visualizationId: 'lens_makers',
    name: "Lens Maker's Formula",
    chapterId: 'ch9_ray_optics',
    equation: '1/f = (mu - 1) * (1/R1 - 1/R2)',
    latexEquation: '\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
    description: 'Focal length of a thin lens in terms of refractive index and surface radii of curvature.',
    variables: [
      { symbol: 'f', name: 'Focal Length', unit: 'm', defaultValue: 0.24, min: -10, max: 10, step: 0.01 },
      { symbol: 'mu', name: 'Refractive Index', unit: 'ratio', defaultValue: 1.5, min: 1.0, max: 4.0, step: 0.01 },
      { symbol: 'R1', name: 'Radius 1', unit: 'm', defaultValue: 0.2, min: -10, max: 10, step: 0.01 },
      { symbol: 'R2', name: 'Radius 2', unit: 'm', defaultValue: -0.3, min: -10, max: 10, step: 0.01 }
    ],
    solveFor: {
      f: '1 / ((mu - 1) * ((1 / R1) - (1 / R2)))',
      mu: '(1 / (f * ((1 / R1) - (1 / R2)))) + 1',
      R1: '1 / ((1 / (f * (mu - 1))) + (1 / R2))',
      R2: '1 / ((1 / R1) - (1 / (f * (mu - 1))))'
    },
    solveSteps: {
      f: ['1/f = (μ - 1) * (1/R₁ - 1/R₂)', 'Invert to find focal length f'],
      mu: ['μ = 1 + [1 / (f * (1/R₁ - 1/R₂))]'],
      R1: ['1/R₁ = [1 / (f * (μ - 1))] + 1/R₂', 'Invert to find R₁'],
      R2: ['1/R₂ = 1/R₁ - [1 / (f * (μ - 1))]', 'Invert to find R₂']
    },
    latexSolveSteps: {
      f: ['f = \\frac{1}{(\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)}'],
      mu: ['\\mu = 1 + \\frac{1}{f \\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)}'],
      R1: ['R_1 = \\frac{1}{\\frac{1}{f(\\mu - 1)} + \\frac{1}{R_2}}'],
      R2: ['R_2 = \\frac{1}{\\frac{1}{R_1} - \\frac{1}{f(\\mu - 1)}}']
    }
  },

  // 15. Prism Minimum Deviation
  {
    id: 'prism_refraction',
    visualizationId: 'lens_formula',
    name: 'Prism Refractive Index & Deviation',
    chapterId: 'ch9_ray_optics',
    equation: 'mu = sin((A + dm)/2) / sin(A/2)',
    latexEquation: '\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}',
    description: 'Refractive index of a triangular prism in terms of apex angle A and minimum deviation δ_m.',
    variables: [
      { symbol: 'mu', name: 'Refractive Index', unit: 'ratio', defaultValue: 1.5, min: 1.0, max: 3.5, step: 0.01 },
      { symbol: 'A', name: 'Angle of Prism', unit: 'deg', defaultValue: 60, min: 1, max: 120, step: 1 },
      { symbol: 'dm', name: 'Angle of Minimum Deviation', unit: 'deg', defaultValue: 37.18, min: 0, max: 90, step: 0.5 }
    ],
    solveFor: {
      mu: 'Math.sin(((A + dm) / 2) * (Math.PI / 180)) / Math.sin((A / 2) * (Math.PI / 180))',
      dm: '(2 * Math.asin(Math.min(1, Math.max(-1, mu * Math.sin((A / 2) * (Math.PI / 180))))) * (180 / Math.PI)) - A'
    },
    solveSteps: {
      mu: ['i = (A + δ_m) / 2, r = A / 2', 'μ = sin(i) / sin(r)'],
      dm: ['sin[(A + δ_m)/2] = μ * sin(A/2)', 'δ_m = 2 * arcsin[μ * sin(A/2)] - A']
    },
    latexSolveSteps: {
      mu: ['\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}'],
      dm: ['\\delta_m = 2\\arcsin\\left(\\mu \\sin\\frac{A}{2}\\right) - A']
    }
  },

  // 16. YDSE Fringe Width
  {
    id: 'ydse_fringe_width',
    visualizationId: 'ydse_fringe',
    name: 'YDSE Fringe Width',
    chapterId: 'ch10_wave_optics',
    equation: 'beta = (lambda * D) / d',
    latexEquation: '\\beta = \\frac{\\lambda D}{d}',
    description: 'Fringe separation width in Young’s double slit interference experiment.',
    variables: [
      { symbol: 'beta', name: 'Fringe Width', unit: 'm', defaultValue: 0.003, min: 1e-6, max: 1, step: 1e-4 },
      { symbol: 'lambda', name: 'Light Wavelength', unit: 'm', defaultValue: 6e-7, min: 1e-9, max: 1e-3, step: 1e-8 },
      { symbol: 'D', name: 'Slit-to-Screen Distance', unit: 'm', defaultValue: 1.4, min: 0.1, max: 20, step: 0.1 },
      { symbol: 'd', name: 'Slit Separation', unit: 'm', defaultValue: 2.8e-4, min: 1e-6, max: 0.1, step: 1e-5 }
    ],
    solveFor: {
      beta: '(lambda * D) / d',
      lambda: '(beta * d) / D',
      D: '(beta * d) / lambda',
      d: '(lambda * D) / beta'
    },
    solveSteps: {
      beta: ['β = (λ * D) / d'],
      lambda: ['λ = (β * d) / D'],
      D: ['D = (β * d) / λ'],
      d: ['d = (λ * D) / β']
    },
    latexSolveSteps: {
      beta: ['\\beta = \\frac{\\lambda D}{d}'],
      lambda: ['\\lambda = \\frac{\\beta d}{D}'],
      D: ['D = \\frac{\\beta d}{\\lambda}'],
      d: ['d = \\frac{\\lambda D}{\\beta}']
    }
  },

  // 17. Einstein's Photoelectric Equation
  {
    id: 'photoelectric_equation',
    visualizationId: 'photoelectric',
    name: "Einstein's Photoelectric Equation",
    chapterId: 'ch11_dual_nature',
    equation: 'Kmax = (h * nu) - phi0',
    latexEquation: 'K_{\\text{max}} = h\\nu - \\Phi_0',
    description: 'Maximum kinetic energy of photoelectrons emitted by incident radiation.',
    variables: [
      { symbol: 'Kmax', name: 'Max Kinetic Energy', unit: 'J', defaultValue: 1.6e-19, min: 0, max: 1e-15, step: 1e-20 },
      { symbol: 'h', name: "Planck's Constant", unit: 'J·s', defaultValue: 6.63e-34, isConstant: true },
      { symbol: 'nu', name: 'Incident Frequency', unit: 'Hz', defaultValue: 1e15, min: 1e12, max: 1e20, step: 1e13 },
      { symbol: 'phi0', name: 'Work Function', unit: 'J', defaultValue: 5.03e-19, min: 1e-21, max: 1e-17, step: 1e-20 }
    ],
    solveFor: {
      Kmax: '(h * nu) - phi0',
      nu: '(Kmax + phi0) / h',
      phi0: '(h * nu) - Kmax'
    },
    solveSteps: {
      Kmax: ['Photon energy E = h * ν', 'K_max = E - Φ₀ = (h * ν) - Φ₀'],
      nu: ['ν = (K_max + Φ₀) / h'],
      phi0: ['Φ₀ = (h * ν) - K_max']
    },
    latexSolveSteps: {
      Kmax: ['K_{\\text{max}} = h\\nu - \\Phi_0'],
      nu: ['\\nu = \\frac{K_{\\text{max}} + \\Phi_0}{h}'],
      phi0: ['\\Phi_0 = h\\nu - K_{\\text{max}}']
    }
  },

  // 18. De Broglie Wavelength
  {
    id: 'de_broglie_wavelength',
    visualizationId: 'wave_equation',
    name: 'De Broglie Wavelength of Electron',
    chapterId: 'ch11_dual_nature',
    equation: 'lambda = 1.227e-9 / sqrt(V)',
    latexEquation: '\\lambda = \\frac{1.227}{\\sqrt{V}} \\text{ nm}',
    description: 'Matter wavelength of an electron accelerated through potential difference V.',
    variables: [
      { symbol: 'lambda', name: 'De Broglie Wavelength', unit: 'm', defaultValue: 1.227e-10, min: 1e-15, max: 1e-6, step: 1e-12 },
      { symbol: 'V', name: 'Accelerating Voltage', unit: 'V', defaultValue: 100, min: 0.1, max: 1e6, step: 1 }
    ],
    solveFor: {
      lambda: '1.227e-9 / Math.sqrt(V)',
      V: 'Math.pow(1.227e-9 / lambda, 2)'
    },
    solveSteps: {
      lambda: ['λ = 1.227 × 10⁻⁹ / √V'],
      V: ['V = (1.227 × 10⁻⁹ / λ)²']
    },
    latexSolveSteps: {
      lambda: ['\\lambda = \\frac{1.227 \\times 10^{-9}}{\\sqrt{V}}'],
      V: ['V = \\left(\\frac{1.227 \\times 10^{-9}}{\\lambda}\\right)^2']
    }
  },

  // 19. Bohr Energy Levels
  {
    id: 'bohr_radius_energy',
    visualizationId: 'bohr_energy',
    name: 'Bohr Hydrogen Energy Levels',
    chapterId: 'ch12_atoms',
    equation: 'En = -13.6 / (n^2)',
    latexEquation: 'E_n = -\\frac{13.6}{n^2} \\text{ eV}',
    description: 'Quantized energy of an electron in the nth orbit of Hydrogen.',
    variables: [
      { symbol: 'En', name: 'Orbital Energy', unit: 'eV', defaultValue: -13.6, min: -100, max: 0, step: 0.1 },
      { symbol: 'n', name: 'Principal Quantum Number', unit: 'integer', defaultValue: 1, min: 1, max: 20, step: 1 }
    ],
    solveFor: {
      En: '-13.6 / Math.pow(n, 2)',
      n: 'Math.round(Math.sqrt(Math.abs(-13.6 / En)))'
    },
    solveSteps: {
      En: ['E_n = -13.6 / n² (in eV)'],
      n: ['n = √[|-13.6 / E_n|]']
    },
    latexSolveSteps: {
      En: ['E_n = -\\frac{13.6}{n^2}'],
      n: ['n = \\sqrt{\\left|\\frac{-13.6}{E_n}\\right|}']
    }
  },

  // 20. Radioactive Decay Law
  {
    id: 'radioactive_decay',
    visualizationId: 'radioactive_decay',
    name: 'Radioactive Half-Life & Decay Constant',
    chapterId: 'ch13_nuclei',
    equation: 'Thalf = 0.693 / lambda_decay',
    latexEquation: 'T_{1/2} = \\frac{0.693}{\\lambda}',
    description: 'Relation between half-life and radioactive decay constant.',
    variables: [
      { symbol: 'Thalf', name: 'Half-Life', unit: 's', defaultValue: 328320, min: 1e-12, max: 1e18, step: 100 },
      { symbol: 'lambda_decay', name: 'Decay Constant (λ)', unit: 's⁻¹', defaultValue: 2.11e-6, min: 1e-20, max: 1e12, step: 1e-8 }
    ],
    solveFor: {
      Thalf: '0.693147 / lambda_decay',
      lambda_decay: '0.693147 / Thalf'
    },
    solveSteps: {
      Thalf: ['T_(1/2) = ln(2) / λ ≈ 0.693 / λ'],
      lambda_decay: ['λ = 0.693 / T_(1/2)']
    },
    latexSolveSteps: {
      Thalf: ['T_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda}'],
      lambda_decay: ['\\lambda = \\frac{0.693}{T_{1/2}}']
    }
  },

  // 21. Semiconductor Electrical Conductivity
  {
    id: 'semiconductor_conductivity',
    visualizationId: 'semiconductor_current',
    name: 'Semiconductor Electrical Conductivity',
    chapterId: 'ch14_semiconductors',
    equation: 'sigma = e * (ne * mue + nh * muh)',
    latexEquation: '\\sigma = e(n_e \\mu_e + n_h \\mu_h)',
    description: 'Electrical conductivity of a semiconductor in terms of electron and hole mobilities.',
    variables: [
      { symbol: 'sigma', name: 'Electrical Conductivity', unit: 'S/m', defaultValue: 2.12, min: 0, max: 1e8, step: 0.05 },
      { symbol: 'e', name: 'Elementary Charge', unit: 'C', defaultValue: 1.6e-19, isConstant: true },
      { symbol: 'ne', name: 'Electron Concentration', unit: 'm⁻³', defaultValue: 8e19, min: 1e12, max: 1e26, step: 1e18 },
      { symbol: 'mue', name: 'Electron Mobility', unit: 'm²/(V·s)', defaultValue: 0.135, min: 0.001, max: 10, step: 0.005 },
      { symbol: 'nh', name: 'Hole Concentration', unit: 'm⁻³', defaultValue: 5e19, min: 1e12, max: 1e26, step: 1e18 },
      { symbol: 'muh', name: 'Hole Mobility', unit: 'm²/(V·s)', defaultValue: 0.048, min: 0.001, max: 10, step: 0.005 }
    ],
    solveFor: {
      sigma: 'e * (ne * mue + nh * muh)',
      ne: '(sigma / e - nh * muh) / mue',
      nh: '(sigma / e - ne * mue) / muh'
    },
    solveSteps: {
      sigma: ['σ = e * (n_e * μ_e + n_h * μ_h)'],
      ne: ['n_e = (σ/e - n_h * μ_h) / μ_e'],
      nh: ['n_h = (σ/e - n_e * μ_e) / μ_h']
    },
    latexSolveSteps: {
      sigma: ['\\sigma = e(n_e \\mu_e + n_h \\mu_h)'],
      ne: ['n_e = \\frac{\\sigma/e - n_h \\mu_h}{\\mu_e}'],
      nh: ['n_h = \\frac{\\sigma/e - n_e \\mu_e}{\\mu_h}']
    }
  }
];
