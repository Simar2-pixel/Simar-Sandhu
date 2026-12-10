import React, { useState, useEffect, useRef } from 'react';
import katex from 'katex';
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight,
  Calculator, 
  BookOpen, 
  Calendar, 
  CheckCircle2,
  Info,
  Sliders
} from 'lucide-react';
import { Formula, ActiveTab } from '../types';
import { formulas } from '../data/physicsData';
import { fixSimulationCanvasScale } from '../utils/canvasUtils';

interface FormulaOfTheDayProps {
  onSelectFormula: (formula: Formula) => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedChapterId: (id: string | null) => void;
}

export interface ISCCurriculumFormula {
  id: string;
  title: string;
  formula: string;
  unit: string;
  chapterId: string;
  formulaId?: string;
  description: string;
  boardImportance: string;
  keyConcepts: string[];
  visualType: 
    | 'dipole' 
    | 'capacitor' 
    | 'drift' 
    | 'wheatstone' 
    | 'biotsavart' 
    | 'motional_emf' 
    | 'lcr' 
    | 'emwave' 
    | 'spherical_refraction' 
    | 'lens_maker' 
    | 'photoelectric' 
    | 'half_life';
}

export const iscCurriculumFormulas: ISCCurriculumFormula[] = [
  {
    id: 'dipole_axial',
    title: "Axial Field of an Electrostatic Dipole",
    formula: "E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\cdot \\frac{2p}{r^3}",
    unit: 'UNIT 01 // ELECTROSTATICS',
    chapterId: 'ch1_electric_charges',
    formulaId: 'ch1_dipole_field_axial',
    description: "Net electric field intensity along the dipole axis in the far-field limit (r >> a), scaling inversely with the cube of distance.",
    boardImportance: "Mandatory 3-Mark Derivation • Key ISC numericals testing ratio of axial to equatorial field (E_axial = 2 E_eq).",
    keyConcepts: [
      "Dipole moment vector: p = q × 2a (directed from -q to +q)",
      "Far-field inverse-cube law: E ∝ 1/r³",
      "Vector alignment: E_axial is parallel to dipole moment p"
    ],
    visualType: 'dipole'
  },
  {
    id: 'capacitor_matrix',
    title: "Parallel Plate Capacitor Capacitance Matrix",
    formula: "C = \\frac{\\varepsilon_0 A}{d}",
    unit: 'UNIT 01 // ELECTROSTATICS',
    chapterId: 'ch2_electrostatic_potential',
    formulaId: 'ch2_parallel_plate',
    description: "Capacitance of uniform parallel conducting plates separated by vacuum or dielectric medium with permittivity ε.",
    boardImportance: "Core Board Question • Frequent variations with dielectric slab insertion of thickness t (C = ε₀A / (d - t + t/K)).",
    keyConcepts: [
      "Uniform electric field between plates: E = σ / ε₀ = V / d",
      "Charge density: σ = Q / A",
      "Dielectric multiplier: C' = K · C"
    ],
    visualType: 'capacitor'
  },
  {
    id: 'drift_velocity',
    title: "Microscopic Current Density & Drift Velocity",
    formula: "I = n A e v_d",
    unit: 'UNIT 02 // CURRENT ELECTRICITY',
    chapterId: 'ch3_current_electricity',
    formulaId: 'ch3_drift_velocity',
    description: "Microscopic relation linking macroscopic electric current to charge carrier density, cross-sectional area, electron charge, and drift velocity.",
    boardImportance: "Standard 3-Mark Derivation • Often combined with Ohm's law deduction from first principles (j = σE).",
    keyConcepts: [
      "Drift velocity expression: v_d = (e E τ) / m",
      "Current density: j = I / A = n e v_d",
      "Mobility definition: μ = v_d / E = (e τ) / m"
    ],
    visualType: 'drift'
  },
  {
    id: 'wheatstone_bridge',
    title: "Balanced Condition for a Wheatstone Network",
    formula: "\\frac{P}{Q} = \\frac{R}{S}",
    unit: 'UNIT 02 // CURRENT ELECTRICITY',
    chapterId: 'ch3_current_electricity',
    formulaId: 'ch3_wheatstone_bridge',
    description: "Null deflection criterion in the galvanometer branch when potential difference between bridge nodes is zero.",
    boardImportance: "Direct Application in Meter Bridge Experiments • Tested extensively in ISC practical and theory examinations.",
    keyConcepts: [
      "Galvanometer condition: I_g = 0 when V_B = V_D",
      "Kirchhoff's Loop Rule derivation across loops ABDA and BCDB",
      "Meter bridge equivalence: R / S = l₁ / (100 - l₁)"
    ],
    visualType: 'wheatstone'
  },
  {
    id: 'biot_savart_ring',
    title: "Biot-Savart Magnetic Field along a Ring Axis",
    formula: "B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{\\frac{3}{2}}}",
    unit: 'UNIT 03 // MOVING CHARGES & MAGNETISM',
    chapterId: 'ch4_moving_charges_magnetism',
    formulaId: 'ch4_biot_savart_loop',
    description: "Resultant magnetic field intensity created by a steady circular current loop along its central perpendicular axis.",
    boardImportance: "5-Mark Board Derivation • Critical special case: At ring center (x = 0), B_center = (μ₀ I) / (2 R).",
    keyConcepts: [
      "Symmetry cancellation of perpendicular dB components",
      "Center limit (x = 0): B = (μ₀ I) / (2R)",
      "Far limit (x >> R): B ≈ (μ₀ m) / (2π x³), behaving as magnetic dipole"
    ],
    visualType: 'biotsavart'
  },
  {
    id: 'motional_emf',
    title: "Induced Motional Electromotive Force Conductor",
    formula: "e = B v l",
    unit: 'UNIT 04 // ELECTROMAGNETIC INDUCTION',
    chapterId: 'ch6_emi',
    formulaId: 'ch6_motional_emf',
    description: "Electromotive force generated across the terminals of a straight conductor translating through a transverse uniform magnetic field.",
    boardImportance: "High Frequency • Tested alongside Fleming's Right-Hand Rule, mechanical power input (P = B²l²v²/R), and Lenz's law.",
    keyConcepts: [
      "Lorentz force origin: F_m = q(v × B)",
      "Rate of flux cutting: e = -dΦ/dt = -B(dA/dt) = B v l",
      "Opposing magnetic force on rod: F = (B² l² v) / R"
    ],
    visualType: 'motional_emf'
  },
  {
    id: 'lcr_resonance',
    title: "Resonant Frequency for a Series LCR Network",
    formula: "\\omega_0 = \\frac{1}{\\sqrt{L C}}",
    unit: 'UNIT 04 // ALTERNATING CURRENTS',
    chapterId: 'ch7_alternating_currents',
    formulaId: 'ch7_lcr_resonance',
    description: "Natural angular frequency where inductive and capacitive reactances cancel out (X_L = X_C), rendering circuit purely resistive.",
    boardImportance: "Essential Board Subject • Frequent graphical questions on Q-Factor sharpness and bandwidth (Δω = R/L).",
    keyConcepts: [
      "Resonant cyclic frequency: f₀ = 1 / (2π √(LC))",
      "Minimum impedance at resonance: Z_min = R (cos φ = 1)",
      "Quality Factor: Q = (ω₀ L) / R = 1 / (R √(C/L))"
    ],
    visualType: 'lcr'
  },
  {
    id: 'speed_of_light',
    title: "Wave Propagation Free Space Light Speed Constant",
    formula: "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}",
    unit: 'UNIT 05 // ELECTROMAGNETIC WAVES',
    chapterId: 'ch8_em_waves',
    formulaId: 'ch8_speed_light',
    description: "Maxwell's electromagnetic constant relating the speed of electrodynamic propagation to vacuum permeability and permittivity constants.",
    boardImportance: "Direct 1-2 Mark conceptual question and ratio derivation (c = E₀ / B₀).",
    keyConcepts: [
      "Speed of light numerical constant: c ≈ 2.9979 × 10⁸ m/s",
      "Ratio of field amplitudes in EM wave: E₀ / B₀ = c",
      "Poynting vector energy density flux: S = (E × B) / μ₀"
    ],
    visualType: 'emwave'
  },
  {
    id: 'spherical_refraction',
    title: "Refraction at Spherical Glass Interfacial Boundaries",
    formula: "\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}",
    unit: 'UNIT 06 // RAY OPTICS',
    chapterId: 'ch9_ray_optics',
    formulaId: 'ch9_spherical_refraction',
    description: "Fundamental paraxial refraction relation for a single curved spherical interface separating two media of refractive indices μ₁ and μ₂.",
    boardImportance: "Core 5-Mark Derivation in ISC Physics • Prerequisite proof for deriving the Lens Maker's Formula.",
    keyConcepts: [
      "Cartesian sign convention strictly applied (u < 0 for real object)",
      "Paraxial ray approximation: sin i ≈ i, tan α ≈ α",
      "Snell's law at boundary: μ₁ sin i = μ₂ sin r"
    ],
    visualType: 'spherical_refraction'
  },
  {
    id: 'lens_maker',
    title: "Thin Lens Maker's Curvature Equation Matrix",
    formula: "\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)",
    unit: 'UNIT 06 // RAY OPTICS',
    chapterId: 'ch9_ray_optics',
    formulaId: 'ch9_lens_makers',
    description: "Focal length determination for a thin lens based on material refractive index and radii of curvature of its two optical surfaces.",
    boardImportance: "Highest Weightage (5 Marks) • Critical ISC numerical problems involving immersion in liquid media (f_liquid / f_air).",
    keyConcepts: [
      "Equiconvex lens (R₁ = +R, R₂ = -R): 1/f = 2(μ - 1) / R",
      "Immersion in liquid of index μ_L: μ_rel = μ_glass / μ_liquid",
      "Plano-convex lens (R₁ = R, R₂ = ∞): 1/f = (μ - 1) / R"
    ],
    visualType: 'lens_maker'
  },
  {
    id: 'photoelectric_einstein',
    title: "Einstein Photoelectric Maximum Kinetic Statement",
    formula: "K_{\\text{max}} = h\\nu - \\phi_0",
    unit: 'UNIT 07 // DUAL NATURE OF RADIATION & MATTER',
    chapterId: 'ch11_dual_nature',
    formulaId: 'ch11_photoelectric_einstein',
    description: "Quantum energy balance for photoelectron emission where incident photon quantum (hν) exceeds surface work function (Φ₀).",
    boardImportance: "Standard Board Subject • High frequency graphs of stopping potential V₀ versus frequency ν (Slope = h/e).",
    keyConcepts: [
      "Stopping potential relation: e V₀ = K_max = hν - hν₀",
      "Threshold wavelength: λ₀ = h c / Φ₀",
      "Photon intensity determines rate of emission, not kinetic energy"
    ],
    visualType: 'photoelectric'
  },
  {
    id: 'radioactive_half_life',
    title: "Exponential Radioactive Element Half-Life Coefficient",
    formula: "T_{\\frac{1}{2}} = \\frac{0.693}{\\lambda}",
    unit: 'UNIT 08 // ATOMS & NUCLEI',
    chapterId: 'ch13_nuclei',
    formulaId: 'ch13_radioactive_decay',
    description: "Time required for half of the radioactive parent nuclei in a sample to disintegrate, inversely proportional to decay constant λ.",
    boardImportance: "Standard Numerical Problem • Tested with activity law R = λN and fraction remaining N/N₀ = (1/2)^(t / T_half).",
    keyConcepts: [
      "Exponential disintegration law: N(t) = N₀ e^(-λt)",
      "Mean life relation: τ = 1 / λ = T_half / ln(2) ≈ 1.44 T_half",
      "Activity equation: A = -dN/dt = λ N"
    ],
    visualType: 'half_life'
  }
];

export default function FormulaOfTheDay({
  onSelectFormula,
  setActiveTab,
  setSelectedChapterId
}: FormulaOfTheDayProps) {
  // Automated Date Calculation & Day-of-Year Index Mapping
  const today = new Date();
  const dateOptions: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' };
  const formattedDate = today.toLocaleDateString('en-US', dateOptions).toUpperCase();

  const getDayOfYearIndex = () => {
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diffInMs = today.getTime() - startOfYear.getTime();
    const dayOfYear = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    return dayOfYear % iscCurriculumFormulas.length;
  };

  const [currentFormulaIndex, setCurrentFormulaIndex] = useState<number>(getDayOfYearIndex);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Dynamic simulation parameters
  const [paramA, setParamA] = useState<number>(50);
  const [paramB, setParamB] = useState<number>(50);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const mathDisplayRef = useRef<HTMLDivElement | null>(null);

  const activeData = iscCurriculumFormulas[currentFormulaIndex];

  // Render KaTeX in dynamic container
  useEffect(() => {
    if (mathDisplayRef.current) {
      try {
        katex.render(activeData.formula, mathDisplayRef.current, {
          displayMode: true,
          throwOnError: false
        });
      } catch (e) {
        if (mathDisplayRef.current) {
          mathDisplayRef.current.innerText = activeData.formula;
        }
      }
    }
  }, [currentFormulaIndex, activeData]);

  // Arrow Controls
  const handlePrev = () => {
    setCurrentFormulaIndex((prev) => (prev - 1 + iscCurriculumFormulas.length) % iscCurriculumFormulas.length);
  };

  const handleNext = () => {
    setCurrentFormulaIndex((prev) => (prev + 1) % iscCurriculumFormulas.length);
  };

  // Canvas Vector Simulation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    let dimensions = fixSimulationCanvasScale(canvas);

    const handleResize = () => {
      if (canvas) {
        dimensions = fixSimulationCanvasScale(canvas);
      }
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      if (isPlaying) {
        time += 0.03;
      }

      const w = dimensions.width || 640;
      const h = dimensions.height || 400;
      ctx.clearRect(0, 0, w, h);

      // Deep cosmic dark background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#060a12');
      bgGrad.addColorStop(1, '#0b111e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // High-precision alignment grid
      ctx.strokeStyle = 'rgba(78, 213, 226, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 28;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Specialized Visualizers for current formula
      const cx = w * 0.5;
      const cy = h * 0.5;

      switch (activeData.visualType) {
        case 'dipole': {
          // Electric Dipole Axial Field Lines
          const dSeparation = 45;
          const leftX = cx - dSeparation;
          const rightX = cx + dSeparation;

          // Charges
          drawCharge(ctx, leftX, cy, -1, '-q');
          drawCharge(ctx, rightX, cy, 1, '+q');

          // Axial Field Vector at point P
          const probeX = rightX + 80 + (paramA * 0.6);
          ctx.strokeStyle = '#4ed5e2';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(leftX, cy);
          ctx.lineTo(probeX + 40, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          // Probe point
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(probeX, cy, 4, 0, Math.PI * 2);
          ctx.fill();

          // Field Arrow E_axial
          const arrowLen = Math.max(20, 75 - (paramA * 0.4));
          drawVectorArrow(ctx, probeX, cy, probeX + arrowLen, cy, '#4ed5e2', 2.5);

          ctx.font = '10px monospace';
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText(`E_axial (1/r³) • r = ${(probeX - cx).toFixed(0)} px`, probeX - 25, cy - 14);
          break;
        }

        case 'capacitor': {
          // Parallel Plate Capacitor
          const pWidth = 14;
          const pHeight = 140;
          const gap = 60 + (paramA * 0.8);

          const leftPlateX = cx - gap / 2;
          const rightPlateX = cx + gap / 2;

          // Positive Plate
          ctx.fillStyle = 'rgba(78, 213, 226, 0.4)';
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2;
          ctx.fillRect(leftPlateX - pWidth / 2, cy - pHeight / 2, pWidth, pHeight);
          ctx.strokeRect(leftPlateX - pWidth / 2, cy - pHeight / 2, pWidth, pHeight);

          // Negative Plate
          ctx.fillStyle = 'rgba(244, 63, 94, 0.4)';
          ctx.strokeStyle = '#f43f5e';
          ctx.fillRect(rightPlateX - pWidth / 2, cy - pHeight / 2, pWidth, pHeight);
          ctx.strokeRect(rightPlateX - pWidth / 2, cy - pHeight / 2, pWidth, pHeight);

          // Electric field lines
          const numLines = 8;
          ctx.strokeStyle = 'rgba(78, 213, 226, 0.6)';
          ctx.lineWidth = 1.5;
          for (let i = 0; i < numLines; i++) {
            const lineY = cy - pHeight / 2 + 15 + i * ((pHeight - 30) / (numLines - 1));
            const flowOffset = (time * 20) % (gap - pWidth);
            drawVectorArrow(ctx, leftPlateX + pWidth / 2, lineY, rightPlateX - pWidth / 2, lineY, 'rgba(78, 213, 226, 0.5)', 1.5);

            // Flowing photon/charge dot
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(leftPlateX + pWidth / 2 + flowOffset, lineY, 2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.font = '10px monospace';
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText(`+Q (σ)`, leftPlateX - 25, cy - pHeight / 2 - 8);
          ctx.fillStyle = '#f43f5e';
          ctx.fillText(`-Q (-σ)`, rightPlateX - 10, cy - pHeight / 2 - 8);
          break;
        }

        case 'drift': {
          // Conductor Cylinder with drifting electrons
          const condW = w * 0.7;
          const condH = 90;
          const startX = cx - condW / 2;
          const startY = cy - condH / 2;

          // Conductor boundary
          ctx.strokeStyle = 'rgba(78, 213, 226, 0.3)';
          ctx.lineWidth = 2;
          ctx.fillStyle = 'rgba(10, 15, 26, 0.6)';
          ctx.strokeRect(startX, startY, condW, condH);
          ctx.fillRect(startX, startY, condW, condH);

          // Electric field vector arrow across conductor
          drawVectorArrow(ctx, startX + 20, startY - 14, startX + condW - 20, startY - 14, '#38bdf8', 2);
          ctx.font = '10px monospace';
          ctx.fillStyle = '#38bdf8';
          ctx.fillText('APPLIED ELECTRIC FIELD (E →)', cx - 80, startY - 20);

          // Drifting electrons (moving leftwards against E)
          const numElectrons = 16;
          for (let i = 0; i < numElectrons; i++) {
            const seed = (i * 37) % 100;
            const ey = startY + 12 + (seed / 100) * (condH - 24);
            const speed = 1.2 + (paramA * 0.03);
            const ex = (startX + condW - ((time * speed * 30 + i * 40) % condW));

            // Electron particle
            ctx.fillStyle = '#4ed5e2';
            ctx.shadowColor = '#4ed5e2';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(ex, ey, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // Velocity vector v_d
            drawVectorArrow(ctx, ex, ey, ex - 14, ey, '#ffffff', 1.5);
          }
          break;
        }

        case 'wheatstone': {
          // Bridge Diamond
          const topNode = { x: cx, y: cy - 70 };
          const bottomNode = { x: cx, y: cy + 70 };
          const leftNode = { x: cx - 100, y: cy };
          const rightNode = { x: cx + 100, y: cy };

          // Resistor lines
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(leftNode.x, leftNode.y);
          ctx.lineTo(topNode.x, topNode.y);
          ctx.lineTo(rightNode.x, rightNode.y);
          ctx.lineTo(bottomNode.x, bottomNode.y);
          ctx.lineTo(leftNode.x, leftNode.y);
          ctx.stroke();

          // Galvanometer Bridge
          ctx.strokeStyle = '#38bdf8';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(topNode.x, topNode.y);
          ctx.lineTo(bottomNode.x, bottomNode.y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Galvanometer Dial Circle
          ctx.fillStyle = '#0b111e';
          ctx.strokeStyle = '#4ed5e2';
          ctx.beginPath();
          ctx.arc(cx, cy, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Galvanometer Null Pointer (Ig = 0)
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx, cy - 12);
          ctx.stroke();

          ctx.font = '10px monospace';
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('P', cx - 60, cy - 45);
          ctx.fillText('Q', cx + 50, cy - 45);
          ctx.fillText('R', cx - 60, cy + 50);
          ctx.fillText('S', cx + 50, cy + 50);
          ctx.fillStyle = '#22c55e';
          ctx.fillText('I_g = 0 (BALANCED NULL DEFLECTION)', cx - 95, cy + 95);
          break;
        }

        case 'biotsavart': {
          // Circular Loop seen in perspective
          const rx = 35;
          const ry = 80;
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(cx - 70, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Axial line
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(cx - 120, cy);
          ctx.lineTo(cx + 140, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          // Point P along axis
          const px = cx + 50;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(px, cy, 4, 0, Math.PI * 2);
          ctx.fill();

          // Magnetic field vector B
          drawVectorArrow(ctx, px, cy, px + 55, cy, '#4ed5e2', 3);

          ctx.font = '10px monospace';
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('MAGNETIC FIELD B_axis', px + 10, cy - 12);
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('Radius R', cx - 120, cy - 40);
          break;
        }

        case 'motional_emf': {
          // Parallel Rails
          const railLen = 240;
          const railSep = 90;
          const rx1 = cx - railLen / 2;
          const rx2 = cx + railLen / 2;
          const ry1 = cy - railSep / 2;
          const ry2 = cy + railSep / 2;

          // Rails
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(rx1, ry1);
          ctx.lineTo(rx2, ry1);
          ctx.moveTo(rx1, ry2);
          ctx.lineTo(rx2, ry2);
          ctx.stroke();

          // Magnetic field crosses ⊗
          ctx.fillStyle = 'rgba(78, 213, 226, 0.15)';
          ctx.font = '12px monospace';
          for (let x = rx1 + 20; x < rx2; x += 35) {
            for (let y = ry1 + 20; y < ry2; y += 30) {
              ctx.fillText('⊗', x, y);
            }
          }

          // Sliding Rod
          const rodProgress = (time * 0.8) % 1;
          const rodX = rx1 + 20 + rodProgress * (railLen - 40);

          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(rodX, ry1 - 10);
          ctx.lineTo(rodX, ry2 + 10);
          ctx.stroke();

          // Velocity Vector
          drawVectorArrow(ctx, rodX, cy, rodX + 35, cy, '#22c55e', 2.5);

          ctx.font = '10px monospace';
          ctx.fillStyle = '#22c55e';
          ctx.fillText('v →', rodX + 40, cy + 4);
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('Induced EMF: e = B v l', rx1, ry2 + 25);
          break;
        }

        case 'lcr': {
          // Resonant Waveforms
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let x = 30; x < w - 30; x += 2) {
            const phase = ((x - 30) / (w - 60)) * 4 * Math.PI;
            const y = cy + Math.sin(phase - time * 2) * 35;
            if (x === 30) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();

          // Resonant Peak Current Waveform
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2.5;
          ctx.shadowColor = '#4ed5e2';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          for (let x = 30; x < w - 30; x += 2) {
            const phase = ((x - 30) / (w - 60)) * 4 * Math.PI;
            const y = cy + Math.sin(phase - time * 2) * 50;
            if (x === 30) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.font = '10px monospace';
          ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.fillText('— VOLTAGE V(t)', 30, 25);
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('— RESONANT CURRENT I(t) [PEAK AMPLITUDE (Z=R)]', 160, 25);
          break;
        }

        case 'emwave': {
          // E & B Orthogonal Transverse Waves
          const waveLen = w - 60;
          const k = (2 * Math.PI) / 140;

          // E-Field (Vertical Cyan)
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 30; x < w - 30; x += 4) {
            const phase = (x - 30) * k - time * 3;
            const ey = cy - Math.sin(phase) * 45;
            if (x === 30) ctx.moveTo(x, ey);
            else ctx.lineTo(x, ey);
          }
          ctx.stroke();

          // B-Field (Horizontal / Angled Slate-Red)
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 30; x < w - 30; x += 4) {
            const phase = (x - 30) * k - time * 3;
            const bVal = Math.sin(phase) * 35;
            const bx = x + bVal * 0.4;
            const by = cy + bVal * 0.3;
            if (x === 30) ctx.moveTo(bx, by);
            else ctx.lineTo(bx, by);
          }
          ctx.stroke();

          ctx.font = '10px monospace';
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('— ELECTRIC FIELD (E_y)', 30, 25);
          ctx.fillStyle = '#f43f5e';
          ctx.fillText('— MAGNETIC FIELD (B_z)', 180, 25);
          ctx.fillStyle = '#ffffff';
          ctx.fillText('PROPAGATION SPEED c = 1/√(μ₀ε₀)', 330, 25);
          break;
        }

        case 'spherical_refraction': {
          // Curved Glass Interface
          const ifX = cx;
          ctx.fillStyle = 'rgba(78, 213, 226, 0.08)';
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ifX - 60, cy, 120, -Math.PI / 3, Math.PI / 3);
          ctx.stroke();

          // Optical Axis
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(30, cy);
          ctx.lineTo(w - 30, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          // Ray Path from Object O to Image I
          const objX = 60;
          const imgX = w - 80;
          const hitY = cy - 45;

          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(objX, cy);
          ctx.lineTo(ifX + 25, hitY);
          ctx.lineTo(imgX, cy);
          ctx.stroke();

          ctx.font = '10px monospace';
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('Medium 1 (μ₁)', 60, cy + 40);
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('Medium 2 (μ₂)', cx + 40, cy + 40);
          ctx.fillStyle = '#facc15';
          ctx.fillText('Refracted Ray', cx - 20, hitY - 10);
          break;
        }

        case 'lens_maker': {
          // Double Convex Lens
          ctx.fillStyle = 'rgba(78, 213, 226, 0.12)';
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 22, 80, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Principal Axis
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(30, cy);
          ctx.lineTo(w - 30, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          // Parallel Rays converging at Focal Point F
          const focalX = cx + 110;
          const rayOffsets = [-50, -25, 25, 50];

          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.5;
          rayOffsets.forEach(ro => {
            ctx.beginPath();
            ctx.moveTo(30, cy + ro);
            ctx.lineTo(cx, cy + ro);
            ctx.lineTo(focalX, cy);
            ctx.lineTo(w - 30, cy - ro * 0.7);
            ctx.stroke();
          });

          // Focus Point dot
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(focalX, cy, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '10px monospace';
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('PRINCIPAL FOCUS (F)', focalX - 35, cy - 12);
          break;
        }

        case 'photoelectric': {
          // Metal Cathode Plate
          const plateX = cx - 60;
          ctx.fillStyle = 'rgba(100, 116, 139, 0.6)';
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2;
          ctx.fillRect(plateX - 8, cy - 70, 16, 140);
          ctx.strokeRect(plateX - 8, cy - 70, 16, 140);

          // Anode Collector Plate
          const anodeX = cx + 80;
          ctx.fillStyle = 'rgba(71, 85, 105, 0.4)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.fillRect(anodeX, cy - 70, 12, 140);
          ctx.strokeRect(anodeX, cy - 70, 12, 140);

          // Incoming Photon Packets (hν)
          const photonProgress = (time * 1.5) % 1;
          const photonX = 40 + photonProgress * (plateX - 48);
          const photonY = cy - 20;

          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let dx = -18; dx <= 18; dx += 2) {
            const env = Math.cos((dx / 18) * (Math.PI / 2));
            const py = photonY + Math.sin((photonX + dx) * 0.8) * 6 * env;
            if (dx === -18) ctx.moveTo(photonX + dx, py);
            else ctx.lineTo(photonX + dx, py);
          }
          ctx.stroke();

          // Emitted Photoelectrons (K_max)
          const elecProgress = ((time * 1.8) + 0.3) % 1;
          const eX = plateX + 8 + elecProgress * (anodeX - plateX - 8);
          ctx.fillStyle = '#4ed5e2';
          ctx.shadowColor = '#4ed5e2';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(eX, cy - 20, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          ctx.font = '10px monospace';
          ctx.fillStyle = '#c084fc';
          ctx.fillText('PHOTON hν →', 40, cy - 35);
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('PHOTOELECTRON (K_max = hν - Φ₀)', plateX + 15, cy - 35);
          break;
        }

        case 'half_life': {
          // Exponential Decay Curve N(t) = N0 e^(-λt)
          const graphX = 60;
          const graphY = cy + 60;
          const graphW = w - 120;
          const graphH = 120;

          // Axes
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(graphX, graphY - graphH);
          ctx.lineTo(graphX, graphY);
          ctx.lineTo(graphX + graphW, graphY);
          ctx.stroke();

          // Decay Curve
          ctx.strokeStyle = '#4ed5e2';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = 0; x <= graphW; x += 3) {
            const tNorm = (x / graphW) * 3; // 3 half-lives
            const nNorm = Math.exp(-0.693 * tNorm);
            const py = graphY - nNorm * (graphH - 10);
            if (x === 0) ctx.moveTo(graphX + x, py);
            else ctx.lineTo(graphX + x, py);
          }
          ctx.stroke();

          // Half-Life Markers (T_1/2, N0/2)
          const h1X = graphX + (graphW / 3);
          const h1Y = graphY - 0.5 * (graphH - 10);
          ctx.strokeStyle = '#f43f5e';
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(h1X, graphY);
          ctx.lineTo(h1X, h1Y);
          ctx.lineTo(graphX, h1Y);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.font = '10px monospace';
          ctx.fillStyle = '#f43f5e';
          ctx.fillText('N₀/2', graphX - 35, h1Y + 3);
          ctx.fillText('T_{1/2}', h1X - 10, graphY + 15);
          ctx.fillStyle = '#4ed5e2';
          ctx.fillText('N(t) = N₀ e^{-λt}', graphX + graphW - 90, graphY - graphH + 20);
          break;
        }

        default:
          break;
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    const drawCharge = (c: CanvasRenderingContext2D, x: number, y: number, sign: number, label: string) => {
      c.fillStyle = sign > 0 ? '#4ed5e2' : '#f43f5e';
      c.shadowColor = sign > 0 ? '#4ed5e2' : '#f43f5e';
      c.shadowBlur = 10;
      c.beginPath();
      c.arc(x, y, 10, 0, Math.PI * 2);
      c.fill();
      c.shadowBlur = 0;

      c.font = 'bold 10px monospace';
      c.fillStyle = '#ffffff';
      c.fillText(label, x - 6, y + 3);
    };

    const drawVectorArrow = (
      c: CanvasRenderingContext2D, 
      fromX: number, 
      fromY: number, 
      toX: number, 
      toY: number, 
      color: string, 
      width: number
    ) => {
      const headlen = 8;
      const angle = Math.atan2(toY - fromY, toX - fromX);
      c.strokeStyle = color;
      c.fillStyle = color;
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(fromX, fromY);
      c.lineTo(toX, toY);
      c.stroke();

      c.beginPath();
      c.moveTo(toX, toY);
      c.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
      c.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
      c.closePath();
      c.fill();
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [currentFormulaIndex, isPlaying, paramA, paramB, activeData]);

  const handleOpenCalculator = () => {
    const matched = formulas.find(f => f.id === activeData.formulaId) || formulas[0];
    onSelectFormula(matched);
    setActiveTab('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCurriculum = () => {
    setSelectedChapterId(activeData.chapterId);
    setActiveTab('chapters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="formula-of-the-day" className="w-full">
      <div className="daily-focus-container">
        
        {/* Top Header / Meta Row */}
        <div className="focus-meta-row">
          <div 
            id="currentDateLabel" 
            className="focus-tag flex items-center gap-2"
          >
            <Calendar size={13} className="text-[#4ed5e2]" />
            <span>DAILY FOCUS // {formattedDate}</span>
          </div>

          <div className="focus-slider-controls">
            <button
              id="prevFormulaBtn"
              onClick={handlePrev}
              className="slider-arrow-btn"
              title="Previous formula"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              id="nextFormulaBtn"
              onClick={handleNext}
              className="slider-arrow-btn"
              title="Next formula"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Main Focus Title */}
        <h2 className="focus-main-heading">
          {activeData.title}
        </h2>

        {/* Double Panel Workspace Split Viewport */}
        <div className="workspace-split">
          
          {/* LEFT PANEL: High-Precision Simulation Engine */}
          <div className="card-cell">
            <div>
              <div className="simulation-header-row">
                <span className="sim-tag">
                  {activeData.unit} // VECTOR ENGINE
                </span>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="pause-indicator flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlaying ? <Pause size={10} /> : <Play size={10} />}
                  <span>{isPlaying ? 'ACTIVE 120 FPS' : 'PAUSED'}</span>
                </button>
              </div>

              {/* Hardware Accelerated Canvas Container */}
              <div className="canvas-frame-container">
                <canvas
                  ref={canvasRef}
                  className="premium-physics-engine"
                />
              </div>

              {/* Interactive Apple Hidden Depth Slider for Simulation Tuning */}
              <div className="mt-4 pt-3 border-t border-white/5">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-1">
                  <span className="flex items-center gap-1.5 text-[#4ed5e2]">
                    <Sliders size={12} />
                    <span>FIELD DENSITY SCALE</span>
                  </span>
                  <span className="text-[#4ed5e2] font-semibold">{paramA}%</span>
                </div>

                <div className="depth-slider-track-container">
                  <div 
                    className="depth-slider-fill" 
                    style={{ width: `${paramA}%` }} 
                  />
                  <input
                    type="range"
                    min="5"
                    max="95"
                    step="1"
                    value={paramA}
                    onChange={(e) => setParamA(parseInt(e.target.value))}
                    className="depth-hairline-input"
                  />
                </div>
              </div>
            </div>

            {/* Workspace Status Footer */}
            <div className="workspace-status-footer">
              <span>PROCEDURAL RENDERER</span>
              <span className="text-[#4ed5e2]">STATUS: RUNNING (60/120 FPS)</span>
            </div>
          </div>

          {/* RIGHT PANEL: Derivation & Mathematical Structure */}
          <div className="card-cell">
            <div className="derivation-scroll-box">
              
              {/* Daily Formula Container (KaTeX Display) */}
              <div id="dailyFormulaContainer">
                <div className="text-[10px] font-mono text-[#4ed5e2] tracking-wider mb-1 uppercase">
                  GOVERNING SYLLABUS EQUATION
                </div>
                <div className="math-block-line">
                  <div 
                    ref={mathDisplayRef}
                    className="text-cyan-300 text-lg sm:text-xl py-1 overflow-x-auto"
                  />
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                {activeData.description}
              </p>

              {/* Key Concepts */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-mono text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-[#4ed5e2]" />
                  <span>EXAM DERIVATION ESSENTIALS</span>
                </div>
                {activeData.keyConcepts.map((concept, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-mono text-slate-300 bg-white/[0.02] p-2 rounded-lg border border-white/5">
                    <span className="text-[#4ed5e2]">•</span>
                    <span>{concept}</span>
                  </div>
                ))}
              </div>

              {/* Board Examination Insight */}
              <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[11px] font-mono text-cyan-200/90 leading-relaxed flex items-start gap-2">
                <Info size={14} className="shrink-0 text-[#4ed5e2] mt-0.5" />
                <span>{activeData.boardImportance}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-4 mt-2 border-t border-white/5">
              <button
                onClick={handleOpenCalculator}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white text-slate-950 text-xs font-mono font-medium tracking-wider hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Calculator size={13} />
                <span>SOLVE IN CALCULATOR</span>
              </button>
              <button
                onClick={handleOpenCurriculum}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-mono text-slate-200 hover:text-white hover:border-[#4ed5e2]/40 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen size={13} />
                <span>UNIT DERIVATION</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
