import { Chapter } from '../../types';

export const units1_3: Chapter[] = [
  // ==========================================
  // UNIT 1: ELECTROSTATICS
  // ==========================================
  {
    id: 'ch1_electric_charges',
    unitNumber: 1,
    unitTitle: 'Unit 1: Electrostatics',
    chapterNumber: 1,
    title: 'Chapter 1: Electric Charges and Fields',
    icon: 'Zap',
    description: 'Coulomb’s law, electric dipole (axial & equatorial fields, torque), and Gauss’s law applications (infinite wire, infinite plane sheet, spherical shell).',
    concepts: [
      {
        title: "Coulomb's Law & Quantization",
        content: "Electric charge is quantized (q = ±ne) and conserved. Coulomb's law states that electrostatic force between two point charges is directly proportional to the product of charges and inversely proportional to the square of separation: F = (1/4πε₀)(|q₁q₂|/r²).",
        importance: 'high'
      },
      {
        title: "Electric Dipole & Dipole Moment",
        content: "An electric dipole consists of two equal and opposite point charges (±q) separated by a small distance 2a. Dipole moment p = q(2a) directed from -q to +q. Torque in uniform electric field: τ = p × E = pE sinθ. Potential energy: U = -p · E = -pE cosθ.",
        importance: 'high'
      },
      {
        title: "Gauss's Theorem & Symmetry Applications",
        content: "Total electric flux through any closed Gaussian surface equals q_enclosed / ε₀. Applications: Infinitely long straight wire E = λ/(2πε₀r); Infinite plane sheet E = σ/(2ε₀); Thin spherical shell E = (1/4πε₀)(q/r²) for r ≥ R and E = 0 inside.",
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_dipole_axial',
        formulaId: 'dipole_axial_field',
        title: 'Electric Field due to an Electric Dipole on Axial Line',
        statement: 'Derive an expression for the electric field intensity at an axial point of an electric dipole.',
        diagramNote: 'Dipole charges -q at A and +q at B separated by 2a. Axial point P at distance r from midpoint O.',
        assumptions: [
          'Point P lies on the axis passing through both charges at distance r from the dipole center (r > a).',
          'Medium between and around the charges is vacuum or air with permittivity ε₀.'
        ],
        formula: 'E = (1/4πε₀)(2pr / (r² - a²)²)',
        latexFormula: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2pr}{(r^2 - a^2)^2}',
        steps: [
          {
            text: 'Electric field at P due to positive charge +q at distance (r - a):',
            math: 'E_1 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{(r - a)^2} \\quad (\\text{directed away from } +q)'
          },
          {
            text: 'Electric field at P due to negative charge -q at distance (r + a):',
            math: 'E_2 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{(r + a)^2} \\quad (\\text{directed towards } -q)'
          },
          {
            text: 'Net electric field E = E₁ - E₂ along the dipole axis in the direction of p:',
            math: 'E = \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{1}{(r - a)^2} - \\frac{1}{(r + a)^2} \\right] = \\frac{q}{4\\pi\\varepsilon_0} \\left[ \\frac{4ar}{(r^2 - a^2)^2} \\right]'
          },
          {
            text: 'Substitute electric dipole moment p = q(2a):',
            math: 'E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2pr}{(r^2 - a^2)^2}'
          },
          {
            text: 'For a short dipole (r ≫ a), a² can be neglected compared to r²:',
            math: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2p}{r^3}'
          }
        ],
        finalFormula: 'E_axial = (1/4πε₀)(2p/r³)',
        latexFinalFormula: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2p}{r^3}',
        conclusion: 'The axial electric field is directed along the dipole moment vector p and falls off with 1/r³.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_dipole_equatorial',
        formulaId: 'dipole_equatorial_field',
        title: 'Electric Field due to an Electric Dipole on Equatorial Line',
        statement: 'Derive an expression for the electric field intensity at an equatorial point of an electric dipole.',
        diagramNote: 'Dipole charges -q and +q separated by 2a. Equatorial point P at perpendicular distance r on perpendicular bisector.',
        assumptions: [
          'Point P lies on the perpendicular bisector of the dipole at distance r from center O.',
          'Distance from each charge to P is d = √(r² + a²).'
        ],
        formula: 'E = (1/4πε₀)(p / (r² + a²)^(3/2))',
        latexFormula: 'E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{(r^2 + a^2)^{3/2}}',
        steps: [
          {
            text: 'Magnitudes of electric fields due to +q and -q are equal since distances are equal:',
            math: '|E_1| = |E_2| = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2 + a^2}'
          },
          {
            text: 'Resolving E₁ and E₂ into components: vertical components (E sinθ) cancel out. Horizontal components (E cosθ) add up in direction antiparallel to p:',
            math: 'E_{\\text{net}} = 2 E_1 \\cos\\theta = 2 \\left( \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2 + a^2} \\right) \\cos\\theta'
          },
          {
            text: 'From the right triangle, cosθ = a / √(r² + a²):',
            math: 'E_{\\text{net}} = \\frac{2qa}{4\\pi\\varepsilon_0 (r^2 + a^2)^{3/2}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{(r^2 + a^2)^{3/2}}'
          },
          {
            text: 'For a short dipole (r ≫ a):',
            math: 'E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^3}'
          }
        ],
        finalFormula: 'E_eq = (1/4πε₀)(p/r³)',
        latexFinalFormula: 'E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^3}',
        conclusion: 'The equatorial field is antiparallel to the dipole moment p and is exactly half of the axial field at the same distance.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_gauss_wire',
        formulaId: 'gauss_straight_wire',
        title: "Electric Field due to an Infinitely Long Straight Wire (Gauss's Theorem)",
        statement: "Using Gauss's theorem, derive the expression for the electric field at distance r from an infinitely long straight wire of uniform linear charge density λ.",
        diagramNote: 'Cylindrical Gaussian surface of radius r and length L coaxial with the uniformly charged line wire.',
        assumptions: [
          'Linear charge density λ is uniform along the infinite length.',
          'Electric field is purely radial by cylindrical symmetry.'
        ],
        formula: 'E = λ / (2πε₀r)',
        latexFormula: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}',
        steps: [
          {
            text: "By Gauss's law, total electric flux through the closed cylindrical surface is:",
            math: '\\oint \\mathbf{E} \\cdot d\\mathbf{A} = \\frac{q_{\\text{enclosed}}}{\\varepsilon_0} = \\frac{\\lambda L}{\\varepsilon_0}'
          },
          {
            text: 'Flux through the two flat end circular caps is zero because E is perpendicular to dA (cos 90° = 0):',
            math: '\\Phi_{\\text{caps}} = 0'
          },
          {
            text: 'Flux through the curved surface area (2πrL) where E is parallel to dA everywhere:',
            math: '\\Phi_{\\text{curved}} = E (2\\pi r L)'
          },
          {
            text: 'Equating total flux to enclosed charge over ε₀:',
            math: 'E (2\\pi r L) = \\frac{\\lambda L}{\\varepsilon_0} \\implies E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}'
          }
        ],
        finalFormula: 'E = λ / (2πε₀r)',
        latexFinalFormula: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}',
        conclusion: 'Electric field is inversely proportional to distance r and independent of the length of the wire.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_gauss_sheet',
        formulaId: 'gauss_plane_sheet',
        title: "Electric Field due to an Infinite Thin Plane Sheet of Charge (Gauss's Theorem)",
        statement: "Using Gauss's theorem, derive an expression for the electric field at a point near an infinitely large thin plane sheet of uniform surface charge density σ.",
        diagramNote: 'Cylindrical Gaussian pillbox of cross-sectional area A cutting perpendicularly through the charged plane sheet.',
        assumptions: [
          'Uniform surface charge density σ across the infinite plane.',
          'Electric field E is directed perpendicularly outwards from both sides of the sheet.'
        ],
        formula: 'E = σ / (2ε₀)',
        latexFormula: 'E = \\frac{\\sigma}{2\\varepsilon_0}',
        steps: [
          {
            text: 'Choose a Gaussian cylinder of cross-sectional area A cutting through the sheet. The charge enclosed is:',
            math: 'q_{\\text{enclosed}} = \\sigma A'
          },
          {
            text: 'Electric flux through curved cylindrical wall is zero because field E is parallel to surface (E ⊥ dA):',
            math: '\\Phi_{\\text{curved}} = 0'
          },
          {
            text: 'Electric flux through the two flat end circular faces (each of area A) where E is perpendicular to the face:',
            math: '\\Phi_{\\text{total}} = E A + E A = 2 E A'
          },
          {
            text: "By Gauss's theorem ∮ E · dA = q_enclosed / ε₀:",
            math: '2 E A = \\frac{\\sigma A}{\\varepsilon_0} \\implies E = \\frac{\\sigma}{2\\varepsilon_0}'
          }
        ],
        finalFormula: 'E = σ / (2ε₀)',
        latexFinalFormula: 'E = \\frac{\\sigma}{2\\varepsilon_0}',
        conclusion: 'Electric field is uniform, independent of distance r from the sheet, and directed perpendicularly outward (for positive σ).',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_gauss_spherical_shell',
        formulaId: 'gauss_spherical_shell',
        title: "Electric Field due to a Uniformly Charged Thin Spherical Shell (Gauss's Theorem)",
        statement: "Using Gauss's theorem, obtain expressions for the electric field due to a uniformly charged thin spherical shell of radius R and charge q at points (i) inside (r < R) and (ii) outside (r > R) the shell.",
        diagramNote: 'Concentric spherical Gaussian surface of radius r for inside (r < R) and outside (r > R) of charged shell of radius R.',
        assumptions: [
          'Charge q is uniformly distributed on the thin spherical shell of radius R.',
          'By spherical symmetry, electric field E is directed radially.'
        ],
        formula: 'E_outside = (1/4πε₀)(q/r²), E_inside = 0',
        latexFormula: 'E_{\\text{outside}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2}, \\quad E_{\\text{inside}} = 0',
        steps: [
          {
            text: 'Case (i) Outside the shell (r > R): Draw spherical Gaussian surface of radius r. Flux ∮ E · dA = E (4πr²). Charge enclosed = q:',
            math: 'E (4\\pi r^2) = \\frac{q}{\\varepsilon_0} \\implies E_{\\text{outside}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2}'
          },
          {
            text: 'For points outside, the entire charge behaves as if concentrated at the center of the sphere.',
            math: 'E_{\\text{outside}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2}'
          },
          {
            text: 'Case (ii) Inside the shell (r < R): Draw spherical Gaussian surface of radius r < R. Since charge resides solely on outer surface of shell, q_enclosed = 0:',
            math: 'E (4\\pi r^2) = \\frac{0}{\\varepsilon_0} \\implies E_{\\text{inside}} = 0'
          }
        ],
        finalFormula: 'E_outside = (1/4πε₀)(q/r²), E_inside = 0',
        latexFinalFormula: 'E_{\\text{outside}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2}, \\quad E_{\\text{inside}} = 0',
        conclusion: 'The electric field inside a uniformly charged conducting spherical shell is zero everywhere (Electrostatic Shielding).',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'An electric dipole of moment 4 × 10⁻⁹ C·m is aligned at 30° with a uniform electric field of 5 × 10⁴ N/C. Calculate the magnitude of the torque acting on it.',
        formulaId: 'dipole_torque',
        formulaUsed: 'τ = p * E * sin(θ)',
        valuesGiven: 'p = 4 × 10⁻⁹ C·m, E = 5 × 10⁴ N/C, θ = 30°',
        steps: [
          'τ = (4 × 10⁻⁹) * (5 × 10⁴) * sin(30°)',
          'τ = (20 × 10⁻⁵) * 0.5',
          'τ = 1.0 × 10⁻⁴ N·m'
        ],
        finalAnswer: '1.0 × 10⁻⁴ N·m'
      }
    ]
  },
  {
    id: 'ch2_potential_capacitance',
    unitNumber: 1,
    unitTitle: 'Unit 1: Electrostatics',
    chapterNumber: 2,
    title: 'Chapter 2: Electrostatic Potential and Capacitance',
    icon: 'Layers',
    description: 'Electric potential, dipole potential energy, parallel plate capacitors (with/without dielectric slab), combinations, and electrostatic energy density.',
    concepts: [
      {
        title: 'Electric Potential & Potential Energy',
        content: 'Potential V = (1/4πε₀)(q/r) is the work done per unit test charge in bringing it from infinity to r. Potential energy of dipole: U = -p · E = -pE cosθ. Equipotential surfaces are always perpendicular to electric field lines.',
        importance: 'high'
      },
      {
        title: 'Parallel Plate Capacitor & Dielectrics',
        content: 'Capacitance C = Q/V. In vacuum C = ε₀A/d. With dielectric slab of thickness t and constant K: C = ε₀A / [d - t(1 - 1/K)]. If completely filled (t = d), C = K C₀.',
        importance: 'high'
      },
      {
        title: 'Energy Stored & Energy Density',
        content: 'Energy stored in a capacitor: U = ½ C V² = Q²/(2C) = ½ Q V. Electrostatic energy density in the electric field: u = ½ ε₀ E².',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_parallel_capacitor_dielectric',
        formulaId: 'capacitance_dielectric_slab',
        title: 'Capacitance of a Parallel Plate Capacitor with Dielectric Slab',
        statement: 'Derive an expression for the capacitance of a parallel plate capacitor of plate area A and separation d having a dielectric slab of thickness t (t < d) and dielectric constant K.',
        diagramNote: 'Parallel plates of area A separated by d with charge densities ±σ. Dielectric slab of thickness t inside.',
        assumptions: [
          'Dielectric slab of thickness t < d is introduced between plates.',
          'Electric field in vacuum regions of thickness (d - t) is E₀ = σ/ε₀.',
          'Electric field inside the dielectric slab is reduced to E = E₀ / K.'
        ],
        formula: 'C = (ε₀A) / [d - t(1 - 1/K)]',
        latexFormula: 'C = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\frac{1}{K}\\right)}',
        steps: [
          {
            text: 'Electric field in air gap (thickness d - t) is E₀ = Q / (A ε₀). Inside dielectric (thickness t) is E = E₀ / K = Q / (K A ε₀).',
            math: 'E_0 = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}, \\quad E = \\frac{E_0}{K} = \\frac{Q}{K \\varepsilon_0 A}'
          },
          {
            text: 'Total potential difference V between the plates is the sum of potentials across air and dielectric:',
            math: 'V = E_0 (d - t) + E t = E_0 (d - t) + \\frac{E_0}{K} t = E_0 \\left[ (d - t) + \\frac{t}{K} \\right]'
          },
          {
            text: 'Substitute E₀ = Q / (ε₀ A) and rearrange terms:',
            math: 'V = \\frac{Q}{\\varepsilon_0 A} \\left[ d - t\\left(1 - \\frac{1}{K}\\right) \\right]'
          },
          {
            text: 'By definition of capacitance C = Q / V:',
            math: 'C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\frac{1}{K}\\right)}'
          }
        ],
        finalFormula: 'C = ε₀A / [d - t(1 - 1/K)]',
        latexFinalFormula: 'C = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\frac{1}{K}\\right)}',
        conclusion: 'Introducing a dielectric slab always increases the capacitance since K > 1.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_energy_stored_capacitor',
        formulaId: 'capacitor_energy',
        title: 'Energy Stored in a Charged Capacitor',
        statement: 'Derive an expression for the electrostatic potential energy stored in a capacitor of capacitance C charged to potential V.',
        diagramNote: 'Capacitor accumulating small charge dq at instantaneous potential V′ = q/C.',
        assumptions: [
          'Initial charge is zero, charged incrementally to final charge Q.',
          'Work done against electrostatic force is stored as potential energy U.'
        ],
        formula: 'U = ½ C V²',
        latexFormula: 'U = \\frac{1}{2} C V^2',
        steps: [
          {
            text: 'At an intermediate stage when the capacitor has charge q, potential difference is V′ = q/C.',
            math: 'V\' = \\frac{q}{C}'
          },
          {
            text: 'Small work done dW in transferring additional charge dq is:',
            math: 'dW = V\' dq = \\frac{q}{C} dq'
          },
          {
            text: 'Total work done W to charge from 0 to final charge Q is:',
            math: 'W = \\int_{0}^{Q} \\frac{q}{C} dq = \\frac{1}{C} \\left[ \\frac{q^2}{2} \\right]_0^Q = \\frac{Q^2}{2C}'
          },
          {
            text: 'Substitute Q = CV to obtain equivalent formulations:',
            math: 'U = \\frac{Q^2}{2C} = \\frac{1}{2} C V^2 = \\frac{1}{2} Q V'
          }
        ],
        finalFormula: 'U = ½ C V²',
        latexFinalFormula: 'U = \\frac{1}{2} C V^2',
        conclusion: 'Energy is stored in the electric field within the dielectric space between the capacitor plates.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A 900 pF parallel plate capacitor is charged by a 100 V battery. Calculate the electrostatic energy stored in it.',
        formulaId: 'capacitor_energy',
        formulaUsed: 'U = 0.5 * C * V^2',
        valuesGiven: 'C = 900 pF = 900 × 10⁻¹² F, V = 100 V',
        steps: [
          'U = 0.5 * (900 × 10⁻¹²) * (100)²',
          'U = 0.5 * (900 × 10⁻¹²) * 10000',
          'U = 4.5 × 10⁻⁶ Joules'
        ],
        finalAnswer: '4.5 × 10⁻⁶ J (4.5 μJ)'
      }
    ]
  },

  // ==========================================
  // UNIT 2: CURRENT ELECTRICITY
  // ==========================================
  {
    id: 'ch3_current_electricity',
    unitNumber: 2,
    unitTitle: 'Unit 2: Current Electricity',
    chapterNumber: 3,
    title: 'Chapter 3: Current Electricity',
    icon: 'Battery',
    description: 'Drift velocity, microscopic Ohm’s law, temperature coefficient of resistance, internal resistance, Kirchhoff’s laws, and Wheatstone bridge balancing.',
    concepts: [
      {
        title: 'Drift Velocity, Mobility & Current',
        content: 'Free electrons drift under applied electric field with velocity v_d = (eEτ)/m. Current I = n A e v_d. Electron mobility μ = v_d / E = eτ/m.',
        importance: 'high'
      },
      {
        title: "Microscopic Ohm's Law & Resistivity",
        content: 'Resistance R = ρ(L/A) where resistivity ρ = m / (n e² τ). Temperature variation: R_T = R₀(1 + α ΔT). Conductivity σ = 1/ρ = n e² τ / m.',
        importance: 'high'
      },
      {
        title: "Kirchhoff's Laws & Wheatstone Bridge",
        content: 'Kirchhoff’s 1st Law (Junction Rule): Σ I = 0 (charge conservation). Kirchhoff’s 2nd Law (Loop Rule): Σ ΔV = 0 (energy conservation). Wheatstone bridge balance condition: P/Q = R/S.',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_ohms_law_microscopic',
        formulaId: 'drift_velocity',
        title: 'Relation between Current and Drift Velocity & Deduction of Ohm’s Law',
        statement: 'Derive the relation I = nAev_d and hence deduce the expression for electrical resistivity ρ = m / (ne²τ).',
        diagramNote: 'Cylindrical conductor of length L and cross-sectional area A with electron density n moving with drift velocity v_d.',
        assumptions: [
          'Number of conduction electrons per unit volume is n.',
          'Electrons move with average drift velocity v_d under electric field E = V/L.'
        ],
        formula: 'I = nAev_d, ρ = m / (ne²τ)',
        latexFormula: 'I = n A e v_d, \\quad \\rho = \\frac{m}{n e^2 \\tau}',
        steps: [
          {
            text: 'Volume of conductor = A L. Total number of free electrons = n A L. Total mobile charge Q = (n A L) e.',
            math: 'Q = n A L e'
          },
          {
            text: 'Time taken by electrons to cross length L at drift speed v_d is t = L / v_d:',
            math: 'I = \\frac{Q}{t} = \\frac{n A L e}{L / v_d} = n A e v_d'
          },
          {
            text: 'Substitute drift velocity v_d = (e E τ) / m where E = V / L:',
            math: 'I = n A e \\left( \\frac{e V \\tau}{m L} \\right) = \\left( \\frac{n e^2 \\tau A}{m L} \\right) V'
          },
          {
            text: 'Rearrange into Ohm’s law V = I R:',
            math: '\\frac{V}{I} = \\frac{m L}{n e^2 \\tau A} = R'
          },
          {
            text: 'Comparing with R = ρ (L / A) yields the resistivity:',
            math: '\\rho = \\frac{m}{n e^2 \\tau}'
          }
        ],
        finalFormula: 'R = ρ(L/A) with ρ = m / (ne²τ)',
        latexFinalFormula: '\\rho = \\frac{m}{n e^2 \\tau}',
        conclusion: 'Resistivity depends only on material properties (electron density n and relaxation time τ) and temperature.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_wheatstone_bridge',
        formulaId: 'wheatstone_bridge',
        title: 'Balance Condition of Wheatstone Bridge',
        statement: 'Using Kirchhoff’s loop laws, obtain the condition for balancing of a Wheatstone bridge.',
        diagramNote: 'Four resistors P, Q, R, S connected in a diamond with galvanometer G across BD and battery across AC.',
        assumptions: [
          'At balance, galvanometer current I_g = 0, so potential at node B equals potential at node D (V_B = V_D).'
        ],
        formula: 'P / Q = R / S',
        latexFormula: '\\frac{P}{Q} = \\frac{R}{S}',
        steps: [
          {
            text: 'When I_g = 0, current in arm AB equals current in BC (I₁), and current in AD equals current in DC (I₂).',
            math: 'I_{AB} = I_{BC} = I_1, \\quad I_{AD} = I_{DC} = I_2'
          },
          {
            text: 'Applying Kirchhoff’s Loop Rule to closed loop ABDA:',
            math: '-I_1 P + I_2 R = 0 \\implies I_1 P = I_2 R \\quad \\text{--- (1)}'
          },
          {
            text: 'Applying Kirchhoff’s Loop Rule to closed loop BCDB:',
            math: '-I_1 Q + I_2 S = 0 \\implies I_1 Q = I_2 S \\quad \\text{--- (2)}'
          },
          {
            text: 'Dividing equation (1) by equation (2):',
            math: '\\frac{I_1 P}{I_1 Q} = \\frac{I_2 R}{I_2 S} \\implies \\frac{P}{Q} = \\frac{R}{S}'
          }
        ],
        finalFormula: 'P/Q = R/S',
        latexFinalFormula: '\\frac{P}{Q} = \\frac{R}{S}',
        conclusion: 'The balance condition is independent of the battery emf and galvanometer sensitivity.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_potentiometer_emf_comparison',
        formulaId: 'potentiometer_emf_ratio',
        title: 'Comparison of EMF of Two Primary Cells using a Potentiometer',
        statement: 'Explain the principle of a potentiometer and derive the formula E₁/E₂ = l₁/l₂ for comparing the electromotive forces (EMF) of two cells.',
        diagramNote: 'Potentiometer wire AB of uniform resistance with driver cell, two primary cells E₁ and E₂ connected through a two-way key to galvanometer and sliding jockey.',
        assumptions: [
          'Potentiometer wire has uniform cross-section and homogeneous resistance per unit length k (potential gradient).',
          'EMF of driver battery in auxiliary circuit is greater than E₁ and E₂.'
        ],
        formula: 'E₁ / E₂ = l₁ / l₂',
        latexFormula: '\\frac{E_1}{E_2} = \\frac{l_1}{l_2}',
        steps: [
          {
            text: 'Let k be the potential gradient (fall in potential per unit length) along the potentiometer wire.',
            math: 'V = k \\cdot l'
          },
          {
            text: 'When cell E₁ is introduced in the secondary circuit and null deflection is obtained at length l₁:',
            math: 'E_1 = k \\cdot l_1 \\quad \\text{--- (1)}'
          },
          {
            text: 'When cell E₂ is introduced and null deflection is obtained at length l₂:',
            math: 'E_2 = k \\cdot l_2 \\quad \\text{--- (2)}'
          },
          {
            text: 'Dividing equation (1) by equation (2) cancels potential gradient k:',
            math: '\\frac{E_1}{E_2} = \\frac{l_1}{l_2}'
          }
        ],
        finalFormula: 'E₁ / E₂ = l₁ / l₂',
        latexFinalFormula: '\\frac{E_1}{E_2} = \\frac{l_1}{l_2}',
        conclusion: 'The potentiometer is an ideal null method device because at balance point no current is drawn from the measured cells.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_potentiometer_internal_resistance',
        formulaId: 'potentiometer_internal_res',
        title: 'Determination of Internal Resistance of a Cell using a Potentiometer',
        statement: 'Derive the formula r = R(l₁/l₂ - 1) for finding the internal resistance of a primary cell using a potentiometer.',
        diagramNote: 'Cell E with internal resistance r shunted by resistance box R and key K₂, connected to potentiometer wire of balance lengths l₁ (open key) and l₂ (closed key).',
        assumptions: [
          'Uniform potential gradient k along the potentiometer wire.',
          'Shunt resistance R is connected across the cell via key K₂.'
        ],
        formula: 'r = R (l₁ / l₂ - 1)',
        latexFormula: 'r = R\\left(\\frac{l_1}{l_2} - 1\\right)',
        steps: [
          {
            text: 'When key K₂ is open (no current drawn through shunt), balancing length is l₁ for EMF E:',
            math: 'E = k \\cdot l_1 \\quad \\text{--- (1)}'
          },
          {
            text: 'When key K₂ is closed, current flows through external resistor R and terminal voltage V balances at length l₂:',
            math: 'V = k \\cdot l_2 \\quad \\text{--- (2)}'
          },
          {
            text: 'Dividing equation (1) by (2) gives E / V = l₁ / l₂:',
            math: '\\frac{E}{V} = \\frac{l_1}{l_2}'
          },
          {
            text: 'From relation between EMF E, terminal voltage V, and internal resistance r: E = I(R + r) and V = I R, so E/V = (R + r)/R = 1 + r/R:',
            math: '1 + \\frac{r}{R} = \\frac{l_1}{l_2} \\implies r = R\\left( \\frac{l_1}{l_2} - 1 \\right)'
          }
        ],
        finalFormula: 'r = R(l₁/l₂ - 1)',
        latexFinalFormula: 'r = R\\left(\\frac{l_1}{l_2} - 1\\right)',
        conclusion: 'Allows high-precision determination of internal resistance without altering circuit voltages.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A copper wire of cross-sectional area 1.0 × 10⁻⁶ m² carries a current of 1.5 A. Assuming free electron density n = 8.5 × 10²⁸ m⁻³, calculate the drift velocity of electrons.',
        formulaId: 'drift_velocity',
        formulaUsed: 'v_d = I / (n * A * e)',
        valuesGiven: 'I = 1.5 A, A = 1.0 × 10⁻⁶ m², n = 8.5 × 10²⁸ m⁻³, e = 1.6 × 10⁻¹⁹ C',
        steps: [
          'v_d = 1.5 / (8.5 × 10²⁸ * 1.0 × 10⁻⁶ * 1.6 × 10⁻¹⁹)',
          'v_d = 1.5 / (1.36 × 10⁴)',
          'v_d = 1.10 × 10⁻⁴ m/s'
        ],
        finalAnswer: '1.10 × 10⁻⁴ m/s (0.11 mm/s)'
      }
    ]
  },

  // ==========================================
  // UNIT 3: MAGNETIC EFFECTS OF CURRENT & MAGNETISM
  // ==========================================
  {
    id: 'ch4_moving_charges_magnetism',
    unitNumber: 3,
    unitTitle: 'Unit 3: Magnetic Effects of Current and Magnetism',
    chapterNumber: 4,
    title: 'Chapter 4: Moving Charges and Magnetism',
    icon: 'Magnet',
    description: 'Biot-Savart law, circular loop magnetic field on axis, Ampère’s circuital law, Lorentz force & helical paths, parallel currents, and moving coil galvanometer.',
    concepts: [
      {
        title: "Biot-Savart Law & Circular Loop",
        content: "Magnetic field element dB = (μ₀/4π) (I dl sinθ / r²). Magnetic field on the axis of a circular loop of radius R carrying current I at distance x: B = (μ₀ I R²) / [2 (R² + x²)^(3/2)]. At center (x = 0), B = μ₀ I / (2R).",
        importance: 'high'
      },
      {
        title: "Ampère’s Circuital Law & Lorentz Force",
        content: "Ampère's law: ∮ B · dl = μ₀ I_enclosed. Solenoid field B = μ₀ n I. Lorentz force on charged particle: F = q(E + v × B). In pure magnetic field (v ⊥ B), circular motion of radius r = mv / (qB) and frequency f = qB / (2πm).",
        importance: 'high'
      },
      {
        title: "Parallel Currents & Galvanometer Conversion",
        content: "Force per unit length between parallel wires: F/L = (μ₀ I₁ I₂) / (2π d) (Defines 1 Ampere). Moving coil galvanometer torque τ = N I A B. Conversion to Ammeter requires small shunt S = (I_g R_g)/(I - I_g); Voltmeter requires series R = (V/I_g) - R_g.",
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_magnetic_field_circular_loop_axis',
        formulaId: 'biot_savart_loop_axis',
        title: 'Magnetic Field on the Axis of a Circular Current Loop',
        statement: 'Using Biot-Savart law, derive the expression for the magnetic field at a point on the axis of a circular loop carrying current I.',
        diagramNote: 'Circular loop of radius R in y-z plane centered at origin. Point P on x-axis at distance x from center.',
        assumptions: [
          'Loop of radius R carries steady current I.',
          'Point P lies on the axis at distance x from center O. Distance from element dl to P is r = √(R² + x²).'
        ],
        formula: 'B = (μ₀ I R²) / [2(R² + x²)^(3/2)]',
        latexFormula: 'B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}',
        steps: [
          {
            text: 'Current element Idl is perpendicular to radius vector r, so angle θ = 90° (sin 90° = 1):',
            math: 'dB = \\frac{\\mu_0}{4\\pi} \\frac{I dl}{r^2} = \\frac{\\mu_0}{4\\pi} \\frac{I dl}{R^2 + x^2}'
          },
          {
            text: 'Resolving dB: perpendicular components dB cosα cancel by symmetry. Axial components dB sinα add up:',
            math: 'dB_x = dB \\sin\\alpha = \\left( \\frac{\\mu_0 I dl}{4\\pi(R^2 + x^2)} \\right) \\frac{R}{\\sqrt{R^2 + x^2}}'
          },
          {
            text: 'Integrating over the whole circular loop (∮ dl = 2πR):',
            math: 'B = \\int dB_x = \\frac{\\mu_0 I R}{4\\pi(R^2 + x^2)^{3/2}} \\oint dl = \\frac{\\mu_0 I R (2\\pi R)}{4\\pi(R^2 + x^2)^{3/2}}'
          },
          {
            text: 'Simplifying the constant factor:',
            math: 'B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}'
          }
        ],
        finalFormula: 'B = (μ₀ I R²) / [2(R² + x²)^(3/2)]',
        latexFinalFormula: 'B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}',
        conclusion: 'At center (x = 0), field reduces to B = μ₀ I / (2R). For N turns, multiply by N.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_force_parallel_wires',
        formulaId: 'force_parallel_wires',
        title: 'Force per Unit Length between Two Parallel Current-Carrying Conductors',
        statement: 'Derive an expression for the force per unit length between two infinitely long straight parallel conductors carrying steady currents in the same direction, and hence define the standard SI Ampere.',
        diagramNote: 'Two parallel straight wires separated by distance d carrying currents I₁ and I₂.',
        assumptions: [
          'Wires are placed in vacuum/air separated by perpendicular distance d.',
          'Currents I₁ and I₂ flow parallel in the same direction.'
        ],
        formula: 'F/L = (μ₀ I₁ I₂) / (2π d)',
        latexFormula: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
        steps: [
          {
            text: 'Wire 1 carrying current I₁ creates magnetic field B₁ at the position of Wire 2:',
            math: 'B_1 = \\frac{\\mu_0 I_1}{2\\pi d} \\quad (\\text{directed inward by Right Hand Thumb Rule})'
          },
          {
            text: 'Wire 2 carrying current I₂ experiences magnetic force on segment of length L in field B₁:',
            math: 'F = I_2 L B_1 \\sin(90^\\circ) = I_2 L \\left( \\frac{\\mu_0 I_1}{2\\pi d} \\right)'
          },
          {
            text: 'Rearranging for force per unit length (F/L):',
            math: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}'
          },
          {
            text: 'By Fleming’s Left Hand Rule, the force is attractive when currents flow in the same direction, and repulsive when antiparallel.',
            math: '\\text{Definition: } 1\\text{ A is that current which produces } 2 \\times 10^{-7}\\text{ N/m force when separated by } 1\\text{ m in vacuum.}'
          }
        ],
        finalFormula: 'F/L = (μ₀ I₁ I₂) / (2π d)',
        latexFinalFormula: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
        conclusion: 'Parallel currents attract; antiparallel currents repel.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A galvanometer coil has resistance 12 Ω and shows full scale deflection for a current of 3 mA (0.003 A). How can it be converted into a voltmeter of range 0 to 18 V?',
        formulaId: 'galvanometer_voltmeter',
        formulaUsed: 'R = (V / I_g) - R_g',
        valuesGiven: 'V = 18 V, I_g = 0.003 A, R_g = 12 Ω',
        steps: [
          'R = (18 / 0.003) - 12',
          'R = 6000 - 12',
          'R = 5988 Ω'
        ],
        finalAnswer: '5988 Ω in series'
      }
    ]
  },
  {
    id: 'ch5_magnetism_matter',
    unitNumber: 3,
    unitTitle: 'Unit 3: Magnetic Effects of Current and Magnetism',
    chapterNumber: 5,
    title: 'Chapter 5: Magnetism and Matter',
    icon: 'Compass',
    description: 'Magnetic dipole moment, bar magnet as equivalent solenoid, magnetic field on axial/equatorial lines, torque, potential energy, and magnetic materials (dia, para, ferro).',
    concepts: [
      {
        title: 'Magnetic Dipole Moment & Bar Magnet',
        content: 'Current loop acts as magnetic dipole with dipole moment M = N I A. A bar magnet of pole strength m and magnetic length 2l has moment M = m(2l). Field on axial line: B_ax = (μ₀/4π)(2M/r³); on equatorial line: B_eq = (μ₀/4π)(M/r³).',
        importance: 'high'
      },
      {
        title: 'Torque & Potential Energy in Magnetic Field',
        content: 'Torque on magnetic dipole: τ = M × B = M B sinθ. Potential energy: U = -M · B = -M B cosθ. Stable equilibrium at θ = 0° (U = -MB), unstable at θ = 180° (U = +MB).',
        importance: 'medium'
      },
      {
        title: 'Magnetic Properties of Materials',
        content: 'Magnetic susceptibility χ_m = M_net / H. Relative permeability μ_r = 1 + χ_m. Diamagnetic: χ < 0 (repelled by magnets); Paramagnetic: χ > 0 small (attracted weakly, Curie law χ ∝ 1/T); Ferromagnetic: χ ≫ 1 (strong domain alignment, hysteresis).',
        importance: 'high'
      }
    ],
    derivations: [
      {
        id: 'deriv_magnetic_dipole_field',
        formulaId: 'magnetic_dipole_axial',
        title: 'Magnetic Field of a Magnetic Dipole (Axial and Equatorial)',
        statement: 'Write expressions for magnetic field intensity on axial and equatorial lines of a short bar magnet of magnetic dipole moment M.',
        diagramNote: 'Bar magnet of length 2l and magnetic moment M with axial point at r and equatorial point at r.',
        assumptions: [
          'Short bar magnet approximation (r ≫ l).',
          'Permeability of free space is μ₀.'
        ],
        formula: 'B_axial = (μ₀/4π)(2M/r³), B_eq = (μ₀/4π)(M/r³)',
        latexFormula: 'B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2M}{r^3}, \\quad B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{M}{r^3}',
        steps: [
          {
            text: 'By mathematical analogy with an electric dipole (replacing 1/4πε₀ with μ₀/4π and p with M):',
            math: 'B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2M r}{(r^2 - l^2)^2} \\approx \\frac{\\mu_0}{4\\pi} \\frac{2M}{r^3} \\quad (\\text{for } r \\gg l)'
          },
          {
            text: 'On the equatorial line, the magnetic field is directed from North to South (opposite to M):',
            math: 'B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{M}{(r^2 + l^2)^{3/2}} \\approx \\frac{\\mu_0}{4\\pi} \\frac{M}{r^3} \\quad (\\text{for } r \\gg l)'
          }
        ],
        finalFormula: 'B_axial = 2 B_eq = (μ₀/4π)(2M/r³)',
        latexFinalFormula: 'B_{\\text{axial}} = 2 B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{2M}{r^3}',
        conclusion: 'Axial magnetic field is twice the equatorial field at the same distance r.',
        iscRequirement: 'Required'
      },
      {
        id: 'deriv_earth_magnetic_elements',
        formulaId: 'earth_magnetic_elements',
        title: "Earth's Magnetic Elements (Declination, Dip, and Horizontal Component)",
        statement: "Define magnetic declination (θ), magnetic dip/inclination (δ), and derive the relations between the horizontal component B_H, vertical component B_V, and total magnetic field B of the Earth.",
        diagramNote: "Magnetic meridian showing total Earth field B resolved into horizontal component B_H along magnetic north and vertical component B_V downward at dip angle δ.",
        assumptions: [
          'Earth’s magnetic field B lies in the magnetic meridian.',
          'Angle of dip δ is the angle between B and the horizontal plane.'
        ],
        formula: 'B_H = B cos δ, B_V = B sin δ, tan δ = B_V / B_H, B = √(B_H² + B_V²)',
        latexFormula: 'B_H = B\\cos\\delta, \\quad B_V = B\\sin\\delta, \\quad \\tan\\delta = \\frac{B_V}{B_H}, \\quad B = \\sqrt{B_H^2 + B_V^2}',
        steps: [
          {
            text: 'Resolving total magnetic field B of the Earth along horizontal and vertical directions in the magnetic meridian:',
            math: 'B_H = B\\cos\\delta \\quad \\text{--- (1)}, \\qquad B_V = B\\sin\\delta \\quad \\text{--- (2)}'
          },
          {
            text: 'Dividing equation (2) by equation (1) gives the angle of dip δ:',
            math: '\\frac{B_V}{B_H} = \\frac{B\\sin\\delta}{B\\cos\\delta} = \\tan\\delta \\implies \\tan\\delta = \\frac{B_V}{B_H}'
          },
          {
            text: 'Squaring and adding equations (1) and (2) gives total field magnitude:',
            math: 'B_H^2 + B_V^2 = B^2 (\\cos^2\\delta + \\sin^2\\delta) = B^2 \\implies B = \\sqrt{B_H^2 + B_V^2}'
          },
          {
            text: 'At magnetic equator: δ = 0°, B_H = B, B_V = 0. At magnetic poles: δ = 90°, B_H = 0, B_V = B.',
            math: '\\delta = 0^\\circ \\implies B_V = 0; \\quad \\delta = 90^\\circ \\implies B_H = 0'
          }
        ],
        finalFormula: 'tan δ = B_V / B_H, B = √(B_H² + B_V²)',
        latexFinalFormula: '\\tan\\delta = \\frac{B_V}{B_H}, \\quad B = \\sqrt{B_H^2 + B_V^2}',
        conclusion: 'Completely specifies the magnitude and direction of the Earth’s magnetic field at any geographic location.',
        iscRequirement: 'Required'
      }
    ],
    numericals: [
      {
        question: 'A short bar magnet placed with its axis at 30° with an external magnetic field of 0.25 T experiences a torque of 4.5 × 10⁻² J. What is the magnetic moment of the magnet?',
        formulaId: 'magnetic_torque',
        formulaUsed: 'M = τ / (B * sin(θ))',
        valuesGiven: 'τ = 4.5 × 10⁻² N·m, B = 0.25 T, θ = 30°',
        steps: [
          'M = (4.5 × 10⁻²) / (0.25 * sin(30°))',
          'M = (4.5 × 10⁻²) / (0.25 * 0.5)',
          'M = (4.5 × 10⁻²) / 0.125 = 0.36 J/T'
        ],
        finalAnswer: '0.36 J/T (or A·m²)'
      }
    ]
  }
];
