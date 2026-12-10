import { Chapter } from '../types';

export interface CurriculumUnitSummary {
  unitNumber: number;
  unitTitle: string;
  chapters: {
    chapterNumber: number;
    title: string;
    simulations: { id: string; name: string; description: string }[];
    katexDerivations: { title: string; math: string }[];
  }[];
}

export const ISC_CURRICULUM_SYLLABUS_MATRIX: CurriculumUnitSummary[] = [
  {
    unitNumber: 1,
    unitTitle: 'UNIT 1: ELECTROSTATICS',
    chapters: [
      {
        chapterNumber: 1,
        title: 'CHAPTER 1: ELECTRIC CHARGES AND FIELDS',
        simulations: [
          { id: 'sim_1_1', name: 'Simulation 1.1', description: "Coulomb's Force Vector Fields mapping point charges (+q and -q)." },
          { id: 'sim_1_2', name: 'Simulation 1.2', description: 'Electric Dipole Equipotential Curvatures and vector line arrays.' },
          { id: 'sim_1_3', name: 'Simulation 1.3', description: 'Flux distribution through a spherical/cylindrical Gaussian Surface plane.' }
        ],
        katexDerivations: [
          { title: 'Electric Field along the Axial Line of a Dipole', math: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\cdot \\frac{2p}{r^3}' },
          { title: 'Electric Field along the Equatorial Line of a Dipole', math: 'E_{\\text{equatorial}} = \\frac{1}{4\\pi\\varepsilon_0} \\cdot \\frac{p}{r^3}' },
          { title: "Infinite Straight Line Wire Field via Gauss's Theorem", math: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}' },
          { title: 'Field Due to an Infinite Thin Plane Sheet of Charge', math: 'E = \\frac{\\sigma}{2\\varepsilon_0}' },
          { title: 'Field Inside a Thin Spherical Charged Shell (r < R)', math: 'E_{\\text{inside}} = 0' },
          { title: 'Field Outside a Thin Spherical Charged Shell (r > R)', math: 'E_{\\text{outside}} = \\frac{1}{4\\pi\\varepsilon_0} \\cdot \\frac{q}{r^2}' }
        ]
      },
      {
        chapterNumber: 2,
        title: 'CHAPTER 2: ELECTROSTATIC POTENTIAL AND CAPACITANCE',
        simulations: [
          { id: 'sim_2_1', name: 'Simulation 2.1', description: '3D Equipotential scalar surfaces contour generator.' },
          { id: 'sim_2_2', name: 'Simulation 2.2', description: 'Parallel Plate Capacitor displacement with interactive Dielectric constant (K) tracking.' },
          { id: 'sim_2_3', name: 'Simulation 2.3', description: 'Energy density storage variations during Series and Parallel configuration switching.' }
        ],
        katexDerivations: [
          { title: "Potential at a Distance 'r' due to a Point Charge", math: 'V = \\frac{1}{4\\pi\\varepsilon_0} \\cdot \\frac{q}{r}' },
          { title: 'Capacitance of a Standard Parallel Plate Capacitor', math: 'C = \\frac{\\varepsilon_0 A}{d}' },
          { title: 'Capacitance with a Dielectric Slab inserted (Thickness t < d)', math: 'C = \\frac{\\varepsilon_0 A}{d - t \\left(1 - \\frac{1}{K}\\right)}' },
          { title: 'Total Energy Stored inside an active Capacitor', math: 'U = \\frac{1}{2} C V^2 = \\frac{Q^2}{2C}' },
          { title: 'Energy Density within an Electrostatic Field space', math: 'u = \\frac{1}{2} \\varepsilon_0 E^2' }
        ]
      }
    ]
  },
  {
    unitNumber: 2,
    unitTitle: 'UNIT 2: CURRENT ELECTRICITY',
    chapters: [
      {
        chapterNumber: 3,
        title: 'CHAPTER 3: CURRENT ELECTRICITY',
        simulations: [
          { id: 'sim_3_1', name: 'Simulation 3.1', description: 'Microscopic Particle Drift Velocity wire lattice scattering model.' },
          { id: 'sim_3_2', name: 'Simulation 3.2', description: 'Temperature Coefficient vs Electrical Resistance curve plotter.' },
          { id: 'sim_3_3', name: 'Simulation 3.3', description: "Multi-loop Kirchhoff's Matrix Network node mesh current solver." },
          { id: 'sim_3_4', name: 'Simulation 3.4', description: 'Wheatstone Bridge null deflection sliding key visual calibration.' }
        ],
        katexDerivations: [
          { title: 'Vector Velocity Equation for Atomic Electron Drift', math: 'v_d = \\frac{e E \\tau}{m}' },
          { title: 'Microscopic Functional Relation of Current and Drift Velocity', math: 'I = n A e v_d' },
          { title: 'Internal Resistivity Derived from Lattice Constants', math: '\\rho = \\frac{m}{n e^2 \\tau}' },
          { title: 'Wheatstone Bridge Balanced Network Proportionality', math: '\\frac{P}{Q} = \\frac{R}{S}' },
          { title: 'Comparison of EMF of Two Primary Cells using a Potentiometer', math: '\\frac{E_1}{E_2} = \\frac{l_1}{l_2}' },
          { title: 'Internal Resistance of a Cell via Potentiometer Balance', math: 'r = R \\left(\\frac{l_1}{l_2} - 1\\right)' }
        ]
      }
    ]
  },
  {
    unitNumber: 3,
    unitTitle: 'UNIT 3: MAGNETIC EFFECTS OF CURRENT AND MAGNETISM',
    chapters: [
      {
        chapterNumber: 4,
        title: 'CHAPTER 4: MOVING CHARGES AND MAGNETISM',
        simulations: [
          { id: 'sim_4_1', name: 'Simulation 4.1', description: 'Biot-Savart vector flux fields wrapping around a 3D circular ring axis.' },
          { id: 'sim_4_2', name: 'Simulation 4.2', description: 'Uniform Lorentz Magnetic Space tracking helical motion pathways.' },
          { id: 'sim_4_3', name: 'Simulation 4.3', description: 'Solenoid wire loop concentration magnetic flux simulator.' }
        ],
        katexDerivations: [
          { title: 'Magnetic Field at the absolute Center of a Current-Carrying Loop', math: 'B = \\frac{\\mu_0 I}{2R}' },
          { title: 'Magnetic Field on the Axial Vector Position of a Circular Loop', math: 'B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{\\frac{3}{2}}}' },
          { title: "Ampere's Law Field Evaluation Inside an Infinite Solenoid", math: 'B = \\mu_0 n I' },
          { title: 'Force per Unit Length Acting Between Two Straight Parallel Conductors', math: '\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}' },
          { title: 'Mechanical Torque Exerted on a Planar Magnetic Current Loop', math: '\\tau = B I A \\sin\\theta' }
        ]
      },
      {
        chapterNumber: 5,
        title: 'CHAPTER 5: MAGNETISM AND MATTER',
        simulations: [
          { id: 'sim_5_1', name: 'Simulation 5.1', description: "Earth's Magnetic Vector Core parsing Declination and Inclination/Dip angles." },
          { id: 'sim_5_2', name: 'Simulation 5.2', description: 'Atomic spin configurations within Dia, Para, and Ferromagnetic crystal structures.' }
        ],
        katexDerivations: [
          { title: 'Earth Magnetic Vector Horizontal Component Allocation', math: 'B_H = B \\cos\\delta' },
          { title: 'Earth Magnetic Vector Vertical Component Allocation', math: 'B_V = B \\sin\\delta' },
          { title: 'Tangent of the Local Geomagnetic Angle of Dip', math: '\\tan\\delta = \\frac{B_V}{B_H}' },
          { title: 'Apparent Dip vs True Dip Formula Matrix', math: '\\tan\\delta\' = \\frac{\\tan\\delta}{\\cos\\alpha}' }
        ]
      }
    ]
  },
  {
    unitNumber: 4,
    unitTitle: 'UNIT 4: ELECTROMAGNETIC INDUCTION AND ALTERNATING CURRENTS',
    chapters: [
      {
        chapterNumber: 6,
        title: 'CHAPTER 6: ELECTROMAGNETIC INDUCTION',
        simulations: [
          { id: 'sim_6_1', name: 'Simulation 6.1', description: "Magnetic flux displacement through a moving loop validating Lenz's Law vectors." },
          { id: 'sim_6_2', name: 'Simulation 6.2', description: 'Eddy Currents heat dissipation planes visual model.' }
        ],
        katexDerivations: [
          { title: 'Induced Motional Electromotive Force Across Conductor Length', math: 'e = B v l' },
          { title: 'Self-Inductance Coefficient Evaluation for a Long Solenoid', math: 'L = \\frac{\\mu_0 n^2 A}{l}' },
          { title: 'Mutual Inductance Coefficient Between Coaxial Concentric Solenoids', math: 'M = \\frac{\\mu_0 n_1 n_2 A}{l}' }
        ]
      },
      {
        chapterNumber: 7,
        title: 'CHAPTER 7: ALTERNATING CURRENT',
        simulations: [
          { id: 'sim_7_1', name: 'Simulation 7.1', description: 'Interactive Vector Phasor Diagram generator for custom LCR configurations.' },
          { id: 'sim_7_2', name: 'Simulation 7.2', description: 'Impedance minimum state during Electrical Resonance frequency tuning.' }
        ],
        katexDerivations: [
          { title: 'Root-Mean-Square (RMS) Effective Alternating Voltage Vector', math: 'V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}}' },
          { title: 'Total Impedance of a Series LCR Network Circuit', math: 'Z = \\sqrt{R^2 + \\left(X_L - X_C\\right)^2}' },
          { title: 'Resonant Frequency Allocation Point in an Alternating Circuit', math: '\\omega_r = \\frac{1}{\\sqrt{LC}}' },
          { title: 'Average Power Dissipation and Phase Factor', math: 'P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi \\quad \\text{where} \\quad \\cos\\phi = \\frac{R}{Z}' }
        ]
      }
    ]
  },
  {
    unitNumber: 5,
    unitTitle: 'UNIT 5: ELECTROMAGNETIC WAVES',
    chapters: [
      {
        chapterNumber: 8,
        title: 'CHAPTER 8: ELECTROMAGNETIC WAVES',
        simulations: [
          { id: 'sim_8_1', name: 'Simulation 8.1', description: 'Perpendicular E-field and B-field sine-wave phase axis vector generator.' }
        ],
        katexDerivations: [
          { title: 'Displacement Current Vector formulation inside an alternating space', math: 'I_d = \\varepsilon_0 \\cdot \\frac{d\\Phi_E}{dt}' },
          { title: 'Velocity of Light Constant calculated from free space constants', math: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}' }
        ]
      }
    ]
  },
  {
    unitNumber: 6,
    unitTitle: 'UNIT 6: OPTICS',
    chapters: [
      {
        chapterNumber: 9,
        title: 'CHAPTER 9: RAY OPTICS AND OPTICAL INSTRUMENTS',
        simulations: [
          { id: 'sim_9_1', name: 'Simulation 9.1', description: 'Prism minimum deviation ray tracing tracker.' },
          { id: 'sim_9_2', name: 'Simulation 9.2', description: 'Double-lens composite focal point shifting matrix tool.' }
        ],
        katexDerivations: [
          { title: 'Refraction at a Curved Spherical Glass Interface Boundary', math: '\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}' },
          { title: "Thin Lens Maker's Equation Formula Matrix", math: '\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)' },
          { title: 'Combined Equivalent Focal Length of Two Thin Lenses in Contact', math: '\\frac{1}{f_{\\text{net}}} = \\frac{1}{f_1} + \\frac{1}{f_2}' },
          { title: 'Prism Material Refractive Index minimal deviation translation', math: '\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}' }
        ]
      },
      {
        chapterNumber: 10,
        title: 'CHAPTER 10: WAVE OPTICS',
        simulations: [
          { id: 'sim_10_1', name: 'Simulation 10.1', description: "Huygens' Wavefront reflection and boundary refraction animation panel." },
          { id: 'sim_10_2', name: 'Simulation 10.2', description: "Young's Double Slit bright/dark illumination fringe width layout chart." }
        ],
        katexDerivations: [
          { title: 'Constructive / Destructive Interference Wave Phase Condition paths', math: '\\Delta x = n\\lambda \\quad \\text{and} \\quad \\Delta x = (2n-1)\\frac{\\lambda}{2}' },
          { title: "Complete Evaluation of Young's Experiment Spatial Fringe Width", math: '\\beta = \\frac{D\\lambda}{d}' }
        ]
      }
    ]
  },
  {
    unitNumber: 7,
    unitTitle: 'UNITS 7, 8, & 9: MODERN QUANTUM PHYSICS AND DEVICE ELECTRONICS',
    chapters: [
      {
        chapterNumber: 11,
        title: 'CHAPTER 11 TO 14: DUAL NATURE, ATOMS, NUCLEI, AND SEMICONDUCTORS',
        simulations: [
          { id: 'sim_11_1', name: 'Simulation 11.1', description: 'Photoelectric stopping potential work function scale slider.' },
          { id: 'sim_12_1', name: 'Simulation 12.1', description: 'Bohr Model electron track quantum level photon emission drops.' },
          { id: 'sim_14_1', name: 'Simulation 14.1', description: 'Forward/Reverse bias PN Junction depletion layer charge width mapping.' }
        ],
        katexDerivations: [
          { title: "Einstein's Photoelectric High-Contrast Quantum energy statement", math: 'K_{\\text{max}} = h\\nu - \\phi_0 \\quad \\text{where} \\quad \\phi_0 = h\\nu_0' },
          { title: 'de Broglie Sub-Atomic Particle Momentum Wavelength Formula', math: '\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}}' },
          { title: 'Bohr Radius Quantized State Radius Orbit vector evaluation', math: 'r_n = \\frac{n^2 h^2 \\varepsilon_0}{\\pi m e^2 Z}' },
          { title: 'Exponential Radioactive Element Material Decay Lifetime Law', math: 'N(t) = N_0 e^{-\\lambda t}' },
          { title: 'Half-Life Coefficient Evaluation Constant', math: 'T_{\\frac{1}{2}} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693}{\\lambda}' }
        ]
      }
    ]
  }
];
