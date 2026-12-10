const fs = require('fs');
let data = fs.readFileSync('src/data/physicsData.ts', 'utf8');

data = data.replace(
  "'By Gauss\\'s Law: Φ = q_enclosed / ε₀',",
  "{ text: 'By Gauss\\'s Law: Φ = q_enclosed / ε₀' },"
);

data = data.replace(
  "'Apply Kirchhoff\\'s loop law to loops ABDA and BCDB.',",
  "{ text: 'Apply Kirchhoff\\'s loop law to loops ABDA and BCDB.' },"
);

data = data.replace(
  "'Bohr\\'s quantization condition: mvr = nh / 2π => v = nh / (2πmr)',",
  "{ text: 'Bohr\\'s quantization condition: mvr = nh / 2π => v = nh / (2πmr)' },"
);

fs.writeFileSync('src/data/physicsData.ts', data);
