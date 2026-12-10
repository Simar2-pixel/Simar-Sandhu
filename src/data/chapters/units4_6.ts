import { Chapter } from '../../types';

export const units4_6: Chapter[] = [
  // ==========================================
  // UNIT 4: ELECTROMAGNETIC INDUCTION & ALTERNATING CURRENTS
  // ==========================================
  {
    id: 'ch6_emi',
    unitNumber: 4,
    unitTitle: 'Unit 4: Electromagnetic Induction and AC',
    chapterNumber: 6,
    title: 'Chapter 6: Electromagnetic Induction',
    icon: 'Activity',
    description: 'Magnetic flux, Faraday’s and Lenz’s laws, motional EMF, eddy currents, self and mutual inductance, and energy stored in inductors.',
    concepts: [
      {
        title: "Magnetic Flux & Faraday's Law",
        content: "Magnetic flux Φ_B = B · A = BA cosθ (Weber, Wb). Faraday's Law: Induced EMF ε = -N (dΦ_B/dt). Lenz's Law (conservation of energy): The direction of induced EMF opposes the change in magnetic flux that produces it.",
        importance: 'high'
      },
      {
        title: "Motional EMF & Eddy Currents",
        content: "EMF induced across a conductor of length l moving with velocity v perpendicular to magnetic field B: ε = B v l. Eddy currents are circulating induced currents in bulk conductors, minimized by laminating cores.",
        importance: 'high'
      },
      {
        title: "Self & Mutual Inductance",
        content: "Self-inductance of long solenoid: L = (μ₀ N² A) / l. Energy stored in inductor: U = ½ L I². Mutual inductance between coaxial solenoids: M = (μ₀ N₁ N₂ A) / l.",
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_motional_emf',
        formulaId: 'motional_emf',
        title: 'Motional EMF in a Moving Conducting Rod',
        statement: 'Derive an expression for the motional EMF induced in a conductor of length l moving with velocity v perpendicular to a uniform magnetic field B.',
        diagramNote: 'Conducting rod PQ of length l sliding at speed v on U-shaped rails in uniform inward magnetic field B.',
        assumptions: [
          'Magnetic field B is uniform and perpendicular to the plane of the rails.',
          'Rod moves with constant speed v without friction.'
        ],
        formula: 'ε = B v l',
        latexFormula: '\\mathcal{E} = B v l',
        steps: [
          {
            text: 'Let position of rod at time t enclose an area A = l x, where x is the distance from the fixed end.',
            math: '\\Phi_B = B A = B l x'
          },
          {
            text: 'By Faraday’s law of electromagnetic induction, induced EMF is the negative time derivative of magnetic flux:',
            math: '\\mathcal{E} = -\\frac{d\\Phi_B}{dt} = -\\frac{d}{dt}(B l x) = -B l \\left(\\frac{dx}{dt}\\right)'
          },
          {
            text: 'Since the velocity v = -dx/dt (as x decreases when rod moves left), the magnitude of induced EMF is:',
            math: '\\mathcal{E} = B v l'
          },
          {
            text: 'Alternatively, via Lorentz force on free electrons F = q(v × B) inside the rod, electric field E = vB, so EMF ε = E l = Bvl.',
            math: '\\mathcal{E} = \\int \\mathbf{E} \\cdot d\\mathbf{l} = (v B) l = B v l'
          }
        ],
        finalFormula: 'ε = B v l',
        latexFinalFormula: '\\mathcal{E} = B v l',
        conclusion: 'Induced current I = ε/R = (Bvl)/R produces a retarding magnetic force F = (B²l²v)/R opposing motion.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_self_inductance_solenoid',
        formulaId: 'self_inductance',
        title: 'Self-Inductance of a Long Solenoid',
        statement: 'Derive an expression for the self-inductance of a long air-cored solenoid of length l, cross-sectional area A, and total turns N.',
        diagramNote: 'Solenoid of length l, area A, turns N carrying current I.',
        assumptions: [
          'Solenoid is long compared to its radius so end fringing effects are negligible.',
          'Magnetic field B inside is uniform: B = μ₀ n I = μ₀ (N/l) I.'
        ],
        formula: 'L = (μ₀ N² A) / l',
        latexFormula: 'L = \\frac{\\mu_0 N^2 A}{l}',
        steps: [
          {
            text: 'Magnetic field inside a long solenoid carrying current I is:',
            math: 'B = \\mu_0 n I = \\mu_0 \\left(\\frac{N}{l}\\right) I'
          },
          {
            text: 'Magnetic flux linked with each turn of area A is Φ = B A:',
            math: '\\Phi = B A = \\left(\\frac{\\mu_0 N I}{l}\\right) A'
          },
          {
            text: 'Total magnetic flux linkage for all N turns is NΦ:',
            math: 'N \\Phi = N \\left( \\frac{\\mu_0 N I A}{l} \\right) = \\frac{\\mu_0 N^2 A}{l} I'
          },
          {
            text: 'By definition of self-inductance L = (NΦ) / I:',
            math: 'L = \\frac{\\mu_0 N^2 A}{l} = \\mu_0 n^2 A l'
          }
        ],
        finalFormula: 'L = (μ₀ N² A) / l',
        latexFinalFormula: 'L = \\frac{\\mu_0 N^2 A}{l}',
        conclusion: 'Self-inductance is proportional to the square of turns N² and volume (Al).',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A 100-turn coil of area 0.05 m² is rotated in a magnetic field of 0.2 T from an orientation where flux is maximum to zero in 0.1 s. Calculate the average induced EMF.',
        formulaId: 'faradays_law',
        formulaUsed: 'ε = N * (ΔΦ / Δt)',
        valuesGiven: 'N = 100, A = 0.05 m², B = 0.2 T, Δt = 0.1 s',
        steps: [
          'Initial flux Φ₁ = B * A = 0.2 * 0.05 = 0.01 Wb',
          'Final flux Φ₂ = 0',
          'ΔΦ = 0.01 Wb',
          'ε = 100 * (0.01 / 0.1) = 10 V'
        ],
        finalAnswer: '10 Volts'
      }
    ]
  },
  {
    id: 'ch7_alternating_currents',
    unitNumber: 4,
    unitTitle: 'Unit 4: Electromagnetic Induction and AC',
    chapterNumber: 7,
    title: 'Chapter 7: Alternating Currents',
    icon: 'Radio',
    description: 'RMS values, capacitive & inductive reactance, series LCR impedance phasor diagrams, electrical resonance, Q-factor, power factor, and transformers.',
    concepts: [
      {
        title: 'AC Voltage, Current & RMS Values',
        content: 'Alternating voltage V = V₀ sin(ωt). RMS values represent equivalent DC heating effect: I_rms = I₀ / √2 ≈ 0.707 I₀, V_rms = V₀ / √2 ≈ 0.707 V₀.',
        importance: 'high'
      },
      {
        title: 'Reactance, Impedance & LCR Resonance',
        content: 'Inductive reactance X_L = ωL (current lags voltage by 90°). Capacitive reactance X_C = 1/(ωC) (current leads voltage by 90°). Series LCR impedance Z = √[R² + (X_L - X_C)²]. Resonance frequency f₀ = 1 / [2π √(LC)].',
        importance: 'high'
      },
      {
        title: 'Power in AC & Transformers',
        content: 'Average AC power P_avg = V_rms I_rms cosφ where cosφ = R/Z is the power factor. At resonance, cosφ = 1 (pure resistive). Transformer ratio: V_s / V_p = N_s / N_p = I_p / I_s.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_lcr_series_impedance',
        formulaId: 'lcr_impedance',
        title: 'Impedance and Phase Angle in Series LCR Circuit (Phasor Diagram)',
        statement: 'Using the phasor diagram method, derive the expression for impedance Z and phase angle φ between alternating voltage and current in a series LCR circuit.',
        diagramNote: 'Phasor diagram with current phasor I₀ along x-axis, V_R along x-axis, V_L along +y-axis, and V_C along -y-axis.',
        assumptions: [
          'Series circuit: current I = I₀ sin(ωt) is identical through all three components R, L, and C.',
          'Assume inductive reactance exceeds capacitive reactance (X_L > X_C).'
        ],
        formula: 'Z = √[R² + (X_L - X_C)²], tanφ = (X_L - X_C) / R',
        latexFormula: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad \\tan\\phi = \\frac{X_L - X_C}{R}',
        steps: [
          {
            text: 'Potential drops across individual components in terms of peak current I₀:',
            math: 'V_R = I_0 R, \\quad V_L = I_0 X_L = I_0 (\\omega L), \\quad V_C = I_0 X_C = I_0 \\left(\\frac{1}{\\omega C}\\right)'
          },
          {
            text: 'Since V_L leads current by 90° and V_C lags by 90°, the net reactive voltage is (V_L - V_C) perpendicular to V_R:',
            math: 'V_0^2 = V_R^2 + (V_L - V_C)^2'
          },
          {
            text: 'Substitute component voltages in terms of I₀:',
            math: 'V_0^2 = (I_0 R)^2 + (I_0 X_L - I_0 X_C)^2 = I_0^2 \\left[ R^2 + (X_L - X_C)^2 \\right]'
          },
          {
            text: 'Impedance Z = V₀ / I₀ is:',
            math: 'Z = \\frac{V_0}{I_0} = \\sqrt{R^2 + (X_L - X_C)^2}'
          },
          {
            text: 'Phase angle φ between voltage and current:',
            math: '\\tan\\phi = \\frac{V_L - V_C}{V_R} = \\frac{X_L - X_C}{R}'
          }
        ],
        finalFormula: 'Z = √[R² + (X_L - X_C)²]',
        latexFinalFormula: 'Z = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}',
        conclusion: 'At resonance X_L = X_C, impedance is minimal (Z = R) and current reaches its maximum peak value.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_q_factor_resonance',
        formulaId: 'lcr_q_factor',
        title: 'Sharpness of Resonance and Quality Factor (Q-factor)',
        statement: 'Derive the expression for the Quality Factor (Q) of a series resonant LCR circuit.',
        diagramNote: 'Resonance curve showing current amplitude vs angular frequency ω with bandwidth Δω = 2Δω_0.',
        assumptions: [
          'Resonant frequency ω₀ = 1 / √(LC).',
          'Bandwidth is the difference between frequencies where power drops to half maximum (Δω = R/L).'
        ],
        formula: 'Q = (ω₀ L) / R = (1/R) √(L/C)',
        latexFormula: 'Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
        steps: [
          {
            text: 'Quality factor Q is defined as the ratio of resonant angular frequency to bandwidth Δω:',
            math: 'Q = \\frac{\\omega_0}{2 \\Delta \\omega} = \\frac{\\omega_0 L}{R}'
          },
          {
            text: 'Substitute resonant frequency ω₀ = 1 / √(LC):',
            math: 'Q = \\frac{1}{\\sqrt{LC}} \\frac{L}{R} = \\frac{1}{R} \\frac{L}{\\sqrt{LC}} = \\frac{1}{R} \\sqrt{\\frac{L}{C}}'
          }
        ],
        finalFormula: 'Q = (1/R) √(L/C)',
        latexFinalFormula: 'Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
        conclusion: 'Higher Q corresponds to sharper tuning, smaller bandwidth, and higher voltage magnification across reactive elements.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A series LCR circuit with R = 20 Ω, L = 1.5 H, and C = 35 μF is connected to a variable frequency 200 V AC source. Calculate the resonant frequency and amplitude of current at resonance.',
        formulaId: 'lcr_resonant_frequency',
        formulaUsed: 'f₀ = 1 / (2π √(LC)), I_max = V_rms / R',
        valuesGiven: 'R = 20 Ω, L = 1.5 H, C = 35 × 10⁻⁶ F, V_rms = 200 V',
        steps: [
          'LC = 1.5 * (35 × 10⁻⁶) = 5.25 × 10⁻⁵',
          '√(LC) = 7.245 × 10⁻³',
          'f₀ = 1 / (2 * π * 7.245 × 10⁻³) ≈ 21.96 Hz',
          'At resonance, Z = R = 20 Ω',
          'I_rms = 200 / 20 = 10 A (Peak current I₀ = 10 * √2 ≈ 14.14 A)'
        ],
        finalAnswer: 'f₀ ≈ 22.0 Hz, I_rms = 10 A'
      }
    ]
  },

  // ==========================================
  // UNIT 5: ELECTROMAGNETIC WAVES
  // ==========================================
  {
    id: 'ch8_em_waves',
    unitNumber: 5,
    unitTitle: 'Unit 5: Electromagnetic Waves',
    chapterNumber: 8,
    title: 'Chapter 8: Electromagnetic Waves',
    icon: 'Wifi',
    description: 'Displacement current, Maxwell’s equations, speed of EM waves, transverse nature, energy density, and electromagnetic spectrum characteristics.',
    concepts: [
      {
        title: 'Displacement Current & Maxwell’s Equations',
        content: 'Displacement current I_d = ε₀ (dΦ_E / dt) resolves Ampère’s circuital law inconsistency inside charging capacitor dielectric gaps. Maxwell-Ampère law: ∮ B · dl = μ₀(I_c + I_d).',
        importance: 'high'
      },
      {
        title: 'Propagation & Energy Density of EM Waves',
        content: 'EM waves are transverse oscillations of mutually perpendicular electric and magnetic fields traveling in vacuum at c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s. Ratio E₀ / B₀ = c. Total average energy density u = ½ ε₀ E² + B² / (2μ₀) = ε₀ E_rms².',
        importance: 'high'
      },
      {
        title: 'Electromagnetic Spectrum',
        content: 'From low frequency to high frequency: Radio waves (communications) → Microwaves (radar, ovens) → Infrared (heat radiation) → Visible light (400-700 nm) → Ultraviolet (sterilization) → X-rays (imaging) → Gamma rays (nuclear transitions, cancer therapy).',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_speed_of_light_em',
        formulaId: 'speed_of_light_em',
        title: 'Speed of Electromagnetic Waves in Vacuum',
        statement: 'State Maxwell’s relation for the speed of light in vacuum in terms of permittivity ε₀ and permeability μ₀.',
        diagramNote: 'Transverse orthogonal electric field E along y-axis and magnetic field B along z-axis propagating along x-axis at speed c.',
        assumptions: [
          'Wave propagates through vacuum without charges or currents.',
          'Electric and magnetic fields satisfy the 1D wave equation ∂²E/∂x² = μ₀ε₀ ∂²E/∂t².'
        ],
        formula: 'c = 1 / √(μ₀ ε₀) = E₀ / B₀',
        latexFormula: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = \\frac{E_0}{B_0}',
        steps: [
          {
            text: 'From Maxwell’s wave equations for free space, the wave speed v is related to the coefficients by v = 1/√(μ₀ε₀):',
            math: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}'
          },
          {
            text: 'Substituting standard vacuum constants μ₀ = 4π × 10⁻⁷ T·m/A and ε₀ = 8.854 × 10⁻¹² C²/N·m²:',
            math: 'c = \\frac{1}{\\sqrt{(4\\pi \\times 10^{-7}) \\times (8.854 \\times 10^{-12})}} = 2.998 \\times 10^8 \\text{ m/s}'
          },
          {
            text: 'At every point in the wave, the ratio of electric field to magnetic field equals the wave speed:',
            math: '\\frac{E_0}{B_0} = c'
          }
        ],
        finalFormula: 'c = 1 / √(μ₀ ε₀) ≈ 3 × 10⁸ m/s',
        latexFinalFormula: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = 3 \\times 10^8 \\text{ m/s}',
        conclusion: 'Light is fundamentally an electromagnetic wave propagating with speed c in vacuum.',
        iscRequirement: 'Qualitative only'
      },
      {
        id: 'deriv_displacement_current',
        formulaId: 'displacement_current',
        title: 'Displacement Current and Maxwell-Ampère Law',
        statement: 'Explain Maxwell’s concept of displacement current to resolve Ampère’s circuital law inconsistency in a charging capacitor, and derive I_d = ε₀ (dΦ_E / dt).',
        diagramNote: 'Parallel plate capacitor undergoing charging with planar surface S₁ between wire and cup surface S₂ passing between capacitor plates.',
        assumptions: [
          'Parallel plate capacitor of area A and plate separation d being charged by conduction current I_c.',
          'Electric field between plates is uniform: E = Q / (ε₀ A).'
        ],
        formula: 'I_d = ε₀ (dΦ_E / dt)',
        latexFormula: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}',
        steps: [
          {
            text: 'Electric flux Φ_E through plate area A is Φ_E = E · A:',
            math: '\\Phi_E = E A = \\left( \\frac{Q}{\\varepsilon_0 A} \\right) A = \\frac{Q}{\\varepsilon_0}'
          },
          {
            text: 'Differentiating with respect to time t gives rate of change of electric flux:',
            math: '\\frac{d\\Phi_E}{dt} = \\frac{1}{\\varepsilon_0} \\frac{dQ}{dt} = \\frac{1}{\\varepsilon_0} I_c'
          },
          {
            text: 'Defining displacement current I_d as the fictitious current arising from time-varying electric field:',
            math: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = I_c'
          },
          {
            text: 'Maxwell generalized Ampère’s circuital law into the Maxwell-Ampère Law:',
            math: '\\oint \\mathbf{B} \\cdot d\\mathbf{l} = \\mu_0 (I_c + I_d) = \\mu_0 \\left( I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\right)'
          }
        ],
        finalFormula: 'I_d = ε₀ (dΦ_E / dt), ∮ B · dl = μ₀(I_c + I_d)',
        latexFinalFormula: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}, \\quad \\oint \\mathbf{B} \\cdot d\\mathbf{l} = \\mu_0\\left(I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt}\\right)',
        conclusion: 'Maintains continuity of current across the dielectric gap of a charging capacitor.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'In a plane electromagnetic wave, the peak value of electric field oscillating at 20 MHz is 48 V/m. Calculate the peak magnetic field and the wavelength.',
        formulaId: 'speed_of_light_em',
        formulaUsed: 'B₀ = E₀ / c, λ = c / f',
        valuesGiven: 'E₀ = 48 V/m, f = 20 × 10⁶ Hz, c = 3 × 10⁸ m/s',
        steps: [
          'B₀ = 48 / (3 × 10⁸) = 1.6 × 10⁻⁷ T',
          'λ = (3 × 10⁸) / (20 × 10⁶) = 15 m'
        ],
        finalAnswer: 'B₀ = 1.6 × 10⁻⁷ T (160 nT), λ = 15 m'
      }
    ]
  },

  // ==========================================
  // UNIT 6: OPTICS
  // ==========================================
  {
    id: 'ch9_ray_optics',
    unitNumber: 6,
    unitTitle: 'Unit 6: Optics',
    chapterNumber: 9,
    title: 'Chapter 9: Ray Optics and Optical Instruments',
    icon: 'Eye',
    description: 'Refraction at spherical surfaces, Lens Maker’s formula, thin lens combinations, prism minimum deviation, compound microscopes, and astronomical telescopes.',
    concepts: [
      {
        title: 'Refraction at Spherical Surfaces & Lens Maker’s Formula',
        content: 'Single spherical surface: (μ₂/v) - (μ₁/u) = (μ₂ - μ₁)/R. Lens Maker’s Formula: 1/f = (μ - 1)(1/R₁ - 1/R₂). Thin lens formula: 1/v - 1/u = 1/f. Power of lens P = 1/f (dioptres, D). Combination in contact: P = P₁ + P₂.',
        importance: 'high'
      },
      {
        title: 'Refraction through a Prism',
        content: 'Prism deviation δ = i + e - A. At minimum deviation (δ = δ_m), angle of incidence equals angle of emergence (i = e) and r₁ = r₂ = A/2. Refractive index: μ = sin[(A + δ_m)/2] / sin(A/2).',
        importance: 'high'
      },
      {
        title: 'Optical Instruments (Microscopes & Telescopes)',
        content: 'Compound microscope magnifying power: m = -(v_o / u_o)(1 + D / f_e) for image at near point D, and m = -(v_o / u_o)(D / f_e) for normal adjustment. Astronomical telescope: m = -f_o / f_e with tube length L = f_o + f_e.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_refraction_spherical_surface',
        formulaId: 'spherical_refraction',
        title: 'Refraction at a Single Spherical Refracting Surface',
        statement: 'Derive the relation (μ₂/v) - (μ₁/u) = (μ₂ - μ₁)/R for refraction from rarer medium μ₁ to denser medium μ₂ at a convex spherical interface.',
        diagramNote: 'Point object O in rarer medium μ₁ forming real image I in denser medium μ₂ across spherical surface of radius R and center of curvature C.',
        assumptions: [
          'Aperture of the refracting surface is small.',
          'Rays are paraxial making small angles with the principal axis.'
        ],
        formula: '(μ₂ / v) - (μ₁ / u) = (μ₂ - μ₁) / R',
        latexFormula: '\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}',
        steps: [
          {
            text: 'Let α, β, γ be the small angles made by incident ray, refracted ray, and normal with the principal axis.',
            math: '\\tan\\alpha \\approx \\frac{MP}{-u}, \\quad \\tan\\beta \\approx \\frac{MP}{v}, \\quad \\tan\\gamma \\approx \\frac{MP}{R}'
          },
          {
            text: 'From exterior angle relations for triangle NOC and triangle NIC:',
            math: 'i = \\alpha + \\gamma, \\quad r = \\gamma - \\beta'
          },
          {
            text: 'By Snell’s law for small angles, μ₁ i = μ₂ r:',
            math: '\\mu_1 (\\alpha + \\gamma) = \\mu_2 (\\gamma - \\beta) \\implies \\mu_1 \\alpha + \\mu_2 \\beta = (\\mu_2 - \\mu_1) \\gamma'
          },
          {
            text: 'Substitute angles MP/(-u), MP/v, and MP/R and cancel MP:',
            math: '\\mu_1 \\left(\\frac{1}{-u}\\right) + \\mu_2 \\left(\\frac{1}{v}\\right) = (\\mu_2 - \\mu_1) \\left(\\frac{1}{R}\\right)'
          },
          {
            text: 'Rearranging terms gives the fundamental spherical refraction equation:',
            math: '\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}'
          }
        ],
        finalFormula: '(μ₂ / v) - (μ₁ / u) = (μ₂ - μ₁) / R',
        latexFinalFormula: '\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}',
        conclusion: 'Applies to both convex and concave refracting surfaces with appropriate sign conventions.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_lens_makers_formula',
        formulaId: 'lens_makers_formula',
        title: 'Lens Maker’s Formula for a Thin Double Convex Lens',
        statement: 'Derive the Lens Maker’s formula 1/f = (μ - 1)(1/R₁ - 1/R₂) for a thin lens of refractive index μ placed in air.',
        diagramNote: 'Thin double convex lens with radii of curvature R₁ and R₂. Object O forms intermediate image I₁ at first surface, which acts as virtual object for second surface to form final image I.',
        assumptions: [
          'Lens is thin so distances measured from both surfaces can be referenced to optical center.',
          'Lens medium has refractive index μ in air (μ₁ = 1, μ₂ = μ).'
        ],
        formula: '1/f = (μ - 1)(1/R₁ - 1/R₂)',
        latexFormula: '\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
        steps: [
          {
            text: 'Applying spherical refraction at the first surface of radius R₁ (object at u, image at v₁):',
            math: '\\frac{\\mu}{v_1} - \\frac{1}{u} = \\frac{\\mu - 1}{R_1} \\quad \\text{--- (1)}'
          },
          {
            text: 'Applying spherical refraction at the second surface of radius R₂ (virtual object at v₁, image at v, ray passes from medium μ to air 1):',
            math: '\\frac{1}{v} - \\frac{\\mu}{v_1} = \\frac{1 - \\mu}{R_2} = -\\frac{\\mu - 1}{R_2} \\quad \\text{--- (2)}'
          },
          {
            text: 'Adding equations (1) and (2), the intermediate term μ/v₁ cancels out:',
            math: '\\frac{1}{v} - \\frac{1}{u} = (\\mu - 1)\\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)'
          },
          {
            text: 'By definition of principal focal length f (when object is at infinity u = -∞, image forms at v = f):',
            math: '\\frac{1}{f} = (\\mu - 1)\\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)'
          }
        ],
        finalFormula: '1/f = (μ - 1)(1/R₁ - 1/R₂)',
        latexFinalFormula: '\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
        conclusion: 'Focal length depends directly on refractive index of lens material and the curvature of both surfaces.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_prism_formula',
        formulaId: 'prism_refraction',
        title: 'Refraction through a Triangular Prism & Minimum Deviation Formula',
        statement: 'Derive the prism formula μ = sin[(A + δ_m)/2] / sin(A/2) relating refractive index μ to angle of prism A and angle of minimum deviation δ_m.',
        diagramNote: 'Ray incident on prism face AB at angle i, refracted inside at angle r₁, incident on face AC at r₂, and emergent at angle e with total deviation δ.',
        assumptions: [
          'Monochromatic light passing through a glass prism of refracting angle A.',
          'At minimum deviation δ = δ_m, ray travels symmetrically parallel to the base (i = e and r₁ = r₂ = r).'
        ],
        formula: 'μ = sin[(A + δ_m) / 2] / sin(A / 2)',
        latexFormula: '\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}',
        steps: [
          {
            text: 'In quadrilateral AQNR, ∠A + ∠QNR = 180°. In triangle QNR, r₁ + r₂ + ∠QNR = 180°:',
            math: 'r_1 + r_2 = A'
          },
          {
            text: 'Total deviation δ produced by the prism is δ = (i - r₁) + (e - r₂):',
            math: '\\delta = i + e - (r_1 + r_2) = i + e - A'
          },
          {
            text: 'At minimum deviation δ = δ_m, by symmetry i = e and r₁ = r₂ = r:',
            math: '2r = A \\implies r = \\frac{A}{2}'
          },
          {
            text: 'Substitute r and i into the deviation equation:',
            math: '\\delta_m = 2i - A \\implies i = \\frac{A + \\delta_m}{2}'
          },
          {
            text: 'By Snell’s law at the first refracting face:',
            math: '\\mu = \\frac{\\sin i}{\\sin r} = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}'
          }
        ],
        finalFormula: 'μ = sin[(A + δ_m)/2] / sin(A/2)',
        latexFinalFormula: '\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}',
        conclusion: 'Provides a highly accurate experimental method for measuring refractive index using a spectrometer.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A double convex lens made of glass of refractive index 1.5 has radii of curvature 20 cm and 30 cm. Calculate its focal length in air.',
        formulaId: 'lens_makers_formula',
        formulaUsed: '1/f = (μ - 1) * (1/R₁ - 1/R₂)',
        valuesGiven: 'μ = 1.5, R₁ = +20 cm = +0.2 m, R₂ = -30 cm = -0.3 m',
        steps: [
          '1/f = (1.5 - 1) * [1/0.2 - 1/(-0.3)]',
          '1/f = 0.5 * (5 + 3.333) = 0.5 * 8.333',
          '1/f = 4.167 m⁻¹',
          'f = 1 / 4.167 = 0.24 m = 24 cm'
        ],
        finalAnswer: '24.0 cm (+0.24 m)'
      }
    ]
  },
  {
    id: 'ch10_wave_optics',
    unitNumber: 6,
    unitTitle: 'Unit 6: Optics',
    chapterNumber: 10,
    title: 'Chapter 10: Wave Optics',
    icon: 'Sun',
    description: 'Huygens’ principle (proof of laws of reflection and refraction), Young’s double slit interference, fringe width expression, and single slit diffraction.',
    concepts: [
      {
        title: 'Huygens’ Wavefront Principle',
        content: 'A wavefront is the locus of all points in a medium oscillating in the same phase. Every point on a wavefront acts as a secondary source of spherical wavelets. Tangent envelope to these secondary wavelets gives the new wavefront.',
        importance: 'high'
      },
      {
        title: 'Young’s Double Slit Experiment (Interference)',
        content: 'Two coherent sources with constant phase difference produce stable interference. Constructive interference (maxima): Path difference Δx = n λ. Destructive interference (minima): Δx = (2n - 1) λ/2. Fringe width β = (λ D) / d is uniform for all fringes.',
        importance: 'high'
      },
      {
        title: 'Single Slit Diffraction',
        content: 'Bending of light around edges of aperture of size comparable to wavelength. Minima condition: a sinθ = n λ. Central maximum angular half-width θ = λ/a; linear width 2x = 2 λ D / a (twice the width of secondary maxima).',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_snells_law_huygens',
        formulaId: 'snells_law',
        title: 'Proof of Snell’s Law of Refraction using Huygens’ Principle',
        statement: 'Using Huygens’ principle of wave propagation, prove Snell’s law of refraction (sin i / sin r = μ₂ / μ₁) for a plane wavefront incident on a plane refracting boundary.',
        diagramNote: 'Plane wavefront AB incident at angle i on boundary separating medium 1 (speed v₁) and medium 2 (speed v₂), forming refracted wavefront CD at angle r.',
        assumptions: [
          'Wavefront moves with speed v₁ in medium 1 and v₂ in medium 2.',
          'Let time taken by the disturbance to travel from B to C be t (BC = v₁ t).'
        ],
        formula: 'sin i / sin r = v₁ / v₂ = μ₂ / μ₁',
        latexFormula: '\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\mu_2}{\\mu_1}',
        steps: [
          {
            text: 'During time t, point B travels distance BC = v₁ t in medium 1 to reach boundary at C.',
            math: 'BC = v_1 t'
          },
          {
            text: 'In the same time t, the secondary wavelet from point A spreads into medium 2 with radius AD = v₂ t:',
            math: 'AD = v_2 t'
          },
          {
            text: 'From right-angled triangle ABC (in medium 1) and right-angled triangle ADC (in medium 2):',
            math: '\\sin i = \\frac{BC}{AC} = \\frac{v_1 t}{AC}, \\quad \\sin r = \\frac{AD}{AC} = \\frac{v_2 t}{AC}'
          },
          {
            text: 'Dividing sin i by sin r:',
            math: '\\frac{\\sin i}{\\sin r} = \\frac{v_1 t / AC}{v_2 t / AC} = \\frac{v_1}{v_2}'
          },
          {
            text: 'Since refractive index μ = c/v, v₁ / v₂ = μ₂ / μ₁:',
            math: '\\frac{\\sin i}{\\sin r} = \\frac{\\mu_2}{\\mu_1} \\implies \\mu_1 \\sin i = \\mu_2 \\sin r'
          }
        ],
        finalFormula: 'sin i / sin r = μ₂ / μ₁',
        latexFinalFormula: '\\frac{\\sin i}{\\sin r} = \\frac{\\mu_2}{\\mu_1}',
        conclusion: 'This mathematically proves Snell’s law of refraction based on wave theory.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_ydse_fringe_width',
        formulaId: 'ydse_fringe_width',
        title: 'Expression for Fringe Width in Young’s Double Slit Experiment',
        statement: 'Derive an expression for fringe width β of interference fringes formed in Young’s double slit experiment.',
        diagramNote: 'Two coherent slits S₁ and S₂ separated by distance d with screen at distance D. Point P on screen at distance y from central axis.',
        assumptions: [
          'Slit separation d ≪ distance to screen D.',
          'Point P is near the central fringe (y ≪ D).'
        ],
        formula: 'β = (λ D) / d',
        latexFormula: '\\beta = \\frac{\\lambda D}{d}',
        steps: [
          {
            text: 'Path difference Δx between waves from S₁ and S₂ arriving at point P at distance y from central maximum is:',
            math: '\\Delta x = S_2 P - S_1 P'
          },
          {
            text: 'Using right triangles for S₁P and S₂P:',
            math: '(S_2 P)^2 - (S_1 P)^2 = \\left[ D^2 + \\left(y + \\frac{d}{2}\\right)^2 \\right] - \\left[ D^2 + \\left(y - \\frac{d}{2}\\right)^2 \\right] = 2yd'
          },
          {
            text: 'Since S₂P + S₁P ≈ 2D for small angles:',
            math: 'S_2 P - S_1 P = \\frac{2yd}{S_2 P + S_1 P} \\approx \\frac{2yd}{2D} = \\frac{yd}{D}'
          },
          {
            text: 'For the nth bright fringe (constructive interference), path difference Δx = n λ:',
            math: '\\frac{y_n d}{D} = n \\lambda \\implies y_n = n \\frac{\\lambda D}{d}'
          },
          {
            text: 'Fringe width β is the separation between consecutive bright or dark fringes (y_n - y_(n-1)):',
            math: '\\beta = y_n - y_{n-1} = n \\frac{\\lambda D}{d} - (n - 1) \\frac{\\lambda D}{d} = \\frac{\\lambda D}{d}'
          }
        ],
        finalFormula: 'β = (λ D) / d',
        latexFinalFormula: '\\beta = \\frac{\\lambda D}{d}',
        conclusion: 'All bright and dark fringes have identical width β and equal spacing.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'In a Young’s double slit experiment, the slits are separated by 0.28 mm and the screen is placed 1.4 m away. The distance between the central bright fringe and the fourth bright fringe is 1.2 cm. Determine the wavelength of light used.',
        formulaId: 'ydse_fringe_width',
        formulaUsed: 'λ = (y_n * d) / (n * D)',
        valuesGiven: 'd = 0.28 × 10⁻³ m, D = 1.4 m, n = 4, y₄ = 1.2 × 10⁻² m',
        steps: [
          'Fringe width β = y₄ / 4 = (1.2 × 10⁻²) / 4 = 0.3 × 10⁻² m = 3 × 10⁻³ m',
          'λ = (β * d) / D',
          'λ = (3 × 10⁻³ * 0.28 × 10⁻³) / 1.4',
          'λ = (0.84 × 10⁻⁶) / 1.4 = 6.0 × 10⁻⁷ m'
        ],
        finalAnswer: '6.0 × 10⁻⁷ m (600 nm / 6000 Å)'
      }
    ]
  }
];
