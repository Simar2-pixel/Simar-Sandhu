const fs = require('fs');

let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

const updatedDerivations = {
  'electrostatics': `[
      {
        title: 'Electric Field due to a Point Charge',
        formula: 'E = F/q = (1/4πε₀)(q/r²)',
        formulaId: 'electric_field_point',
        steps: [
          { text: 'Consider a source charge q at the origin and a test charge q₀ at distance r.' },
          { text: 'By Coulomb\\'s Law, the force on q₀ is:' },
          { math: '\\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{q q_0}{r^2}' },
          { text: 'Electric field E is defined as the force per unit test charge (E = F/q₀):' },
          { math: 'E = \\\\frac{F}{q_0} = \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{q}{r^2}' }
        ],
        finalFormula: 'E = (1/4πε₀)(q/r²)',
        latexFinalFormula: 'E = \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{q}{r^2}',
        iscRequirement: 'Required'
      },
      {
        title: 'Electric Field due to a Dipole (Axial Line)',
        formula: 'E = (1/4πε₀)(2pr / (r² - a²)²)',
        steps: [
          { text: 'Consider a dipole with charges +q and -q separated by distance 2a.' },
          { text: 'Let P be a point on the axial line at distance r from the center of the dipole.' },
          { text: 'Electric field at P due to +q (closer charge, distance r-a):' },
          { math: 'E_+ = \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{q}{(r - a)^2}' },
          { text: 'Electric field at P due to -q (further charge, distance r+a):' },
          { math: 'E_- = \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{q}{(r + a)^2}' },
          { text: 'Since E_+ and E_- are in opposite directions, the net electric field is E = E_+ - E_-' },
          { math: 'E = \\\\frac{q}{4\\\\pi\\\\varepsilon_0} \\\\left[ \\\\frac{1}{(r - a)^2} - \\\\frac{1}{(r + a)^2} \\\\right]' },
          { text: 'Simplifying the expression using (r-a)²(r+a)² = (r²-a²)²:' },
          { math: 'E = \\\\frac{q}{4\\\\pi\\\\varepsilon_0} \\\\left[ \\\\frac{(r+a)^2 - (r-a)^2}{(r^2 - a^2)^2} \\\\right] = \\\\frac{q}{4\\\\pi\\\\varepsilon_0} \\\\frac{4ar}{(r^2 - a^2)^2}' },
          { text: 'Since dipole moment p = q(2a), we substitute 4qa = 2p:' }
        ],
        finalFormula: 'E = (1/4πε₀)(2pr / (r² - a²)²)',
        latexFinalFormula: 'E = \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{2pr}{(r^2 - a^2)^2}',
        iscRequirement: 'Required'
      },
      {
        title: 'Electric Field due to a Dipole (Equatorial Line)',
        formula: 'E = (1/4πε₀)(p / (r² + a²)^(3/2))',
        steps: [
          { text: 'Consider a dipole with charges +q and -q separated by 2a.' },
          { text: 'Let P be a point on the equatorial line at perpendicular distance r from the center.' },
          { text: 'The distance from either charge to P is √(r² + a²).' },
          { text: 'Electric field magnitudes due to +q and -q are equal:' },
          { math: '|E_+| = |E_-| = \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{q}{r^2 + a^2}' },
          { text: 'The vertical components (E sinθ) cancel out. The horizontal components (E cosθ) add up, parallel to the dipole axis.' },
          { math: 'E_{net} = E_+ \\\\cos\\\\theta + E_- \\\\cos\\\\theta = 2E \\\\cos\\\\theta' },
          { text: 'From the geometry of the triangle, cosθ = a / √(r² + a²):' },
          { math: 'E_{net} = 2 \\\\left( \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{q}{r^2 + a^2} \\\\right) \\\\frac{a}{\\\\sqrt{r^2 + a^2}}' },
          { text: 'Since dipole moment p = q(2a):' }
        ],
        finalFormula: 'E = (1/4πε₀)(p / (r² + a²)^(3/2))',
        latexFinalFormula: 'E = \\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{p}{(r^2 + a^2)^{3/2}}',
        iscRequirement: 'Required'
      },
      {
        title: 'Electric Field due to an Infinitely Long Straight Wire',
        formula: 'E = λ / (2πε₀r)',
        formulaId: 'gauss_law',
        steps: [
          { text: 'Consider an infinitely long straight wire with uniform linear charge density λ.' },
          { text: 'To find E at distance r, construct a cylindrical Gaussian surface of radius r and length L coaxial with the wire.' },
          { text: 'By Gauss\\'s Law, the total electric flux Φ_E equals the enclosed charge divided by ε₀.' },
          { math: '\\\\oint \\\\mathbf{E} \\\\cdot d\\\\mathbf{A} = \\\\frac{q_{enc}}{\\\\varepsilon_0}' },
          { text: 'The electric field is radial. Flux through the flat circular ends is zero because E is perpendicular to the area vector (cos 90° = 0).' },
          { text: 'Flux through the curved surface area (A = 2πrL) is E × 2πrL (since E is parallel to dA).' },
          { math: 'E (2\\\\pi r L) = \\\\frac{\\\\lambda L}{\\\\varepsilon_0}' },
          { text: 'Dividing both sides by 2πrL gives the electric field:' }
        ],
        finalFormula: 'E = λ / (2πε₀r)',
        latexFinalFormula: 'E = \\\\frac{\\\\lambda}{2\\\\pi\\\\varepsilon_0 r}',
        iscRequirement: 'Required'
      },
      {
        title: 'Electric Field due to an Infinite Plane Sheet',
        formula: 'E = σ / (2ε₀)',
        formulaId: 'gauss_law',
        steps: [
          { text: 'Consider an infinite plane sheet with uniform surface charge density σ.' },
          { text: 'Construct a cylindrical Gaussian surface (a "pillbox") of cross-sectional area A extending symmetrically on both sides of the sheet.' },
          { text: 'By Gauss\\'s Law, total flux Φ_E = q_enc / ε₀.' },
          { math: '\\\\oint \\\\mathbf{E} \\\\cdot d\\\\mathbf{A} = \\\\frac{\\\\sigma A}{\\\\varepsilon_0}' },
          { text: 'The electric field is perpendicular to the sheet. Flux through the curved surface is zero.' },
          { text: 'Flux through the two flat circular ends is EA + EA = 2EA.' },
          { math: '2EA = \\\\frac{\\\\sigma A}{\\\\varepsilon_0}' },
          { text: 'Dividing both sides by 2A gives the constant electric field:' }
        ],
        finalFormula: 'E = σ / (2ε₀)',
        latexFinalFormula: 'E = \\\\frac{\\\\sigma}{2\\\\varepsilon_0}',
        iscRequirement: 'Required'
      },
      {
        title: 'Capacitance of a Parallel Plate Capacitor',
        formula: 'C = ε₀A / d',
        formulaId: 'capacitance',
        steps: [
          { text: 'Consider a parallel plate capacitor with plate area A and separation d, holding charges +Q and -Q.' },
          { text: 'Surface charge density on the plates is σ = Q/A.' },
          { text: 'The electric field between the plates (using Gauss\\'s law) is uniform:' },
          { math: 'E = \\\\frac{\\\\sigma}{\\\\varepsilon_0} = \\\\frac{Q}{A\\\\varepsilon_0}' },
          { text: 'The potential difference V between the plates is the work done per unit charge (V = Ed).' },
          { math: 'V = E \\\\cdot d = \\\\frac{Qd}{A\\\\varepsilon_0}' },
          { text: 'By definition, capacitance is C = Q / V.' },
          { math: 'C = \\\\frac{Q}{\\\\frac{Qd}{A\\\\varepsilon_0}} = \\\\frac{\\\\varepsilon_0 A}{d}' }
        ],
        finalFormula: 'C = ε₀A / d',
        latexFinalFormula: 'C = \\\\frac{\\\\varepsilon_0 A}{d}',
        iscRequirement: 'Required'
      },
      {
        title: 'Energy Stored in a Capacitor',
        formula: 'U = ½CV²',
        steps: [
          { text: 'Consider a capacitor of capacitance C initially uncharged. We transfer charge in small increments dq.' },
          { text: 'When the charge on the capacitor is q, the potential difference is V\\' = q/C.' },
          { text: 'The work done dW to transfer an additional charge dq against this potential is:' },
          { math: 'dW = V\\\' dq = \\\\frac{q}{C} dq' },
          { text: 'Total work done to charge the capacitor from 0 to final charge Q is the integral of dW.' },
          { math: 'W = \\\\int_{0}^{Q} \\\\frac{q}{C} dq = \\\\frac{1}{C} \\\\left[ \\\\frac{q^2}{2} \\\\right]_0^Q = \\\\frac{Q^2}{2C}' },
          { text: 'This work is stored as electrostatic potential energy U.' },
          { text: 'Substituting Q = CV gives U = ½(CV)²/C = ½CV².' },
          { math: 'U = \\\\frac{1}{2} CV^2 = \\\\frac{1}{2} QV' }
        ],
        finalFormula: 'U = ½CV²',
        latexFinalFormula: 'U = \\\\frac{1}{2} CV^2',
        iscRequirement: 'Required'
      }
    ]`,
  'current_electricity': `[
      {
        title: 'Relation between Drift Velocity and Current',
        formula: 'I = nAev_d',
        formulaId: 'drift_velocity',
        steps: [
          { text: 'Consider a conductor of length L and cross-sectional area A.' },
          { text: 'Let n be the number density of free electrons (electrons per unit volume), and e be the elementary charge.' },
          { text: 'The total volume of the conductor is AL. The total number of free electrons is nAL.' },
          { text: 'Total mobile charge in the conductor is Q = (nAL)e.' },
          { text: 'The time t taken for all these electrons to drift through length L at drift velocity v_d is:' },
          { math: 't = \\\\frac{L}{v_d}' },
          { text: 'Electric current I is the rate of flow of charge, I = Q / t.' },
          { math: 'I = \\\\frac{nALe}{\\\\frac{L}{v_d}}' },
          { text: 'Simplifying the expression by cancelling L:' }
        ],
        finalFormula: 'I = nAev_d',
        latexFinalFormula: 'I = nAe v_d',
        iscRequirement: 'Required'
      },
      {
        title: 'Deduction of Ohm\\'s Law',
        formula: 'V = IR',
        formulaId: 'ohms_law',
        steps: [
          { text: 'Drift velocity is given by v_d = (eE/m)τ, where E is electric field, m is electron mass, and τ is relaxation time.' },
          { text: 'We know the relationship between current and drift velocity is I = nAe(v_d).' },
          { text: 'Substitute v_d into the current equation:' },
          { math: 'I = nAe \\\\left( \\\\frac{eE}{m} \\\\tau \\\\right) = \\\\frac{ne^2 A \\\\tau}{m} E' },
          { text: 'Electric field E across a conductor of length L and potential difference V is E = V/L.' },
          { math: 'I = \\\\frac{ne^2 A \\\\tau}{m} \\\\left( \\\\frac{V}{L} \\\\right)' },
          { text: 'Rearrange to find the ratio V/I (which is defined as Resistance R):' },
          { math: '\\\\frac{V}{I} = \\\\frac{m L}{n e^2 \\\\tau A}' },
          { text: 'At constant temperature, m, n, e, τ, L, and A are constants, so V/I is constant, proving Ohm\\'s Law.' },
          { math: 'R = \\\\frac{m L}{n e^2 \\\\tau A} = \\\\rho \\\\frac{L}{A}' }
        ],
        finalFormula: 'V = IR',
        latexFinalFormula: 'V = I R',
        iscRequirement: 'Required'
      },
      {
        title: 'Internal Resistance and Terminal Voltage',
        formula: 'V = E - Ir',
        steps: [
          { text: 'Consider a cell of EMF E and internal resistance r connected to an external resistance R.' },
          { text: 'Total resistance of the circuit is (R + r). Current drawn from the cell is I.' },
          { math: 'I = \\\\frac{E}{R + r}' },
          { text: 'Rearranging the equation:' },
          { math: 'E = I(R + r) = IR + Ir' },
          { text: 'The term IR is the potential drop across the external resistance, which is the terminal voltage V.' },
          { math: 'E = V + Ir' },
          { text: 'Rearranging for V gives the terminal voltage of a discharging cell:' }
        ],
        finalFormula: 'V = E - Ir',
        latexFinalFormula: 'V = E - Ir',
        iscRequirement: 'Required'
      },
      {
        title: 'Wheatstone Bridge Principle',
        formula: 'P/Q = R/S',
        steps: [
          { text: 'Consider a Wheatstone bridge with four resistors P, Q, R, S and a galvanometer G between junctions B and D.' },
          { text: 'In a balanced state, no current flows through the galvanometer (I_g = 0), so potentials at B and D are equal (V_B = V_D).' },
          { text: 'Current I₁ flows through P and Q. Current I₂ flows through R and S.' },
          { text: 'Potential drop across P equals potential drop across R (since V_A - V_B = V_A - V_D):' },
          { math: 'I_1 P = I_2 R \\\\quad \\\\text{--- (1)}' },
          { text: 'Potential drop across Q equals potential drop across S (since V_B - V_C = V_D - V_C):' },
          { math: 'I_1 Q = I_2 S \\\\quad \\\\text{--- (2)}' },
          { text: 'Dividing equation (1) by equation (2):' },
          { math: '\\\\frac{I_1 P}{I_1 Q} = \\\\frac{I_2 R}{I_2 S}' },
          { text: 'Cancelling the currents yields the balancing condition:' }
        ],
        finalFormula: 'P/Q = R/S',
        latexFinalFormula: '\\\\frac{P}{Q} = \\\\frac{R}{S}',
        iscRequirement: 'Required'
      }
    ]`,
  'magnetic_effects': `[
      {
        title: 'Magnetic Field at the Center of a Circular Loop',
        formula: 'B = (μ₀I) / (2R)',
        formulaId: 'biot_savart',
        steps: [
          { text: 'Consider a circular loop of radius R carrying steady current I.' },
          { text: 'Take a small current element Idl. By Biot-Savart Law, the magnetic field dB at the center is:' },
          { math: 'dB = \\\\frac{\\\\mu_0}{4\\\\pi} \\\\frac{I dl \\\\sin\\\\theta}{R^2}' },
          { text: 'Since the current element is tangential and the radius vector is radial, the angle θ between them is 90° (sin 90° = 1).' },
          { math: 'dB = \\\\frac{\\\\mu_0}{4\\\\pi} \\\\frac{I dl}{R^2}' },
          { text: 'To find the total magnetic field B, integrate dB over the entire circular loop.' },
          { math: 'B = \\\\int dB = \\\\int \\\\frac{\\\\mu_0 I}{4\\\\pi R^2} dl = \\\\frac{\\\\mu_0 I}{4\\\\pi R^2} \\\\int dl' },
          { text: 'The integral of dl is the circumference of the loop, 2πR.' },
          { math: 'B = \\\\frac{\\\\mu_0 I}{4\\\\pi R^2} (2\\\\pi R)' },
          { text: 'Simplifying the expression:' }
        ],
        finalFormula: 'B = (μ₀I) / (2R)',
        latexFinalFormula: 'B = \\\\frac{\\\\mu_0 I}{2R}',
        iscRequirement: 'Required'
      },
      {
        title: 'Magnetic Field due to an Infinitely Long Straight Wire',
        formula: 'B = (μ₀I) / (2πr)',
        steps: [
          { text: 'Consider an infinitely long straight wire carrying current I.' },
          { text: 'To find B at a distance r, construct a circular Amperian loop of radius r centered on the wire.' },
          { text: 'By Ampere\\'s Circuital Law, the line integral of B around the closed loop equals μ₀ times the enclosed current.' },
          { math: '\\\\oint \\\\mathbf{B} \\\\cdot d\\\\mathbf{l} = \\\\mu_0 I_{enc}' },
          { text: 'By symmetry, the magnetic field B is tangent to the loop and constant in magnitude everywhere on the loop. Thus B and dl are parallel (cos 0° = 1).' },
          { math: 'B \\\\oint dl = \\\\mu_0 I' },
          { text: 'The integral of dl is the circumference of the Amperian loop, 2πr.' },
          { math: 'B (2\\\\pi r) = \\\\mu_0 I' },
          { text: 'Dividing by 2πr gives the magnetic field:' }
        ],
        finalFormula: 'B = (μ₀I) / (2πr)',
        latexFinalFormula: 'B = \\\\frac{\\\\mu_0 I}{2\\\\pi r}',
        iscRequirement: 'Required'
      },
      {
        title: 'Force between Two Parallel Current-Carrying Wires',
        formula: 'F/L = (μ₀I₁I₂) / (2πd)',
        steps: [
          { text: 'Consider two infinite parallel wires, wire 1 and wire 2, carrying currents I₁ and I₂ respectively, separated by distance d.' },
          { text: 'Wire 1 creates a magnetic field B₁ at the location of wire 2.' },
          { math: 'B_1 = \\\\frac{\\\\mu_0 I_1}{2\\\\pi d}' },
          { text: 'Wire 2, carrying current I₂, experiences a magnetic force in this field B₁. The force on a segment of length L is:' },
          { math: 'F = I_2 L B_1 \\\\sin(90^\\\\circ) = I_2 L B_1' },
          { text: 'Substituting B₁ into the force equation:' },
          { math: 'F = I_2 L \\\\left( \\\\frac{\\\\mu_0 I_1}{2\\\\pi d} \\\\right)' },
          { text: 'Rearranging gives the force per unit length (F/L) between the wires:' }
        ],
        finalFormula: 'F/L = (μ₀I₁I₂) / (2πd)',
        latexFinalFormula: '\\\\frac{F}{L} = \\\\frac{\\\\mu_0 I_1 I_2}{2\\\\pi d}',
        iscRequirement: 'Required'
      }
    ]`,
  'emi_ac': `[
      {
        title: 'Motional EMF',
        formula: 'E = Blv',
        formulaId: 'faradays_law',
        steps: [
          { text: 'Consider a straight conducting rod of length l moving with velocity v perpendicular to a uniform magnetic field B.' },
          { text: 'The free electrons in the rod experience a magnetic Lorentz force.' },
          { math: 'F_m = qvB' },
          { text: 'This force pushes electrons to one end, creating an electric field E inside the rod.' },
          { text: 'Equilibrium is reached when the electric force F_e = qE balances the magnetic force.' },
          { math: 'qE = qvB \\\\implies E = vB' },
          { text: 'The induced electromotive force (EMF) ε is the potential difference across length l (ε = El).' },
          { math: '\\\\varepsilon = (vB)l = Blv' }
        ],
        finalFormula: 'E = Blv',
        latexFinalFormula: '\\\\varepsilon = Blv',
        iscRequirement: 'Required'
      },
      {
        title: 'RMS Value of Alternating Current',
        formula: 'I_rms = I₀ / √2',
        formulaId: 'ac_rms_current',
        steps: [
          { text: 'Let the alternating current be I = I₀ sin(ωt).' },
          { text: 'The mean square value of current over one complete cycle (time period T) is:' },
          { math: '\\\\overline{I^2} = \\\\frac{1}{T} \\\\int_{0}^{T} I_0^2 \\\\sin^2(\\\\omega t) dt' },
          { text: 'Using the trigonometric identity sin²θ = (1 - cos 2θ) / 2:' },
          { math: '\\\\overline{I^2} = \\\\frac{I_0^2}{2T} \\\\int_{0}^{T} (1 - \\\\cos(2\\\\omega t)) dt' },
          { text: 'The integral of cos(2ωt) over a full period is zero.' },
          { math: '\\\\overline{I^2} = \\\\frac{I_0^2}{2T} \\\\left[ t \\\\right]_0^T = \\\\frac{I_0^2}{2T} (T) = \\\\frac{I_0^2}{2}' },
          { text: 'The RMS current is the square root of the mean square value:' },
          { math: 'I_{rms} = \\\\sqrt{\\\\frac{I_0^2}{2}} = \\\\frac{I_0}{\\\\sqrt{2}}' }
        ],
        finalFormula: 'I_rms = I₀ / √2',
        latexFinalFormula: 'I_{rms} = \\\\frac{I_0}{\\\\sqrt{2}}',
        iscRequirement: 'Required'
      }
    ]`,
  'em_waves': `[
      {
        title: 'Speed of EM Waves (Qualitative)',
        formula: 'c = 1 / √(μ₀ε₀)',
        formulaId: 'speed_of_light_em',
        steps: [
          { text: 'According to the ISC syllabus, derivation of the wave equation and velocity of EM waves is not required.' },
          { text: 'Maxwell\\'s equations show that electric and magnetic fields satisfy the wave equation, propagating at a speed c.' },
          { math: 'c = \\\\frac{1}{\\\\sqrt{\\\\mu_0 \\\\varepsilon_0}}' },
          { text: 'Substituting μ₀ = 4π × 10⁻⁷ T·m/A and ε₀ = 8.854 × 10⁻¹² F/m yields c ≈ 3 × 10⁸ m/s.' }
        ],
        finalFormula: 'c = 1 / √(μ₀ε₀)',
        latexFinalFormula: 'c = \\\\frac{1}{\\\\sqrt{\\\\mu_0 \\\\varepsilon_0}}',
        iscRequirement: 'Qualitative only'
      }
    ]`,
  'optics': `[
      {
        title: 'Lens Maker\\'s Formula',
        formula: '1/f = (μ - 1)(1/R₁ - 1/R₂)',
        formulaId: 'lens_formula',
        steps: [
          { text: 'Consider a thin biconvex lens of refractive index μ₂ placed in a medium of refractive index μ₁ (usually air, μ₁=1, μ₂=μ).' },
          { text: 'Refraction at the first spherical surface (radius R₁): A point object O forms an intermediate virtual image I₁.' },
          { math: '\\\\frac{\\\\mu}{v_1} - \\\\frac{1}{u} = \\\\frac{\\\\mu - 1}{R_1} \\\\quad \\\\text{--- (1)}' },
          { text: 'Refraction at the second spherical surface (radius R₂): The image I₁ acts as a virtual object, forming the final image I at v.' },
          { text: 'For the second surface, light travels from medium μ to air (1). Distance is -v₁.' },
          { math: '\\\\frac{1}{v} - \\\\frac{\\\\mu}{v_1} = \\\\frac{1 - \\\\mu}{R_2} = \\\\frac{-(\\\\mu - 1)}{R_2} \\\\quad \\\\text{--- (2)}' },
          { text: 'Adding equation (1) and equation (2), the term μ/v₁ cancels out:' },
          { math: '\\\\frac{1}{v} - \\\\frac{1}{u} = (\\\\mu - 1) \\\\left( \\\\frac{1}{R_1} - \\\\frac{1}{R_2} \\\\right)' },
          { text: 'By definition of the principal focus, when the object is at infinity (u = -∞), the image forms at the focal point (v = f).' },
          { math: '\\\\frac{1}{f} - 0 = (\\\\mu - 1) \\\\left( \\\\frac{1}{R_1} - \\\\frac{1}{R_2} \\\\right)' }
        ],
        finalFormula: '1/f = (μ - 1)(1/R₁ - 1/R₂)',
        latexFinalFormula: '\\\\frac{1}{f} = (\\\\mu - 1)\\\\left(\\\\frac{1}{R_1} - \\\\frac{1}{R_2}\\\\right)',
        iscRequirement: 'Required'
      },
      {
        title: 'Mirror Formula',
        formula: '1/f = 1/v + 1/u',
        formulaId: 'mirror_formula',
        steps: [
          { text: 'Consider a concave mirror of focal length f and radius of curvature R (R = 2f). An object AB is placed beyond C.' },
          { text: 'A ray parallel to the principal axis reflects through the focus F. A ray through the center of curvature C reflects back on itself.' },
          { text: 'The intersection forms real, inverted image A\\'B\\'. From similar triangles ΔA\\'B\\'C and ΔABC:' },
          { math: '\\\\frac{A\\\'B\\\'}{AB} = \\\\frac{B\\\'C}{CB}' },
          { text: 'From similar triangles ΔA\\'B\\'F and ΔMPF (assuming M is close to pole P so MP ≈ AB):' },
          { math: '\\\\frac{A\\\'B\\\'}{AB} = \\\\frac{B\\\'F}{FP}' },
          { text: 'Equating the two ratios:' },
          { math: '\\\\frac{B\\\'C}{CB} = \\\\frac{B\\\'F}{FP}' },
          { text: 'Applying Cartesian sign convention: B\\'C = -v - (-R), CB = -R - (-u), B\\'F = -v - (-f), FP = -f. We know R = 2f.' },
          { math: '\\\\frac{-v + 2f}{-2f + u} = \\\\frac{-v + f}{-f}' },
          { text: 'Cross multiplying and simplifying: vf - 2f² = 2f² - uf - 2vf + uv => uv = uf + vf.' },
          { text: 'Dividing the entire equation by uvf gives the mirror formula:' },
          { math: '\\\\frac{1}{f} = \\\\frac{1}{v} + \\\\frac{1}{u}' }
        ],
        finalFormula: '1/f = 1/v + 1/u',
        latexFinalFormula: '\\\\frac{1}{f} = \\\\frac{1}{v} + \\\\frac{1}{u}',
        iscRequirement: 'Required'
      },
      {
        title: 'Fringe Width in Young\\'s Double Slit Experiment (YDSE)',
        formula: 'β = λD / d',
        formulaId: 'ydse_fringe',
        steps: [
          { text: 'Consider two coherent slits S₁ and S₂ separated by distance d. A screen is placed at distance D (where D >> d).' },
          { text: 'Let P be a point on the screen at distance y from the central maximum O.' },
          { text: 'The path difference Δx between waves from S₁ and S₂ reaching P is S₂P - S₁P.' },
          { text: 'Drop a perpendicular S₁A to S₂P. For D >> d, Δx ≈ S₂A = d sinθ.' },
          { text: 'For small angles, sinθ ≈ tanθ = y / D. Therefore, path difference Δx:' },
          { math: '\\\\Delta x = d \\\\left(\\\\frac{y}{D}\\\\right)' },
          { text: 'For bright fringes (constructive interference), Δx = nλ (where n = 0, 1, 2...).' },
          { math: '\\\\frac{y d}{D} = n\\\\lambda \\\\implies y_n = \\\\frac{n\\\\lambda D}{d}' },
          { text: 'Fringe width β is the distance between two consecutive bright (or dark) fringes: β = y_{n+1} - y_n.' },
          { math: '\\\\beta = \\\\frac{(n+1)\\\\lambda D}{d} - \\\\frac{n\\\\lambda D}{d} = \\\\frac{\\\\lambda D}{d}' }
        ],
        finalFormula: 'β = λD / d',
        latexFinalFormula: '\\\\beta = \\\\frac{\\\\lambda D}{d}',
        iscRequirement: 'Required'
      }
    ]`,
  'dual_nature': `[
      {
        title: 'Einstein\\'s Photoelectric Equation',
        formula: 'K_max = hν - Φ',
        formulaId: 'photoelectric',
        steps: [
          { text: 'According to Planck\\'s quantum theory, light consists of discrete packets of energy called photons. Energy of a photon is E = hν.' },
          { text: 'When a photon hits a metal surface, its energy is used in two ways:' },
          { text: '1. To free the electron from the metal surface (Work function Φ).' },
          { text: '2. To provide kinetic energy to the emitted electron.' },
          { text: 'By the law of conservation of energy:' },
          { math: 'E = \\\\Phi + K_{max}' },
          { text: 'Substituting E = hν:' },
          { math: 'h\\\\nu = \\\\Phi + K_{max}' },
          { text: 'Rearranging gives Einstein\\'s photoelectric equation for maximum kinetic energy:' }
        ],
        finalFormula: 'K_max = hν - Φ',
        latexFinalFormula: 'K_{max} = h\\\\nu - \\\\Phi',
        iscRequirement: 'Required'
      }
    ]`,
  'atoms_nuclei': `[
      {
        title: 'Radius of nth Bohr Orbit',
        formula: 'r_n = (n²h²ε₀) / (πme²)',
        formulaId: 'bohr_energy',
        steps: [
          { text: 'Consider an electron of mass m and charge e revolving around a hydrogen nucleus (charge +e) in orbit of radius r.' },
          { text: 'The electrostatic Coulomb force provides the necessary centripetal force.' },
          { math: '\\\\frac{1}{4\\\\pi\\\\varepsilon_0} \\\\frac{e^2}{r^2} = \\\\frac{mv^2}{r} \\\\implies mv^2 = \\\\frac{e^2}{4\\\\pi\\\\varepsilon_0 r} \\\\quad \\\\text{--- (1)}' },
          { text: 'According to Bohr\\'s quantization postulate, angular momentum L = mvr = nh / 2π.' },
          { math: 'v = \\\\frac{nh}{2\\\\pi m r} \\\\quad \\\\text{--- (2)}' },
          { text: 'Substitute equation (2) into equation (1):' },
          { math: 'm \\\\left( \\\\frac{nh}{2\\\\pi m r} \\\\right)^2 = \\\\frac{e^2}{4\\\\pi\\\\varepsilon_0 r}' },
          { math: '\\\\frac{n^2 h^2}{4\\\\pi^2 m r^2} = \\\\frac{e^2}{4\\\\pi\\\\varepsilon_0 r}' },
          { text: 'Simplifying and solving for r gives the radius of the nth orbit (r_n):' }
        ],
        finalFormula: 'r_n = (n²h²ε₀) / (πme²)',
        latexFinalFormula: 'r_n = \\\\frac{n^2 h^2 \\\\varepsilon_0}{\\\\pi m e^2}',
        iscRequirement: 'Required'
      },
      {
        title: 'Radioactive Decay Law',
        formula: 'N = N₀e^(-λt)',
        formulaId: 'radioactive_decay',
        steps: [
          { text: 'The rate of disintegration of a radioactive substance is directly proportional to the number of undecayed nuclei present at that instant.' },
          { math: '\\\\frac{dN}{dt} \\\\propto N \\\\implies \\\\frac{dN}{dt} = -\\\\lambda N' },
          { text: 'where λ is the decay constant, and the negative sign indicates N is decreasing.' },
          { text: 'Rearranging the differential equation:' },
          { math: '\\\\frac{dN}{N} = -\\\\lambda dt' },
          { text: 'Integrate both sides. Let N₀ be the initial number of nuclei at t=0, and N at time t.' },
          { math: '\\\\int_{N_0}^{N} \\\\frac{dN}{N} = -\\\\lambda \\\\int_{0}^{t} dt' },
          { math: '[\\\\ln N]_{N_0}^N = -\\\\lambda [t]_0^t' },
          { math: '\\\\ln N - \\\\ln N_0 = -\\\\lambda t \\\\implies \\\\ln \\\\left(\\\\frac{N}{N_0}\\\\right) = -\\\\lambda t' },
          { text: 'Taking the exponential of both sides yields the radioactive decay law:' }
        ],
        finalFormula: 'N = N₀e^(-λt)',
        latexFinalFormula: 'N = N_0 e^{-\\\\lambda t}',
        iscRequirement: 'Required'
      }
    ]`,
  'electronic_devices': `[
      {
        title: 'Derivations not required for ISC',
        formula: 'Qualitative treatment only',
        steps: [
          { text: 'The ISC syllabus specifies qualitative treatment for energy bands, semiconductor operation, p-n junction diode characteristics, and logic gates.' },
          { text: 'No mathematical derivations are required for this unit.' }
        ],
        finalFormula: 'N/A',
        iscRequirement: 'Qualitative only'
      }
    ]`
};

let output = content;

// Replace each chapter's derivations array
for (const [chapterId, derivsStr] of Object.entries(updatedDerivations)) {
  const chapterRegex = new RegExp(`(id:\\s*'${chapterId}',[\\s\\S]*?derivations:\\s*)\\[[\\s\\S]*?\\](,?\\s*numericals:)`);
  output = output.replace(chapterRegex, `$1${derivsStr}$2`);
}

fs.writeFileSync('src/data/physicsData.ts', output);
