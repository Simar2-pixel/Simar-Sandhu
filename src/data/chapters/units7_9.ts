import { Chapter } from '../../types';

export const units7_9: Chapter[] = [
  // ==========================================
  // UNIT 7: DUAL NATURE OF RADIATION AND MATTER
  // ==========================================
  {
    id: 'ch11_dual_nature',
    unitNumber: 7,
    unitTitle: 'Unit 7: Dual Nature of Radiation and Matter',
    chapterNumber: 11,
    title: 'Chapter 11: Dual Nature of Matter and Radiation',
    icon: 'Atom',
    description: 'Photoelectric effect, Einstein’s photoelectric equation, threshold frequency/wavelength, stopping potential, and de Broglie matter waves.',
    concepts: [
      {
        title: 'Photoelectric Effect & Einstein’s Equation',
        content: 'Emission of electrons from metal surface when illuminated with light of frequency ν > ν₀. Einstein’s Photoelectric Equation: K_max = hν - Φ₀ = eV₀ where Φ₀ = hν₀ is work function and V₀ is stopping potential.',
        importance: 'high'
      },
      {
        title: 'Laws of Photoelectric Emission',
        content: '1. Instantaneous emission (< 10⁻⁹ s). 2. Photoelectric current ∝ incident light intensity. 3. Maximum kinetic energy K_max depends linearly on frequency ν, independent of intensity. 4. No emission below threshold frequency ν₀.',
        importance: 'high'
      },
      {
        title: 'De Broglie Matter Waves',
        content: 'Every moving particle of momentum p has an associated matter wave of wavelength λ = h/p = h/(mv) = h/√(2mK). For an electron accelerated through potential difference V: λ = h / √(2m e V) = 1.227 / √V nm.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_einstein_photoelectric',
        formulaId: 'photoelectric_equation',
        title: 'Einstein’s Photoelectric Equation and Kinetic Energy',
        statement: 'State Einstein’s quantum theory of photoelectric effect and deduce Einstein’s photoelectric equation K_max = hν - Φ₀ = eV₀.',
        diagramNote: 'Photon of energy hν striking metal surface, liberating photoelectron with work function Φ₀ and maximum kinetic energy K_max.',
        assumptions: [
          'Light consists of discrete energy quanta called photons of energy E = hν.',
          'One photon interacts with only one electron (1-to-1 quantum process).'
        ],
        formula: 'K_max = hν - Φ₀ = eV₀',
        latexFormula: 'K_{\\text{max}} = h\\nu - \\Phi_0 = e V_0',
        steps: [
          {
            text: 'When a photon of energy hν is absorbed by an electron in a metal, energy is split into: 1. Work function Φ₀ to escape the surface, 2. Remaining energy as kinetic energy K:',
            math: 'h\\nu = \\Phi_0 + K_{\\text{max}}'
          },
          {
            text: 'Rearranging for maximum kinetic energy of emitted photoelectrons:',
            math: 'K_{\\text{max}} = h\\nu - \\Phi_0 = h(\\nu - \\nu_0)'
          },
          {
            text: 'Since stopping potential V₀ is the retarding potential that stops the most energetic electrons (K_max = eV₀):',
            math: 'e V_0 = h\\nu - \\Phi_0 \\implies V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\Phi_0}{e}'
          }
        ],
        finalFormula: 'K_max = hν - Φ₀',
        latexFinalFormula: 'K_{\\text{max}} = h\\nu - \\Phi_0',
        conclusion: 'Explains the threshold frequency (K_max = 0 at ν = ν₀) and linear dependence of V₀ on frequency ν with slope (h/e).',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_de_broglie_wavelength',
        formulaId: 'de_broglie_wavelength',
        title: 'De Broglie Wavelength of an Accelerated Electron',
        statement: 'Derive an expression for the de Broglie wavelength λ associated with an electron accelerated through a potential difference V.',
        diagramNote: 'Electron of charge e and mass m accelerated from rest through electric potential V.',
        assumptions: [
          'Electron is accelerated from rest through potential difference V.',
          'Relativistic effects are negligible for standard lab accelerating voltages.',
          'Kinetic energy gained K = e V.'
        ],
        formula: 'λ = h / √(2m e V) = 1.227 / √V nm',
        latexFormula: '\\lambda = \\frac{h}{\\sqrt{2m e V}} = \\frac{1.227}{\\sqrt{V}} \\text{ nm}',
        steps: [
          {
            text: 'By de Broglie hypothesis, matter wavelength for a particle with momentum p is:',
            math: '\\lambda = \\frac{h}{p}'
          },
          {
            text: 'Kinetic energy K in terms of momentum p is K = p² / (2m), so p = √(2mK):',
            math: 'p = \\sqrt{2mK}'
          },
          {
            text: 'For a particle of charge q accelerated through potential difference V, K = q V:',
            math: '\\lambda = \\frac{h}{\\sqrt{2mqV}}'
          },
          {
            text: 'For an electron, substituting m = 9.11 × 10⁻³¹ kg, e = 1.6 × 10⁻¹⁹ C, and h = 6.63 × 10⁻³⁴ J·s:',
            math: '\\lambda = \\frac{6.626 \\times 10^{-34}}{\\sqrt{2 \\times (9.109 \\times 10^{-31}) \\times (1.602 \\times 10^{-19}) \\times V}} = \\frac{1.227 \\times 10^{-9}}{\\sqrt{V}} \\text{ m}'
          }
        ],
        finalFormula: 'λ = 1.227 / √V nm',
        latexFinalFormula: '\\lambda = \\frac{1.227}{\\sqrt{V}} \\text{ nm}',
        conclusion: 'For V = 100 V, λ = 0.1227 nm (comparable to interatomic spacing in crystals, proving electron diffraction).',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'Calculate the de Broglie wavelength of an electron accelerated through a potential difference of 100 Volts.',
        formulaId: 'de_broglie_wavelength',
        formulaUsed: 'λ = 1.227 / √V nm',
        valuesGiven: 'V = 100 V',
        steps: [
          'λ = 1.227 / √100',
          'λ = 1.227 / 10 = 0.1227 nm (1.227 Å)'
        ],
        finalAnswer: '0.1227 nm (1.227 × 10⁻¹⁰ m)'
      }
    ]
  },

  // ==========================================
  // UNIT 8: ATOMS AND NUCLEI
  // ==========================================
  {
    id: 'ch12_atoms',
    unitNumber: 8,
    unitTitle: 'Unit 8: Atoms and Nuclei',
    chapterNumber: 12,
    title: 'Chapter 12: Atoms',
    icon: 'Target',
    description: 'Alpha-particle scattering, Rutherford model, Bohr postulates for hydrogen atom, orbital radii, quantized energy levels, and Rydberg spectral series.',
    concepts: [
      {
        title: 'Bohr Postulates for Hydrogen Atom',
        content: '1. Nuclear Model: Electron revolves in stable circular orbits where Coulomb attraction provides centripetal force. 2. Quantization of Angular Momentum: L = mvr = n h / (2π) (n = 1, 2, 3...). 3. Frequency Condition: Emission of photon when jumping from higher to lower state: hν = E_higher - E_lower.',
        importance: 'high'
      },
      {
        title: 'Orbit Radii & Energy Levels',
        content: 'Radius of nth orbit: r_n = (n² h² ε₀) / (π m e²) = n² r₀ where r₀ = 0.529 Å. Total energy: E_n = -13.6 / n² eV. Negative total energy signifies bound state.',
        importance: 'high'
      },
      {
        title: 'Hydrogen Spectral Series & Rydberg Formula',
        content: 'Wavenumber 1/λ = R [1/n₁² - 1/n₂²]. Spectral Series: Lyman (n₁=1, UV), Balmer (n₁=2, Visible), Paschen (n₁=3, IR), Brackett (n₁=4, IR), Pfund (n₁=5, IR).',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_bohr_orbit_radius_energy',
        formulaId: 'bohr_radius_energy',
        title: 'Radius of nth Bohr Orbit and Quantized Energy Levels of Hydrogen',
        statement: 'Using Bohr postulates, derive the expressions for the radius of the nth orbit and total energy of an electron in a hydrogen atom.',
        diagramNote: 'Electron of mass m and charge e revolving with speed v in circular orbit of radius r around nucleus of charge +e.',
        assumptions: [
          'Electron of mass m revolves in circular orbit of radius r around fixed proton (+e).',
          'Electrostatic Coulomb force provides centripetal force: (1/4πε₀)(e²/r²) = mv²/r.',
          'Angular momentum is quantized: mvr = nh / (2π).'
        ],
        formula: 'r_n = (n² h² ε₀) / (π m e²), E_n = -13.6 / n² eV',
        latexFormula: 'r_n = \\frac{n^2 h^2 \\varepsilon_0}{\\pi m e^2}, \\quad E_n = -\\frac{m e^4}{8 \\varepsilon_0^2 h^2 n^2}',
        steps: [
          {
            text: 'Equating electrostatic Coulomb force to centripetal force:',
            math: '\\frac{1}{4\\pi\\varepsilon_0} \\frac{e^2}{r^2} = \\frac{m v^2}{r} \\implies m v^2 = \\frac{e^2}{4\\pi\\varepsilon_0 r} \\quad \\text{--- (1)}'
          },
          {
            text: 'From Bohr’s angular momentum quantization mvr = nh / 2π, solve for v:',
            math: 'v = \\frac{nh}{2\\pi m r} \\quad \\text{--- (2)}'
          },
          {
            text: 'Substitute equation (2) into equation (1):',
            math: 'm \\left( \\frac{nh}{2\\pi m r} \\right)^2 = \\frac{e^2}{4\\pi\\varepsilon_0 r} \\implies \\frac{n^2 h^2}{4\\pi^2 m r^2} = \\frac{e^2}{4\\pi\\varepsilon_0 r}'
          },
          {
            text: 'Solving for radius of nth orbit r_n:',
            math: 'r_n = \\frac{n^2 h^2 \\varepsilon_0}{\\pi m e^2} = n^2 r_0 \\quad (r_0 \\approx 0.529\\text{ \\AA})'
          },
          {
            text: 'Total Energy E = Kinetic Energy (K) + Potential Energy (U):',
            math: 'E = \\frac{1}{2}mv^2 + \\left(-\\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{r}\\right) = \\frac{e^2}{8\\pi\\varepsilon_0 r} - \\frac{e^2}{4\\pi\\varepsilon_0 r} = -\\frac{e^2}{8\\pi\\varepsilon_0 r}'
          },
          {
            text: 'Substitute r_n into the energy expression to get quantized energy levels:',
            math: 'E_n = -\\frac{m e^4}{8 \\varepsilon_0^2 h^2 n^2} = -\\frac{13.6}{n^2} \\text{ eV}'
          }
        ],
        finalFormula: 'E_n = -13.6 / n² eV',
        latexFinalFormula: 'E_n = -\\frac{13.6}{n^2} \\text{ eV}',
        conclusion: 'Energy is quantized and inversely proportional to n². Ground state energy is E₁ = -13.6 eV.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'Calculate the shortest wavelength present in the Paschen series of spectral lines of hydrogen.',
        formulaId: 'rydberg_formula',
        formulaUsed: '1/λ = R * (1/n₁² - 1/n₂²)',
        valuesGiven: 'For Paschen series, n₁ = 3. For shortest wavelength (series limit), n₂ = ∞. R = 1.097 × 10⁷ m⁻¹',
        steps: [
          '1/λ = R * (1/3² - 1/∞²)',
          '1/λ = R * (1/9 - 0) = R / 9',
          'λ = 9 / R = 9 / (1.097 × 10⁷)',
          'λ = 8.204 × 10⁻⁷ m = 820.4 nm'
        ],
        finalAnswer: '820.4 nm (in infrared region)'
      }
    ]
  },
  {
    id: 'ch13_nuclei',
    unitNumber: 8,
    unitTitle: 'Unit 8: Atoms and Nuclei',
    chapterNumber: 13,
    title: 'Chapter 13: Nuclei',
    icon: 'Radioactive',
    description: 'Nuclear radius, nuclear density, mass defect, binding energy per nucleon curve, radioactive decay law, half-life, mean life, nuclear fission and fusion.',
    concepts: [
      {
        title: 'Nuclear Radius & Nuclear Density',
        content: 'Nuclear radius: R = R₀ A^(1/3) where R₀ ≈ 1.2 fm (1.2 × 10⁻¹⁵ m). Volume V ∝ A, so nuclear mass density is independent of mass number A and constant for all nuclei (ρ ≈ 2.3 × 10¹⁷ kg/m³).',
        importance: 'high'
      },
      {
        title: 'Mass Defect & Binding Energy',
        content: 'Mass defect: Δm = [Z m_p + (A - Z) m_n] - M_nucleus. Binding energy: BE = Δm · c² = Δm × 931.5 MeV. Highest binding energy per nucleon is for Fe-56 (8.75 MeV/nucleon). Fission and fusion release energy by moving towards peak stability.',
        importance: 'high'
      },
      {
        title: 'Radioactive Decay Law & Half-Life',
        content: 'Decay law: N(t) = N₀ e^(-λt). Decay rate / Activity: A = -dN/dt = λN. Half-life: T_(1/2) = (ln 2)/λ = 0.693/λ. Mean life: τ = 1/λ = 1.44 T_(1/2).',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_radioactive_decay_law',
        formulaId: 'radioactive_decay',
        title: 'Radioactive Decay Law and Half-Life Relation',
        statement: 'State the radioactive decay law and derive the exponential relation N = N₀ e^(-λt). Hence establish the relation between half-life T_(1/2) and decay constant λ.',
        diagramNote: 'Exponential decay curve showing remaining nuclei N declining from N₀ with half-life T_(1/2).',
        assumptions: [
          'Radioactive decay is a spontaneous nuclear disintegration obeying random statistical laws.',
          'Rate of disintegration -dN/dt is directly proportional to number of active nuclei N present at that instant.'
        ],
        formula: 'N(t) = N₀ e^(-λt), T_(1/2) = 0.693 / λ',
        latexFormula: 'N(t) = N_0 e^{-\\lambda t}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693}{\\lambda}',
        steps: [
          {
            text: 'Rate of decay is proportional to N:',
            math: '-\\frac{dN}{dt} = \\lambda N \\implies \\frac{dN}{N} = -\\lambda dt'
          },
          {
            text: 'Integrating both sides from initial time t=0 (N = N₀) to time t (N = N):',
            math: '\\int_{N_0}^{N} \\frac{dN}{N} = -\\lambda \\int_0^t dt'
          },
          {
            text: 'Evaluating the definite integrals:',
            math: '[\\ln N]_{N_0}^N = -\\lambda [t]_0^t \\implies \\ln\\left(\\frac{N}{N_0}\\right) = -\\lambda t'
          },
          {
            text: 'Taking exponential of both sides gives the radioactive decay law:',
            math: 'N(t) = N_0 e^{-\\lambda t}'
          },
          {
            text: 'By definition of half-life T_(1/2), when t = T_(1/2), N = N₀/2:',
            math: '\\frac{N_0}{2} = N_0 e^{-\\lambda T_{1/2}} \\implies e^{\\lambda T_{1/2}} = 2'
          },
          {
            text: 'Taking natural log ln on both sides:',
            math: '\\lambda T_{1/2} = \\ln 2 \\approx 0.693 \\implies T_{1/2} = \\frac{0.693}{\\lambda}'
          }
        ],
        finalFormula: 'T_(1/2) = 0.693 / λ',
        latexFinalFormula: 'T_{1/2} = \\frac{0.693}{\\lambda}',
        conclusion: 'Half-life is constant for a given radionuclide and completely independent of external temperature or pressure.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'The half-life of radioactive Radon-222 is 3.8 days. What fraction of a sample will remain undecayed after 19 days?',
        formulaId: 'radioactive_decay',
        formulaUsed: 'N/N₀ = (1/2)^n where n = t / T_(1/2)',
        valuesGiven: 'T_(1/2) = 3.8 days, t = 19 days',
        steps: [
          'Number of half-lives elapsed n = 19 / 3.8 = 5',
          'N / N₀ = (1/2)⁵ = 1/32 = 0.03125'
        ],
        finalAnswer: '1/32 (3.125% of original sample)'
      }
    ]
  },

  // ==========================================
  // UNIT 9: ELECTRONIC DEVICES
  // ==========================================
  {
    id: 'ch14_semiconductors',
    unitNumber: 9,
    unitTitle: 'Unit 9: Electronic Devices',
    chapterNumber: 14,
    title: 'Chapter 14: Semiconductor Electronics (Materials, Devices & Circuits)',
    icon: 'Cpu',
    description: 'Energy bands, intrinsic & extrinsic semiconductors (p-type & n-type), p-n junction diode forward/reverse bias, half-wave & full-wave rectifiers, Zener diode voltage regulation.',
    concepts: [
      {
        title: 'Energy Bands & Semiconductor Classification',
        content: 'Conductors: Conduction and valence bands overlap. Insulators: Large forbidden energy gap (E_g > 3 eV). Semiconductors: Small forbidden band gap (E_g ≈ 1.1 eV for Si, 0.7 eV for Ge). In intrinsic semiconductors: n_e = n_h = n_i. Mass action law: n_e · n_h = n_i².',
        importance: 'high'
      },
      {
        title: 'P-N Junction Diode & Rectifiers',
        content: 'Forward bias: Depletion layer narrows, barrier height decreases, conducts readily. Reverse bias: Depletion layer widens, only microampere reverse saturation current flows. Rectifiers: Half-wave efficiency η = 40.6% (ripple frequency = f_in), Full-wave bridge/center-tap efficiency η = 81.2% (ripple frequency = 2 f_in).',
        importance: 'high'
      },
      {
        title: 'Zener Diode as Voltage Regulator',
        content: 'Specially heavily doped p-n junction diode operated in reverse breakdown regime. Breakdown voltage V_Z remains constant despite large fluctuations in input voltage or load current.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_semiconductor_conductivity',
        formulaId: 'semiconductor_conductivity',
        title: 'Electrical Conductivity of a Semiconductor',
        statement: 'Derive an expression for the electrical conductivity σ of an extrinsic semiconductor in terms of electron and hole concentrations and their respective mobilities.',
        diagramNote: 'Semiconductor crystal of cross-sectional area A and length L with electrons (mobility μ_e) and holes (mobility μ_h) drifting under electric field E.',
        assumptions: [
          'Total current I is the sum of electron drift current I_e and hole drift current I_h.',
          'Electron density is n_e with mobility μ_e, hole density is n_h with mobility μ_h.'
        ],
        formula: 'σ = e (n_e μ_e + n_h μ_h)',
        latexFormula: '\\sigma = e(n_e \\mu_e + n_h \\mu_h)',
        steps: [
          {
            text: 'Total electric current I is the sum of electron and hole currents:',
            math: 'I = I_e + I_h = n_e A e v_{de} + n_h A e v_{dh}'
          },
          {
            text: 'Since drift velocity v_d = μ E, substitute for both carriers:',
            math: 'I = e A E (n_e \\mu_e + n_h \\mu_h)'
          },
          {
            text: 'Current density J = I / A = σ E:',
            math: 'J = \\frac{I}{A} = e E (n_e \\mu_e + n_h \\mu_h)'
          },
          {
            text: 'Comparing with microscopic Ohm’s law J = σ E gives the electrical conductivity:',
            math: '\\sigma = e(n_e \\mu_e + n_h \\mu_h)'
          }
        ],
        finalFormula: 'σ = e (n_e μ_e + n_h μ_h)',
        latexFinalFormula: '\\sigma = e(n_e \\mu_e + n_h \\mu_h)',
        conclusion: 'Conductivity of semiconductors increases exponentially with temperature because carrier concentrations n_e, n_h increase rapidly.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A 6.0 V Zener diode is used as a voltage regulator in a circuit with an unregulated input voltage of 10.0 V and a series current limiting resistor R = 200 Ω. If load current is 10 mA, calculate the current passing through the Zener diode.',
        formulaId: 'zener_regulator',
        formulaUsed: 'I_s = (V_in - V_z) / R, I_z = I_s - I_L',
        valuesGiven: 'V_in = 10.0 V, V_z = 6.0 V, R = 200 Ω, I_L = 10 mA = 0.010 A',
        steps: [
          'Voltage across series resistor V_R = V_in - V_z = 10.0 - 6.0 = 4.0 V',
          'Total series current I_s = V_R / R = 4.0 / 200 = 0.020 A = 20 mA',
          'Zener current I_z = I_s - I_L = 20 mA - 10 mA = 10 mA'
        ],
        finalAnswer: '10 mA (0.01 A)'
      }
    ]
  }
];
