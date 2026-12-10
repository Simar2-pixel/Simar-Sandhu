const fs = require('fs');
let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

// Electrostatics
content = content.replace(
  "title: 'Electric Field of an Infinite Plane Sheet (Gauss\\'s Law)',",
  "title: 'Electric Field of an Infinite Plane Sheet (Gauss\\'s Law)',\n        formulaId: 'gauss_law',"
);
content = content.replace(
  "question: 'Calculate the electric force between two protons separated by 1 femtometer (10⁻¹⁵ m).',",
  "question: 'Calculate the electric force between two protons separated by 1 femtometer (10⁻¹⁵ m).',\n        formulaId: 'coulombs_law',"
);

// Current Electricity
// Ohm's law numerical isn't there, but let's see. There's R = pL/A.

// Magnetic Effects
content = content.replace(
  "title: 'Magnetic Field at the Center of a Circular Loop',",
  "title: 'Magnetic Field at the Center of a Circular Loop',\n        formulaId: 'biot_savart',"
);
content = content.replace(
  "question: 'Calculate the magnetic field at the center of a circular coil of radius 10 cm carrying a current of 5 A.',",
  "question: 'Calculate the magnetic field at the center of a circular coil of radius 10 cm carrying a current of 5 A.',\n        formulaId: 'biot_savart',"
);

// Optics
content = content.replace(
  "title: 'Lens Maker\\'s Formula',",
  "title: 'Lens Maker\\'s Formula',\n        formulaId: 'lens_formula',"
);
content = content.replace(
  "question: 'Two thin lenses of focal lengths +20 cm and -30 cm are placed in contact. Find the power of the combination.',",
  "question: 'Two thin lenses of focal lengths +20 cm and -30 cm are placed in contact. Find the power of the combination.',\n        formulaId: 'lens_formula',"
);

// Dual nature
content = content.replace(
  "title: 'Einstein\\'s Photoelectric Equation',",
  "title: 'Einstein\\'s Photoelectric Equation',\n        formulaId: 'photoelectric',"
);

// Atoms
content = content.replace(
  "title: 'Radius of nth Bohr Orbit',",
  "title: 'Radius of nth Bohr Orbit',\n        formulaId: 'bohr_energy',"
);
content = content.replace(
  "question: 'Find the energy of an electron in the ground state (n=1) of a hydrogen atom.',",
  "question: 'Find the energy of an electron in the ground state (n=1) of a hydrogen atom.',\n        formulaId: 'bohr_energy',"
);

fs.writeFileSync('src/data/physicsData.ts', content);
