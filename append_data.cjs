const fs = require('fs');

const appendText = `
export const practiceQuestions: PracticeQuestion[] = [
  {
    id: 'pq_1',
    chapterId: 'electrostatics',
    question: 'If the distance between two point charges is doubled, the electrostatic force between them becomes:',
    options: ['Half', 'Double', 'One-fourth', 'Four times'],
    correctAnswer: 'One-fourth',
    explanation: 'According to Coulomb\\'s law, F is inversely proportional to r^2.'
  },
  {
    id: 'pq_2',
    chapterId: 'current_electricity',
    question: 'Which of the following is an ohmic conductor?',
    options: ['Semiconductor diode', 'Transistor', 'Copper wire', 'Electrolyte'],
    correctAnswer: 'Copper wire',
    explanation: 'Metals like copper obey Ohm\\'s law across a wide range of voltages.'
  }
];

export const flashcards: Flashcard[] = [
  {
    id: 'fc_1',
    chapterId: 'electrostatics',
    front: 'What is the SI unit of Electric Flux?',
    back: 'Volt-meter (V·m) or N·m²/C',
    category: 'definition'
  },
  {
    id: 'fc_2',
    chapterId: 'current_electricity',
    front: 'Ohm\\'s Law Equation',
    back: 'V = IR',
    category: 'formula'
  }
];
`;

fs.appendFileSync('src/data/physicsData.ts', appendText);
