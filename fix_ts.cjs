const fs = require('fs');

// Fix App.tsx
let app = fs.readFileSync('src/App.tsx', 'utf8');
// Remove the broken useEffect
app = app.replace(`
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab]);
`, '');
// Put it after useState
const tabState = "const [activeTab, setActiveTab] = useState<'home' | 'learn' | 'lab' | 'calc' | 'flashcards' | 'favorites' | 'audit'>('home');";
app = app.replace(tabState, tabState + `
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab]);
`);
fs.writeFileSync('src/App.tsx', app);


// Fix LabView.tsx
let lab = fs.readFileSync('src/components/LabView.tsx', 'utf8');
lab = lab.replace(`
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeSection, selectedCategory, selectedSim]);
`, '');
const labStates = "const [selectedSim, setSelectedSim] = useState<string | null>(null);";
lab = lab.replace(labStates, labStates + `
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeSection, selectedCategory, selectedSim]);
`);
fs.writeFileSync('src/components/LabView.tsx', lab);


// Fix ChapterView.tsx
let chap = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');
if (!chap.includes("import { MathDisplay }")) {
  chap = chap.replace("import React, { useState } from 'react';", "import React, { useState } from 'react';\nimport { MathDisplay } from './MathDisplay';");
}
fs.writeFileSync('src/components/ChapterView.tsx', chap);

