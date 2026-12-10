const fs = require('fs');
let content = fs.readFileSync('src/components/LabView.tsx', 'utf8');

content = content.replace("if (selectedSim.startsWith('exp_')) {", "if (selectedSim?.startsWith('exp_')) {");
content = content.replace("if (selectedSim.startsWith('demo_')) {", "if (selectedSim?.startsWith('demo_')) {");

fs.writeFileSync('src/components/LabView.tsx', content);
