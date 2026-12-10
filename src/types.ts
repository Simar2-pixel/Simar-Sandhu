export interface Concept {
  title: string;
  content: string;
  importance: 'high' | 'medium' | 'low';
}

export interface DerivationStep {
  text?: string;
  math?: string;
  annotation?: string;
}

export interface Derivation {
  id?: string;
  formulaId?: string;
  title: string;
  statement?: string;
  diagramNote?: string;
  assumptions?: string[];
  formula: string;
  latexFormula?: string;
  steps: DerivationStep[];
  finalFormula: string;
  latexFinalFormula?: string;
  conclusion?: string;
  iscRequirement?: 'Qualitative only' | 'Derivation not required' | 'Required';
}

export interface Numerical {
  formulaId?: string;
  question: string;
  formulaUsed: string;
  valuesGiven: string;
  steps: string[];
  finalAnswer: string;
}

export interface PhysicalConstant {
  symbol: string;
  name: string;
  value: number;
  formattedValue: string;
  unit: string;
  description: string;
  latexSymbol?: string;
}

export interface FormulaVariable {
  symbol: string;
  name: string;
  unit: string;
  defaultValue: number;
  isConstant?: boolean;
  min?: number;
  max?: number;
  step?: number;
}

export interface Formula {
  id: string;
  name: string;
  equation: string;
  latexEquation: string; // Add latex equation
  chapterId: string;
  description: string; // Add description
  variables: FormulaVariable[];
  // Maps a target variable symbol to a math expression string
  // e.g., for v = u + at, solving for a is: (v - u) / t
  solveFor: { [symbol: string]: string };
  // Visual explanation of steps to solve for this variable
  solveSteps: { [symbol: string]: string[] };
  // Latex solve steps
  latexSolveSteps: { [symbol: string]: string[] };
  visualizationId?: string;
  simulationId?: string;
  practicalId?: string;
}

export interface SyllabusNode {
  id: string;
  unit: number;
  topic: string;
  subtopics: string[];
  type: string;
}

export interface Chapter {
  id: string;
  unitNumber: number;
  unitTitle: string;
  chapterNumber: number;
  title: string;
  icon: string; // lucide icon name
  description: string;
  concepts: Concept[];
  derivations: Derivation[];
  numericals: Numerical[];
}

export interface PracticeQuestion {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Flashcard {
  id: string;
  chapterId: string;
  front: string;
  back: string;
  category: 'definition' | 'formula' | 'fact';
}

export interface UserProgress {
  completedPracticeIds: string[];
  quizScores: { [chapterId: string]: number };
  dailyStreak: number;
  lastActiveDate: string;
  lastChapterId?: string;
  favorites: {
    chapterIds: string[];
    formulaIds: string[];
  };
}

export type ActiveTab = 'dashboard' | 'chapters' | 'calculator' | 'practice' | 'flashcards' | 'lab' | 'favorites' | 'settings' | 'learn' | 'audit';
