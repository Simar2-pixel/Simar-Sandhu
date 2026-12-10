const fs = require('fs');

let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

// For Fringe Width
content = content.replace(
  "{ text: 'β = [(n+1)λD / d] - [nλD / d] = λD / d.' }",
  "{ text: 'Fringe width β is the difference:', math: '\\\\beta = \\\\frac{(n+1)\\\\lambda D}{d} - \\\\frac{n\\\\lambda D}{d} = \\\\frac{\\\\lambda D}{d}' }"
);

// Lens Maker
content = content.replace(
  "{ text: 'When u = ∞, v = f. Therefore, 1/f = (μ - 1)(1/R₁ - 1/R₂)' }",
  "{ text: 'When object is at infinity (u = ∞), image forms at focus (v = f).', math: '\\\\frac{1}{f} = (\\\\mu - 1) \\\\left( \\\\frac{1}{R_1} - \\\\frac{1}{R_2} \\\\right)' }"
);

// Bohr model radius
content = content.replace(
  "{ text: 'Simplifying gives: r = (n²h²ε₀) / (πme²)' }",
  "{ text: 'Simplifying for r gives the radius of the nth orbit:', math: 'r_n = \\\\frac{n^2 h^2 \\\\varepsilon_0}{\\\\pi m e^2}' }"
);

// Radioactive decay
content = content.replace(
  "{ text: 'N = N₀ * e^(-λt)' }",
  "{ text: 'Taking exponential of both sides yields the radioactive decay law:', math: 'N = N_0 e^{-\\\\lambda t}' }"
);

// Photoelectric
content = content.replace(
  "{ text: 'Rearranging gives: K_max = hν - Φ' }",
  "{ text: 'Rearranging gives the maximum kinetic energy:', math: 'K_{max} = h\\\\nu - \\\\Phi' }"
);

fs.writeFileSync('src/data/physicsData.ts', content);
