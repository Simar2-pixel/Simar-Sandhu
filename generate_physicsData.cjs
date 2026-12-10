const fs = require('fs');

const data = `import { Chapter, Formula, PracticeQuestion, Flashcard } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'electrostatics',
    title: 'Unit 1: Electrostatics',
    icon: 'Zap',
    description: 'Electric charges, Coulomb\\'s law, electric fields, potential, flux, Gauss\\'s theorem, and capacitance.',
    concepts: [
      {
        title: '1. Electric Charges and Coulomb\\'s Law',
        content: 'Conservation of charge, Coulomb\\'s law-force between two point charges, forces between multiple charges; superposition principle and continuous charge distribution.',
        importance: 'high'
      },
      {
        title: '2. Electric Field and Dipole',
        content: 'Electric field, electric field due to a point charge, electric field lines. Electric dipole, electric field due to a dipole (axial and equatorial), torque on a dipole in uniform electric field.',
        importance: 'high'
      },
      {
        title: '3. Electric Flux and Gauss\\'s Theorem',
        content: 'Electric flux, Gauss\\'s theorem and its applications to find field due to infinitely long straight wire, uniformly charged infinite plane sheet and uniformly charged thin spherical shell (field inside and outside).',
        importance: 'high'
      },
      {
        title: '4. Electric Potential and Potential Energy',
        content: 'Electric potential, potential difference, electric potential due to a point charge, a dipole and system of charges; equipotential surfaces, electrical potential energy of a system of two point charges and of electric dipole in an electrostatic field.',
        importance: 'high'
      },
      {
        title: '5. Capacitors and Dielectrics',
        content: 'Conductors and insulators, free and bound charges. Dielectrics and electric polarisation, capacitors and capacitance, combination of capacitors in series and in parallel, capacitance of a parallel plate capacitor with and without dielectric medium, energy stored in a capacitor.',
        importance: 'high'
      }
    ],
    derivations: [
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
        title: 'Electric Field of an Infinite Plane Sheet (Gauss\\'s Law)',
        formula: 'E = σ / 2ε₀',
        steps: [
          'Consider an infinite plane sheet of charge with uniform surface charge density σ.',
          'Construct a cylindrical Gaussian surface of cross-sectional area A passing through the sheet.',
          'Electric flux through the curved surface is zero (E ⊥ dA).',
          'Flux through the two flat circular ends: Φ = EA + EA = 2EA.',
          'Charge enclosed by the Gaussian cylinder: q_enclosed = σA.',
          'By Gauss\\'s Law: Φ = q_enclosed / ε₀',
          '2EA = σA / ε₀',
          'E = σ / 2ε₀'
        ],
        finalFormula: 'E = σ / 2ε₀'
      },
      {
        title: 'Capacitance of a Parallel Plate Capacitor',
        formula: 'C = ε₀A / d',
        steps: [
          'Consider two parallel plates of area A separated by distance d with surface charge density σ = Q/A.',
          'Electric field between plates: E = σ / ε₀ = Q / (Aε₀)',
          'Potential difference between plates: V = E * d = (Qd) / (Aε₀)',
          'By definition of capacitance: C = Q / V',
          'Substituting V gives: C = Q / [(Qd) / (Aε₀)]',
          'C = ε₀A / d'
        ],
        finalFormula: 'C = ε₀A / d'
      }
    ],
    numericals: [
      {
        question: 'Calculate the electric force between two protons separated by 1 femtometer (10⁻¹⁵ m).',
        formulaUsed: 'F = (1/4πε₀) * (q₁q₂ / r²)',
        valuesGiven: 'q₁ = q₂ = 1.6 × 10⁻¹⁹ C, r = 10⁻¹⁵ m, 1/4πε₀ = 9 × 10⁹',
        steps: [
          'F = (9 × 10⁹) * (1.6 × 10⁻¹⁹)² / (10⁻¹⁵)²',
          'F = (9 × 10⁹) * (2.56 × 10⁻³⁸) / (10⁻³⁰)',
          'F = 23.04 × 10⁻²⁹ / 10⁻³⁰'
        ],
        finalAnswer: '230.4 N'
      }
    ]
  },
  {
    id: 'current_electricity',
    title: 'Unit 2: Current Electricity',
    icon: 'Battery',
    description: 'Electric current, Ohm\\'s law, resistivity, circuits, Kirchhoff\\'s laws, and electrical measurement devices.',
    concepts: [
      {
        title: '1. Current and Drift Velocity',
        content: 'Electric current, flow of electric charges in a metallic conductor, drift velocity, mobility and their relation with electric current.',
        importance: 'high'
      },
      {
        title: '2. Ohm\\'s Law and Resistance',
        content: 'Ohm\\'s law, electrical resistance, V-I characteristics (linear and non-linear), electrical energy and power, electrical resistivity and conductivity. Temperature dependence of resistance.',
        importance: 'high'
      },
      {
        title: '3. Cells and Internal Resistance',
        content: 'Internal resistance of a cell, potential difference and emf of a cell, combination of cells in series and in parallel.',
        importance: 'high'
      },
      {
        title: '4. Kirchhoff\\'s Laws and Bridge Circuits',
        content: 'Kirchhoff\\'s laws and simple applications. Wheatstone bridge, metre bridge.',
        importance: 'high'
      },
      {
        title: '5. Potentiometer',
        content: 'Potentiometer - principle and its applications to measure potential difference and for comparing emf of two cells; measurement of internal resistance of a cell.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        title: 'Drift Velocity and Current Relation',
        formula: 'I = nAe(v_d)',
        steps: [
          'Let n be the number density of free electrons, e be the charge of an electron, and A be the cross-sectional area.',
          'Volume of conductor of length L is AL. Total electrons = nAL. Total charge Q = nALe.',
          'Time taken by an electron to cross length L is t = L / v_d.',
          'Current I = Q / t = (nALe) / (L / v_d)',
          'I = nAe(v_d)'
        ],
        finalFormula: 'I = nAe(v_d)'
      },
      {
        title: 'Wheatstone Bridge Balance Condition',
        formula: 'P / Q = R / S',
        steps: [
          'Assume a bridge with resistors P, Q, R, S and a galvanometer G.',
          'Apply Kirchhoff\\'s loop law to loops ABDA and BCDB.',
          'At balance condition, galvanometer current I_g = 0.',
          'I_1 * P = I_2 * R',
          'I_1 * Q = I_2 * S',
          'Dividing the two equations gives P/Q = R/S.'
        ],
        finalFormula: 'P / Q = R / S'
      }
    ],
    numericals: [
      {
        question: 'A wire of resistance 10 Ω is stretched to twice its original length. Find the new resistance.',
        formulaUsed: 'R\\' = n²R',
        valuesGiven: 'R = 10 Ω, n = 2',
        steps: [
          'When length is doubled, area is halved (volume constant).',
          'R = ρ * (L/A) = 10 Ω',
          'New length L\\' = 2L, New area A\\' = A/2',
          'R\\' = ρ * (2L) / (A/2) = 4 * ρ * (L/A)',
          'R\\' = 4 * 10 = 40 Ω'
        ],
        finalAnswer: '40 Ω'
      }
    ]
  },
  {
    id: 'magnetic_effects',
    title: 'Unit 3: Magnetic Effects of Current and Magnetism',
    icon: 'Magnet',
    description: 'Magnetic fields, Biot-Savart law, Ampere\\'s law, Lorentz force, galvanometers, and magnetic properties of matter.',
    concepts: [
      {
        title: '1. Magnetic Field and Biot-Savart Law',
        content: 'Concept of magnetic field, Oersted\\'s experiment. Biot-Savart law and its application to current carrying circular loop.',
        importance: 'high'
      },
      {
        title: '2. Ampere\\'s Law',
        content: 'Ampere\\'s law and its applications to infinitely long straight wire, straight and toroidal solenoids (only qualitative treatment).',
        importance: 'high'
      },
      {
        title: '3. Magnetic Forces on Charges and Currents',
        content: 'Force on a moving charge in uniform magnetic and electric fields (Lorentz Force). Force on a current-carrying conductor in a uniform magnetic field. Force between two parallel current-carrying conductors - definition of ampere.',
        importance: 'high'
      },
      {
        title: '4. Torque and Galvanometer',
        content: 'Torque experienced by a current loop in uniform magnetic field; moving coil galvanometer - its current sensitivity and conversion to ammeter and voltmeter.',
        importance: 'high'
      },
      {
        title: '5. Magnetism and Matter',
        content: 'Current loop as a magnetic dipole and its magnetic dipole moment. Magnetic dipole moment of a revolving electron. Earth\\'s magnetic field and magnetic elements. Para-, dia- and ferro-magnetic substances, with examples. Electromagnets and factors affecting their strengths. Permanent magnets.',
        importance: 'medium'
      }
    ],
    derivations: [
      {
        title: 'Magnetic Field at the Center of a Circular Loop',
        formula: 'B = (μ₀ * I) / (2 * R)',
        steps: [
          'Consider a circular loop of radius R carrying current I.',
          'By Biot-Savart law: dB = (μ₀ / 4π) * (I * dl * sinθ) / R²',
          'For any point on the loop, the angle θ between dl and R is 90°.',
          'dB = (μ₀ / 4π) * (I * dl) / R²',
          'Integrating over the whole loop, ∫dl = 2πR.',
          'B = (μ₀ / 4π) * (I * 2πR) / R² = (μ₀ * I) / (2 * R)'
        ],
        finalFormula: 'B = (μ₀ * I) / (2 * R)'
      },
      {
        title: 'Force Between Two Parallel Current-Carrying Wires',
        formula: 'F/L = (μ₀ * I₁ * I₂) / (2πd)',
        steps: [
          'Wire 1 carries current I₁, Wire 2 carries current I₂ separated by distance d.',
          'Magnetic field due to Wire 1 at Wire 2: B₁ = (μ₀ * I₁) / (2πd)',
          'Force on Wire 2 of length L: F₂ = I₂ * L * B₁ * sin(90°)',
          'F₂ = I₂ * L * [(μ₀ * I₁) / (2πd)]',
          'Force per unit length: F/L = (μ₀ * I₁ * I₂) / (2πd)'
        ],
        finalFormula: 'F/L = (μ₀ * I₁ * I₂) / (2πd)'
      }
    ],
    numericals: [
      {
        question: 'Calculate the magnetic field at the center of a circular coil of radius 10 cm carrying a current of 5 A.',
        formulaUsed: 'B = (μ₀ * I) / (2 * r)',
        valuesGiven: 'r = 0.1 m, I = 5 A, μ₀ = 4π × 10⁻⁷',
        steps: [
          'B = (4π × 10⁻⁷ * 5) / (2 * 0.1)',
          'B = (20π × 10⁻⁷) / 0.2',
          'B = π × 10⁻⁵ Tesla'
        ],
        finalAnswer: 'π × 10⁻⁵ T'
      }
    ]
  },
  {
    id: 'emi_ac',
    title: 'Unit 4: Electromagnetic Induction and AC',
    icon: 'Activity',
    description: 'Faraday\\'s laws, Lenz\\'s law, induction, LCR circuits, resonance, and transformers.',
    concepts: [
      {
        title: '1. Electromagnetic Induction',
        content: 'Electromagnetic induction; Faraday\\'s laws, induced emf and current; Lenz\\'s Law, Eddy currents.',
        importance: 'high'
      },
      {
        title: '2. Inductance',
        content: 'Self and mutual induction.',
        importance: 'high'
      },
      {
        title: '3. Alternating Current Fundamentals',
        content: 'Alternating currents, peak and rms value of alternating current/voltage; reactance and impedance.',
        importance: 'high'
      },
      {
        title: '4. LCR Circuits and Resonance',
        content: 'LC oscillations (qualitative treatment only), LCR series circuit, resonance; power in AC circuits, wattless current.',
        importance: 'high'
      },
      {
        title: '5. AC Generator and Transformer',
        content: 'AC generator and transformer principle and working.',
        importance: 'medium'
      }
    ],
    derivations: [
      {
        title: 'RMS Value of Alternating Current',
        formula: 'I_rms = I₀ / √2',
        steps: [
          'Let alternating current be I = I₀ sin(ωt).',
          'Mean square value over a full cycle: (I²) = (1/T) ∫₀ᵀ I₀² sin²(ωt) dt',
          'Using sin²(θ) = (1 - cos(2θ)) / 2:',
          '(I²) = (I₀² / 2T) ∫₀ᵀ (1 - cos(2ωt)) dt',
          'The integral of cos(2ωt) over a full cycle is zero.',
          '(I²) = (I₀² / 2T) [T] = I₀² / 2',
          'Root mean square: I_rms = √(I₀² / 2) = I₀ / √2'
        ],
        finalFormula: 'I_rms = I₀ / √2'
      },
      {
        title: 'Impedance of Series LCR Circuit (Phasor Method)',
        formula: 'Z = √[R² + (X_L - X_C)²]',
        steps: [
          'In a series LCR circuit, current I is the same in all components.',
          'Voltage across resistor: V_R = IR (in phase with I).',
          'Voltage across inductor: V_L = IX_L (leads I by 90°).',
          'Voltage across capacitor: V_C = IX_C (lags I by 90°).',
          'Net reactive voltage: V_x = V_L - V_C',
          'Resultant voltage V = √[V_R² + (V_L - V_C)²] = I * √[R² + (X_L - X_C)²]',
          'Impedance Z = V/I = √[R² + (X_L - X_C)²]'
        ],
        finalFormula: 'Z = √[R² + (X_L - X_C)²]'
      }
    ],
    numericals: [
      {
        question: 'An AC voltage v = 200 sin(314t) is applied to a device. Find the RMS voltage.',
        formulaUsed: 'V_rms = V₀ / √2',
        valuesGiven: 'V₀ = 200 V',
        steps: [
          'Peak voltage V₀ = 200 V',
          'V_rms = 200 / √2',
          'V_rms = 200 / 1.414 = 141.4 V'
        ],
        finalAnswer: '141.4 V'
      }
    ]
  },
  {
    id: 'em_waves',
    title: 'Unit 5: Electromagnetic Waves',
    icon: 'Wifi',
    description: 'Displacement current, EM wave characteristics, and the complete electromagnetic spectrum.',
    concepts: [
      {
        title: '1. Displacement Current and EM Waves',
        content: 'Basic idea of displacement current. Electromagnetic waves, their characteristics, their transverse nature (qualitative ideas only).',
        importance: 'medium'
      },
      {
        title: '2. Electromagnetic Spectrum',
        content: 'Electromagnetic spectrum (radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays) including elementary facts about their uses.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        title: 'Derivation not required for ISC',
        formula: 'c = 1 / √(μ₀ε₀)',
        steps: ['Derivation of the wave equation and velocity of EM waves is not required by the ISC syllabus.', 'Qualitative treatment only.'],
        finalFormula: 'c = 1 / √(μ₀ε₀)'
      }
    ],
    numericals: [
      {
        question: 'Calculate the frequency of an EM wave of wavelength 600 nm in vacuum.',
        formulaUsed: 'c = f * λ',
        valuesGiven: 'c = 3 × 10⁸ m/s, λ = 600 × 10⁻⁹ m',
        steps: [
          'f = c / λ',
          'f = (3 × 10⁸) / (600 × 10⁻⁹)',
          'f = (3 × 10⁸) / (6 × 10⁻⁷)',
          'f = 5 × 10¹⁴ Hz'
        ],
        finalAnswer: '5 × 10¹⁴ Hz'
      }
    ]
  },
  {
    id: 'optics',
    title: 'Unit 6: Optics',
    icon: 'Eye',
    description: 'Ray optics, mirrors, lenses, prisms, optical instruments, and wave optics (interference, diffraction, polarisation).',
    concepts: [
      {
        title: '1. Reflection and Refraction',
        content: 'Reflection of light, spherical mirrors, mirror formula. Refraction of light, total internal reflection and its applications, optical fibres, refraction at spherical surfaces.',
        importance: 'high'
      },
      {
        title: '2. Lenses and Prisms',
        content: 'Lenses, thin lens formula, lensmaker\\'s formula. Magnification, power of a lens, combination of thin lenses in contact. Refraction and dispersion of light through a prism. Scattering of light.',
        importance: 'high'
      },
      {
        title: '3. Optical Instruments',
        content: 'Microscopes and astronomical telescopes (reflecting and refracting) and their magnifying powers.',
        importance: 'high'
      },
      {
        title: '4. Wave Optics and Huygen\\'s Principle',
        content: 'Wave front and Huygen\\'s principle, reflection and refraction of plane wave at a plane surface using wave fronts. Proof of laws of reflection and refraction using Huygen\\'s principle.',
        importance: 'high'
      },
      {
        title: '5. Interference and Diffraction',
        content: 'Interference, Young\\'s double slit experiment and expression for fringe width, coherent sources and sustained interference of light. Diffraction due to a single slit, width of central maximum. Resolving power of microscopes and astronomical telescopes (qualitative treatment).',
        importance: 'high'
      },
      {
        title: '6. Polarisation',
        content: 'Polarisation, plane polarised light; Brewster\\'s law, uses of plane polarised light and Polaroids.',
        importance: 'medium'
      }
    ],
    derivations: [
      {
        title: 'Lens Maker\\'s Formula',
        formula: '1/f = (μ - 1)(1/R₁ - 1/R₂)',
        steps: [
          'Refraction at first surface (radius R₁): μ/v₁ - 1/u = (μ - 1)/R₁',
          'Refraction at second surface (radius R₂): The image I₁ acts as virtual object. 1/v - μ/v₁ = (1 - μ)/R₂',
          'Adding the two equations: 1/v - 1/u = (μ - 1)(1/R₁ - 1/R₂)',
          'When u = ∞, v = f. Therefore, 1/f = (μ - 1)(1/R₁ - 1/R₂)'
        ],
        finalFormula: '1/f = (μ - 1)(1/R₁ - 1/R₂)'
      },
      {
        title: 'Fringe Width in Young\\'s Double Slit Experiment',
        formula: 'β = (λD) / d',
        steps: [
          'Let two coherent sources S₁ and S₂ be separated by distance d. Screen is at distance D.',
          'Path difference at a point P (at distance y from center) is Δx = S₂P - S₁P.',
          'From geometry (for y << D), path difference Δx = y * (d/D).',
          'For bright fringes (maxima), Δx = nλ, so y_n = nλD / d.',
          'Fringe width β is the distance between consecutive maxima: β = y_{n+1} - y_n.',
          'β = [(n+1)λD / d] - [nλD / d] = λD / d.'
        ],
        finalFormula: 'β = (λD) / d'
      }
    ],
    numericals: [
      {
        question: 'Two thin lenses of focal lengths +20 cm and -30 cm are placed in contact. Find the power of the combination.',
        formulaUsed: 'P = P₁ + P₂ = 1/f₁ + 1/f₂',
        valuesGiven: 'f₁ = 0.2 m, f₂ = -0.3 m',
        steps: [
          'P₁ = 1 / 0.2 = +5 D',
          'P₂ = 1 / -0.3 = -3.33 D',
          'P = P₁ + P₂ = 5 - 3.33 = +1.67 D'
        ],
        finalAnswer: '+1.67 D'
      }
    ]
  },
  {
    id: 'dual_nature',
    title: 'Unit 7: Dual Nature of Radiation and Matter',
    icon: 'Sun',
    description: 'Photoelectric effect, Einstein\\'s equation, wave nature of matter, and de Broglie relation.',
    concepts: [
      {
        title: '1. Photoelectric Effect',
        content: 'Photoelectric effect, Hertz and Lenard\\'s observations; Einstein\\'s photoelectric equation-particle nature of light.',
        importance: 'high'
      },
      {
        title: '2. Matter Waves',
        content: 'Matter waves-wave nature of particles, de Broglie relation. Davisson-Germer experiment (experimental details should be omitted; only conclusion should be explained).',
        importance: 'medium'
      }
    ],
    derivations: [
      {
        title: 'Einstein\\'s Photoelectric Equation',
        formula: 'K_max = hν - Φ',
        steps: [
          'According to Planck, energy of incident photon is E = hν.',
          'Part of this energy is used to overcome the work function Φ of the metal.',
          'The remaining energy appears as maximum kinetic energy (K_max) of the emitted photoelectron.',
          'By conservation of energy: hν = Φ + K_max',
          'Rearranging gives: K_max = hν - Φ'
        ],
        finalFormula: 'K_max = hν - Φ'
      },
      {
        title: 'Derivation not required for ISC (Davisson-Germer)',
        formula: 'Qualitative conclusion only.',
        steps: ['Experimental details and mathematical derivations of Davisson-Germer are explicitly omitted in the ISC syllabus.', 'Conclusion: Confirms the wave nature of electrons.'],
        finalFormula: 'N/A'
      }
    ],
    numericals: [
      {
        question: 'Calculate the de Broglie wavelength of an electron accelerated through a potential difference of 100 V.',
        formulaUsed: 'λ = 1.227 / √V nm',
        valuesGiven: 'V = 100 Volts',
        steps: [
          'λ = 1.227 / √100',
          'λ = 1.227 / 10',
          'λ = 0.1227 nm'
        ],
        finalAnswer: '0.1227 nm'
      }
    ]
  },
  {
    id: 'atoms_nuclei',
    title: 'Unit 8: Atoms and Nuclei',
    icon: 'Target',
    description: 'Rutherford and Bohr models, hydrogen spectrum, radioactivity, mass-energy relation, and nuclear reactions.',
    concepts: [
      {
        title: '1. Atomic Models and Spectra',
        content: 'Alpha-particle scattering experiment; Rutherford\\'s model of atom; Bohr model, energy levels, hydrogen spectrum.',
        importance: 'high'
      },
      {
        title: '2. Nucleus and Isotopes',
        content: 'Composition and size of nucleus, atomic masses, isotopes, isobars; isotones.',
        importance: 'medium'
      },
      {
        title: '3. Radioactivity',
        content: 'Radioactivity-alpha, beta and gamma particles/rays and their properties; radioactive decay law.',
        importance: 'high'
      },
      {
        title: '4. Mass Energy and Nuclear Reactions',
        content: 'Mass-energy relation, mass defect; binding energy per nucleon and its variation with mass number; nuclear fission, nuclear fusion.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        title: 'Radius of nth Bohr Orbit',
        formula: 'r_n = (n²h²ε₀) / (πme²)',
        steps: [
          'Electrostatic force provides centripetal force: (1/4πε₀) * (e²/r²) = mv²/r',
          'Therefore, mv² = e² / (4πε₀r)',
          'Bohr\\'s quantization condition: mvr = nh / 2π => v = nh / (2πmr)',
          'Substitute v into the mv² equation: m * (n²h² / 4π²m²r²) = e² / (4πε₀r)',
          'Simplifying gives: r = (n²h²ε₀) / (πme²)'
        ],
        finalFormula: 'r_n = (n²h²ε₀) / (πme²)'
      },
      {
        title: 'Radioactive Decay Law',
        formula: 'N = N₀ * e^(-λt)',
        steps: [
          'The rate of decay is proportional to the number of undecayed nuclei: dN/dt = -λN',
          'Rearranging: dN/N = -λ dt',
          'Integrating both sides: ∫(dN/N) = -λ ∫dt',
          'ln(N) = -λt + C',
          'At t = 0, N = N₀. Therefore, C = ln(N₀).',
          'ln(N) - ln(N₀) = -λt => ln(N/N₀) = -λt',
          'N = N₀ * e^(-λt)'
        ],
        finalFormula: 'N = N₀ * e^(-λt)'
      }
    ],
    numericals: [
      {
        question: 'Find the energy of an electron in the ground state (n=1) of a hydrogen atom.',
        formulaUsed: 'E_n = -13.6 / n² eV',
        valuesGiven: 'n = 1',
        steps: [
          'E_1 = -13.6 / (1²)',
          'E_1 = -13.6 eV'
        ],
        finalAnswer: '-13.6 eV'
      }
    ]
  },
  {
    id: 'electronic_devices',
    title: 'Unit 9: Electronic Devices',
    icon: 'Cpu',
    description: 'Semiconductors, PN junctions, diodes, rectifiers, and logic gates.',
    concepts: [
      {
        title: '1. Energy Bands and Semiconductors',
        content: 'Energy bands in solids (qualitative ideas only) conductors, insulators and semiconductors. Intrinsic and extrinsic semiconductors, p-type and n-type.',
        importance: 'high'
      },
      {
        title: '2. Semiconductor Diode',
        content: 'Semiconductor diode - I-V characteristics in forward and reverse bias, diode as a rectifier.',
        importance: 'high'
      },
      {
        title: '3. Special Purpose Diodes',
        content: 'I-V characteristics of LED, photodiode, solar cell, and Zener diode; Zener diode as a voltage regulator.',
        importance: 'high'
      },
      {
        title: '4. Junction Transistor and Logic Gates',
        content: 'Junction transistor, transistor action, characteristics of a transistor; transistor as an amplifier and switch. Logic gates (OR, AND, NOT, NAND and NOR). (Included per standard syllabus structure).',
        importance: 'medium'
      }
    ],
    derivations: [
      {
        title: 'Derivation not required for ISC',
        formula: 'Qualitative treatment only.',
        steps: [
          'The ISC syllabus specifies qualitative treatment for energy bands, semiconductor operation, diode characteristics, and logic gates.',
          'No mathematical derivations are required for this unit.'
        ],
        finalFormula: 'N/A'
      }
    ],
    numericals: [
      {
        question: 'A Zener diode with a breakdown voltage of 5V is used in a voltage regulator circuit. If the input voltage is 10V and the series resistance is 100 Ω, find the current through the series resistor.',
        formulaUsed: 'I = (V_in - V_z) / R',
        valuesGiven: 'V_in = 10 V, V_z = 5 V, R = 100 Ω',
        steps: [
          'Voltage drop across resistor = V_in - V_z = 10 - 5 = 5 V',
          'Current I = 5 / 100 = 0.05 A = 50 mA'
        ],
        finalAnswer: '50 mA'
      }
    ]
  }
];

export const formulas: Formula[] = [
  {
    id: 'coulombs_law',
    name: 'Coulomb\\'s Law',
    equation: 'F = k * q1 * q2 / r²',
    chapterId: 'electrostatics',
    variables: [
      { symbol: 'F', name: 'Force', unit: 'N', defaultValue: 10 },
      { symbol: 'k', name: 'Coulomb Constant', unit: 'Nm²/C²', defaultValue: 8.99e9 },
      { symbol: 'q1', name: 'Charge 1', unit: 'C', defaultValue: 1e-6 },
      { symbol: 'q2', name: 'Charge 2', unit: 'C', defaultValue: 1e-6 },
      { symbol: 'r', name: 'Distance', unit: 'm', defaultValue: 0.1 }
    ],
    solveFor: {
      F: 'k * q1 * q2 / (r * r)'
    },
    solveSteps: {
      F: ['F = k * q1 * q2 / r²']
    }
  },
  {
    id: 'gauss_law',
    name: 'Gauss\\'s Theorem',
    equation: 'Φ = q_enc / ε₀',
    chapterId: 'electrostatics',
    variables: [
      { symbol: 'Φ', name: 'Electric Flux', unit: 'Nm²/C', defaultValue: 100 },
      { symbol: 'q_enc', name: 'Enclosed Charge', unit: 'C', defaultValue: 8.85e-10 },
      { symbol: 'ε₀', name: 'Permittivity', unit: 'C²/Nm²', defaultValue: 8.85e-12 }
    ],
    solveFor: {
      Φ: 'q_enc / ε₀',
      q_enc: 'Φ * ε₀'
    },
    solveSteps: {
      Φ: ['Φ = q_enc / ε₀'],
      q_enc: ['q_enc = Φ * ε₀']
    }
  },
  {
    id: 'ohms_law',
    name: 'Ohm\\'s Law',
    equation: 'V = I * R',
    chapterId: 'current_electricity',
    variables: [
      { symbol: 'V', name: 'Voltage', unit: 'V', defaultValue: 12 },
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 2 },
      { symbol: 'R', name: 'Resistance', unit: 'Ω', defaultValue: 6 }
    ],
    solveFor: {
      V: 'I * R'
    },
    solveSteps: {
      V: ['V = I * R']
    }
  },
  {
    id: 'biot_savart',
    name: 'Magnetic Field (Straight Wire)',
    equation: 'B = (μ₀ * I) / (2 * π * r)',
    chapterId: 'magnetic_effects',
    variables: [
      { symbol: 'B', name: 'Magnetic Field', unit: 'T', defaultValue: 1e-5 },
      { symbol: 'μ₀', name: 'Permeability', unit: 'Tm/A', defaultValue: 1.256e-6 },
      { symbol: 'I', name: 'Current', unit: 'A', defaultValue: 10 },
      { symbol: 'r', name: 'Distance', unit: 'm', defaultValue: 0.2 }
    ],
    solveFor: {
      B: '(1.256e-6 * I) / (2 * Math.PI * r)'
    },
    solveSteps: {
      B: ['B = (μ₀ * I) / (2 * π * r)']
    }
  },
  {
    id: 'lens_formula',
    name: 'Thin Lens Formula',
    equation: '1/f = 1/v - 1/u',
    chapterId: 'optics',
    variables: [
      { symbol: 'f', name: 'Focal Length', unit: 'cm', defaultValue: 15 },
      { symbol: 'v', name: 'Image Distance', unit: 'cm', defaultValue: 30 },
      { symbol: 'u', name: 'Object Distance', unit: 'cm', defaultValue: -30 }
    ],
    solveFor: {
      f: '1 / (1/v - 1/u)'
    },
    solveSteps: {
      f: ['1/f = 1/v - 1/u']
    }
  },
  {
    id: 'photoelectric',
    name: 'Einstein\\'s Photoelectric Equation',
    equation: 'K_max = h * f - Φ',
    chapterId: 'dual_nature',
    variables: [
      { symbol: 'K_max', name: 'Max Kinetic Energy', unit: 'J', defaultValue: 1e-19 },
      { symbol: 'h', name: 'Planck Constant', unit: 'Js', defaultValue: 6.626e-34 },
      { symbol: 'f', name: 'Frequency', unit: 'Hz', defaultValue: 1e15 },
      { symbol: 'Φ', name: 'Work Function', unit: 'J', defaultValue: 3e-19 }
    ],
    solveFor: {
      K_max: 'h * f - Φ'
    },
    solveSteps: {
      K_max: ['K_max = h * f - Φ']
    }
  },
  {
    id: 'bohr_energy',
    name: 'Bohr Energy Levels',
    equation: 'E_n = -13.6 / n²',
    chapterId: 'atoms_nuclei',
    variables: [
      { symbol: 'E_n', name: 'Energy', unit: 'eV', defaultValue: -13.6 },
      { symbol: 'n', name: 'Principal Quantum Number', unit: '', defaultValue: 1 }
    ],
    solveFor: {
      E_n: '-13.6 / (n * n)'
    },
    solveSteps: {
      E_n: ['E_n = -13.6 / n²']
    }
  }
];

export const practiceQuestions: PracticeQuestion[] = [
  {
    id: 'elec_q1',
    chapterId: 'electrostatics',
    question: 'The electric field inside a hollow conducting sphere is:',
    options: ['Zero', 'Uniform but non-zero', 'Depends on the radius', 'Inversely proportional to radius'],
    correctAnswer: 'Zero',
    explanation: 'Electric field inside a hollow conducting sphere is always zero as charge resides only on the outer surface.'
  },
  {
    id: 'optics_q1',
    chapterId: 'optics',
    question: 'In Young\\'s double slit experiment, if the distance between the slits is halved and distance to the screen is doubled, the fringe width will be:',
    options: ['Quadrupled', 'Doubled', 'Halved', 'Unchanged'],
    correctAnswer: 'Quadrupled',
    explanation: 'Fringe width β = λD/d. If D becomes 2D and d becomes d/2, β\\' = λ(2D)/(d/2) = 4(λD/d) = 4β.'
  }
];

export const flashcards: Flashcard[] = [
  {
    id: 'elec_f1',
    chapterId: 'electrostatics',
    front: 'Equipotential Surface',
    back: 'A surface with a constant value of potential at all points on the surface. Electric field lines are always perpendicular to it.',
    category: 'definition'
  },
  {
    id: 'emi_f1',
    chapterId: 'emi_ac',
    front: 'Lenz\\'s Law',
    back: 'The direction of induced current is such that it opposes the change in magnetic flux that produced it.',
    category: 'definition'
  }
];
`

fs.writeFileSync('src/data/physicsData.ts', data);
