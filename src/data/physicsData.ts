import { Chapter, Formula, PracticeQuestion, Flashcard } from '../types';
import { units1_3 } from './chapters/units1_3';
import { units4_6 } from './chapters/units4_6';
import { units7_9 } from './chapters/units7_9';
import { FORMULAS_DATA } from './formulasData';
import { PHYSICAL_CONSTANTS } from './constants';
import { ISC_CURRICULUM_SYLLABUS_MATRIX, CurriculumUnitSummary } from './curriculumData';

export { PHYSICAL_CONSTANTS, ISC_CURRICULUM_SYLLABUS_MATRIX };
export type { CurriculumUnitSummary };

export const chapters: Chapter[] = [
  ...units1_3,
  ...units4_6,
  ...units7_9
];

export const formulas: Formula[] = FORMULAS_DATA;

export const practiceQuestions: PracticeQuestion[] = [
  {
    id: 'pq_1',
    chapterId: 'ch1_electric_charges',
    question: 'If the distance between two point charges is doubled, the electrostatic force between them becomes:',
    options: ['Half', 'Double', 'One-fourth', 'Four times'],
    correctAnswer: 'One-fourth',
    explanation: "According to Coulomb's law, F ∝ 1/r². When r is doubled (2r), force becomes 1/(2)² = 1/4 of initial value."
  },
  {
    id: 'pq_2',
    chapterId: 'ch1_electric_charges',
    question: 'The electric field intensity at distance r on the axial line of a short electric dipole of moment p is:',
    options: ['kp / r²', '2kp / r³', 'kp / r³', '2kp / r²'],
    correctAnswer: '2kp / r³',
    explanation: 'For a short dipole (r ≫ a), the axial electric field is E_axial = (1/4πε₀)(2p / r³).'
  },
  {
    id: 'pq_3',
    chapterId: 'ch2_potential_capacitance',
    question: 'When a dielectric slab of dielectric constant K is completely inserted between the plates of an isolated charged capacitor, its capacitance and stored energy respectively:',
    options: ['Increases K times, decreases K times', 'Decreases K times, increases K times', 'Increases K times, remains constant', 'Remains constant, decreases K times'],
    correctAnswer: 'Increases K times, decreases K times',
    explanation: 'Capacitance becomes C = K C₀. For isolated capacitor charge Q is constant, so energy U = Q²/(2C) = U₀ / K.'
  },
  {
    id: 'pq_4',
    chapterId: 'ch3_current_electricity',
    question: 'When the temperature of a metallic conductor is increased, its electrical resistance increases because:',
    options: ['Electron drift velocity increases', 'Relaxation time τ decreases', 'Electron number density increases', 'Dimensions expand excessively'],
    correctAnswer: 'Relaxation time τ decreases',
    explanation: 'Thermal vibrations of metal ions increase with temperature, leading to more frequent collisions and shorter relaxation time τ (ρ = m / ne²τ).'
  },
  {
    id: 'pq_5',
    chapterId: 'ch4_moving_charges_magnetism',
    question: 'A charged particle enters a uniform magnetic field perpendicular to its velocity. The path followed by the particle and its kinetic energy are:',
    options: ['Parabolic, increases', 'Circular, remains constant', 'Helical, increases', 'Linear, remains constant'],
    correctAnswer: 'Circular, remains constant',
    explanation: 'Magnetic Lorentz force F = q(v × B) is always perpendicular to velocity, doing zero work (W = 0), keeping kinetic energy and speed constant while bending path into a circle.'
  },
  {
    id: 'pq_6',
    chapterId: 'ch6_emi',
    question: "Lenz's Law of electromagnetic induction is a direct consequence of the law of conservation of:",
    options: ['Electric Charge', 'Energy', 'Linear Momentum', 'Angular Momentum'],
    correctAnswer: 'Energy',
    explanation: 'Mechanical work done in moving a magnet or coil against opposing electromagnetic force is converted into electrical energy.'
  },
  {
    id: 'pq_7',
    chapterId: 'ch7_alternating_currents',
    question: 'In a series LCR circuit at electrical resonance, the power factor of the circuit is equal to:',
    options: ['0', '0.5', '1.0', 'Infinity'],
    correctAnswer: '1.0',
    explanation: 'At resonance X_L = X_C, impedance Z = R (purely resistive). Phase difference φ = 0°, so power factor cosφ = cos 0° = 1.0.'
  },
  {
    id: 'pq_8',
    chapterId: 'ch10_wave_optics',
    question: 'In Young’s double slit experiment, if the entire apparatus is immersed in water of refractive index 4/3, the fringe width will:',
    options: ['Increase by 4/3 times', 'Decrease by 3/4 times', 'Remain unchanged', 'Disappear entirely'],
    correctAnswer: 'Decrease by 3/4 times',
    explanation: 'In water, wavelength becomes λ_w = λ / μ = (3/4)λ. Since fringe width β = (λD)/d, β decreases to 3/4 of its value in air.'
  },
  {
    id: 'pq_9',
    chapterId: 'ch11_dual_nature',
    question: 'The slope of the graph between stopping potential (V₀) and frequency (ν) of incident light in photoelectric effect gives:',
    options: ['Planck constant (h)', 'Ratio (h/e)', 'Work function (Φ₀)', 'Ratio (e/h)'],
    correctAnswer: 'Ratio (h/e)',
    explanation: 'Einstein equation eV₀ = hν - Φ₀ gives V₀ = (h/e)ν - (Φ₀/e). The slope of V₀ vs ν is h/e.'
  },
  {
    id: 'pq_10',
    chapterId: 'ch13_nuclei',
    question: 'Two nuclei have mass numbers in the ratio 1 : 27. The ratio of their nuclear radii is:',
    options: ['1 : 3', '1 : 9', '1 : 27', '3 : 1'],
    correctAnswer: '1 : 3',
    explanation: 'Nuclear radius R = R₀ A^(1/3). R₁ / R₂ = (A₁ / A₂)^(1/3) = (1 / 27)^(1/3) = 1 / 3.'
  }
];

export const flashcards: Flashcard[] = [
  {
    id: 'fc_1',
    chapterId: 'ch1_electric_charges',
    front: 'What is the SI unit of Electric Flux (Φ_E)?',
    back: 'Volt·meter (V·m) or N·m²/C',
    category: 'definition'
  },
  {
    id: 'fc_2',
    chapterId: 'ch1_electric_charges',
    front: 'Coulomb’s Law Force Equation',
    back: 'F = (1/4πε₀) * (|q₁ q₂| / r²)',
    category: 'formula'
  },
  {
    id: 'fc_3',
    chapterId: 'ch2_potential_capacitance',
    front: 'Formula for Energy Stored in a Capacitor',
    back: 'U = ½ C V² = Q² / (2C) = ½ Q V',
    category: 'formula'
  },
  {
    id: 'fc_4',
    chapterId: 'ch3_current_electricity',
    front: 'Relation between Current I and Drift Velocity v_d',
    back: 'I = n * A * e * v_d',
    category: 'formula'
  },
  {
    id: 'fc_5',
    chapterId: 'ch4_moving_charges_magnetism',
    front: 'Magnetic Force on a Moving Charged Particle (Lorentz Force)',
    back: 'F = q(v × B) = q * v * B * sinθ',
    category: 'formula'
  },
  {
    id: 'fc_6',
    chapterId: 'ch6_emi',
    front: 'Formula for Motional EMF in a Conductor',
    back: 'ε = B * v * l',
    category: 'formula'
  },
  {
    id: 'fc_7',
    chapterId: 'ch7_alternating_currents',
    front: 'Formula for Resonant Frequency in Series LCR Circuit',
    back: 'f₀ = 1 / [2π √(LC)]',
    category: 'formula'
  },
  {
    id: 'fc_8',
    chapterId: 'ch9_ray_optics',
    front: 'Lens Maker’s Formula',
    back: '1/f = (μ - 1) * (1/R₁ - 1/R₂)',
    category: 'formula'
  },
  {
    id: 'fc_9',
    chapterId: 'ch10_wave_optics',
    front: 'Young’s Double Slit Fringe Width Formula',
    back: 'β = (λ * D) / d',
    category: 'formula'
  },
  {
    id: 'fc_10',
    chapterId: 'ch11_dual_nature',
    front: 'De Broglie Wavelength of Electron Accelerated by V Volts',
    back: 'λ = 1.227 / √V nm (or 12.27 / √V Å)',
    category: 'formula'
  },
  {
    id: 'fc_11',
    chapterId: 'ch12_atoms',
    front: 'Total Energy of Electron in nth Bohr Orbit of Hydrogen',
    back: 'E_n = -13.6 / n² eV',
    category: 'formula'
  },
  {
    id: 'fc_12',
    chapterId: 'ch13_nuclei',
    front: 'Relation between Half-Life (T_1/2) and Decay Constant (λ)',
    back: 'T_(1/2) = ln(2) / λ ≈ 0.693 / λ',
    category: 'formula'
  }
];
