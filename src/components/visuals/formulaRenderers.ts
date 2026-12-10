export interface FormulaRenderContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  isDark: boolean;
  inputs: Record<string, number>;
  transitionProgress: number; // 0 to 1
  colors: {
    accent: string;
    secondary: string;
    highlight: string;
    subtle: string;
    text: string;
    amber: string;
    emerald: string;
    purple: string;
  };
}

export type FormulaRenderer = (rc: FormulaRenderContext) => void;

// Helper to draw clean arrow
function drawArrow(
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
  width: number = 1.5,
  headLen: number = 7,
  label?: string
) {
  const angle = Math.atan2(toY - fromY, toX - fromX);
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();

  // Arrowhead
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  if (label) {
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    const midX = (fromX + toX) / 2;
    const midY = (fromY + toY) / 2 - 6;
    ctx.fillText(label, midX, midY);
  }
}

// ==========================================
// 1. COULOMB'S LAW (coulombs_law)
// Two point charges q1, q2 with field lines & force vectors scaling with 1/r^2
// ==========================================
export const renderCoulombsLaw: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const q1 = inputs.q1 !== undefined ? inputs.q1 : 0.0001;
  const q2 = inputs.q2 !== undefined ? inputs.q2 : 0.0001;
  const rVal = Math.max(0.2, inputs.r !== undefined ? inputs.r : 1);

  // Separation proportional to r
  const sep = Math.max(70, Math.min(width * 0.45, 60 + rVal * 50));
  const p1x = cx - sep;
  const p2x = cx + sep;

  const isLike = (q1 >= 0 && q2 >= 0) || (q1 < 0 && q2 < 0);
  const forceMag = Math.min(65, (Math.abs(q1 * q2) / (rVal * rVal)) * 30 + 15);

  // Draw electric field flux curves
  const lineCount = 14;
  ctx.lineWidth = 1;
  for (let i = 0; i < lineCount; i++) {
    const angle = (i / lineCount) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(p1x, cy);

    if (isLike) {
      // Repulsive bending away at center
      const cpX = cx - (p2x - p1x) * 0.15;
      const cpY = cy + Math.sin(angle) * (height * 0.6);
      const endX = p1x - Math.cos(angle) * (width * 0.4);
      const endY = cy + Math.sin(angle) * (height * 0.45);
      ctx.quadraticCurveTo(cpX, cpY, endX, endY);
    } else {
      // Attractive connecting curves
      const cpY = cy + Math.sin(angle) * (height * 0.45);
      ctx.quadraticCurveTo(cx, cpY, p2x, cy);
    }
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(2, 132, 199, 0.2)';
    ctx.stroke();

    // Field particle flow
    const speed = isLike ? 0.3 : 0.6;
    const prog = (time * speed + i * 0.08) % 1;
    const px = isLike
      ? (1 - prog) * (1 - prog) * p1x + 2 * (1 - prog) * prog * (p1x - 40) + prog * prog * (p1x - 100)
      : (1 - prog) * (1 - prog) * p1x + 2 * (1 - prog) * prog * cx + prog * prog * p2x;
    const py = isLike
      ? (1 - prog) * (1 - prog) * cy + 2 * (1 - prog) * prog * (cy + Math.sin(angle) * 80) + prog * prog * (cy + Math.sin(angle) * 120)
      : (1 - prog) * (1 - prog) * cy + 2 * (1 - prog) * prog * (cy + Math.sin(angle) * (height * 0.45)) + prog * prog * cy;

    ctx.beginPath();
    ctx.arc(px, py, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = colors.accent;
    ctx.fill();
  }

  // Draw separation dimension bar
  ctx.beginPath();
  ctx.moveTo(p1x, cy + 45);
  ctx.lineTo(p2x, cy + 45);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.text;
  ctx.textAlign = 'center';
  ctx.fillText(`r = ${rVal.toFixed(2)} m`, cx, cy + 60);

  // Force Vectors
  const dir1 = isLike ? -1 : 1;
  const dir2 = isLike ? 1 : -1;
  drawArrow(ctx, p1x, cy - 25, p1x + dir1 * forceMag, cy - 25, colors.highlight, 2, 8, `F₁₂`);
  drawArrow(ctx, p2x, cy - 25, p2x + dir2 * forceMag, cy - 25, colors.highlight, 2, 8, `F₂₁`);

  // Render Charges
  // Charge 1
  ctx.beginPath();
  ctx.arc(p1x, cy, 14, 0, Math.PI * 2);
  ctx.fillStyle = q1 >= 0 ? colors.highlight : colors.accent;
  ctx.fill();
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(q1 >= 0 ? '+q₁' : '-q₁', p1x, cy);

  // Charge 2
  ctx.beginPath();
  ctx.arc(p2x, cy, 14, 0, Math.PI * 2);
  ctx.fillStyle = q2 >= 0 ? colors.highlight : colors.accent;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(q2 >= 0 ? '+q₂' : '-q₂', p2x, cy);
};

// ==========================================
// 2. ELECTRIC FIELD OF POINT CHARGE (electric_field_point)
// Radial vector field radiating outwards (+q) or inwards (-q)
// ==========================================
export const renderElectricFieldPoint: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const q = inputs.q !== undefined ? inputs.q : 1;
  const rVal = Math.max(0.3, inputs.r !== undefined ? inputs.r : 1);
  const isPos = q >= 0;

  // Radial field rays
  const rays = 16;
  const maxR = Math.min(width, height) * 0.42;

  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * Math.PI * 2;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    ctx.beginPath();
    ctx.moveTo(cx + cosA * 16, cy + sinA * 16);
    ctx.lineTo(cx + cosA * maxR, cy + sinA * maxR);
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Arrows along ray
    for (let d = 40; d < maxR; d += 45) {
      const startX = cx + cosA * d;
      const startY = cy + sinA * d;
      const len = isPos ? 12 : -12;
      drawArrow(ctx, startX, startY, startX + cosA * len, startY + sinA * len, colors.accent, 1.2, 5);
    }

    // Floating radial flux particle
    const prog = ((time * 0.8 + i * 0.1) % 1);
    const radDist = 18 + (isPos ? prog : 1 - prog) * (maxR - 20);
    ctx.beginPath();
    ctx.arc(cx + cosA * radDist, cy + sinA * radDist, 2, 0, Math.PI * 2);
    ctx.fillStyle = colors.amber;
    ctx.fill();
  }

  // Distance probe circle at radius r
  const testR = Math.min(maxR - 10, 40 + rVal * 30);
  ctx.beginPath();
  ctx.arc(cx, cy, testR, 0, Math.PI * 2);
  ctx.strokeStyle = colors.emerald;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Test point P
  const testAngle = -Math.PI / 4;
  const tPx = cx + Math.cos(testAngle) * testR;
  const tPy = cy + Math.sin(testAngle) * testR;

  ctx.beginPath();
  ctx.arc(tPx, tPy, 4, 0, Math.PI * 2);
  ctx.fillStyle = colors.emerald;
  ctx.fill();

  const eVecLen = Math.min(45, (Math.abs(q) / (rVal * rVal)) * 25 + 10);
  const eVecDir = isPos ? 1 : -1;
  drawArrow(
    ctx,
    tPx,
    tPy,
    tPx + Math.cos(testAngle) * eVecLen * eVecDir,
    tPy + Math.sin(testAngle) * eVecLen * eVecDir,
    colors.highlight,
    2,
    7,
    'E'
  );

  // Central Charge
  ctx.beginPath();
  ctx.arc(cx, cy, 16, 0, Math.PI * 2);
  ctx.fillStyle = isPos ? colors.highlight : colors.accent;
  ctx.fill();
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(isPos ? '+q' : '-q', cx, cy);
};

// ==========================================
// 3. DIPOLE AXIAL ELECTRIC FIELD (dipole_axial)
// +q and -q dipole with axial evaluation point P and E_axial vector
// ==========================================
export const renderDipoleAxial: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width * 0.42;
  const cy = height / 2;

  const a = 24; // half dipole length
  const p1x = cx - a;
  const p2x = cx + a;

  // Dipole field curves
  const lines = 12;
  for (let i = 1; i <= lines; i++) {
    const angle = (i / (lines + 1)) * Math.PI;
    const rLoop = 30 + i * 14;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rLoop, rLoop * 0.7, 0, 0, Math.PI * 2);
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(2, 132, 199, 0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Axial line extending to right
  ctx.beginPath();
  ctx.moveTo(p1x - 30, cy);
  ctx.lineTo(width - 25, cy);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Charges -q and +q
  ctx.beginPath();
  ctx.arc(p1x, cy, 10, 0, Math.PI * 2);
  ctx.fillStyle = colors.accent;
  ctx.fill();
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('-q', p1x, cy);

  ctx.beginPath();
  ctx.arc(p2x, cy, 10, 0, Math.PI * 2);
  ctx.fillStyle = colors.highlight;
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.fillText('+q', p2x, cy);

  // Dipole Moment vector p
  drawArrow(ctx, p1x, cy - 20, p2x, cy - 20, colors.amber, 1.8, 6, 'p⃗');

  // Axial Point P at distance r
  const rDist = Math.min(width * 0.4, 75 + (inputs.r || 0.1) * 350);
  const px = cx + rDist;

  ctx.beginPath();
  ctx.arc(px, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = colors.emerald;
  ctx.fill();

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.emerald;
  ctx.fillText('P (axial)', px, cy + 16);

  // Net Axial Field Vector E_axial pointing along +x
  drawArrow(ctx, px, cy, px + 40, cy, colors.highlight, 2.2, 8, 'E⃗_axial');
};

// ==========================================
// 4. GAUSS'S LAW (gauss_law)
// 3D Gaussian closed cylinder / pillbox enclosing charge q_enc with penetrating flux lines
// ==========================================
export const renderGaussLaw: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  // Gaussian Surface (Transparent cylinder)
  const cylW = width * 0.44;
  const cylH = height * 0.52;
  const rx = 24;

  // Back half of cylinder
  ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(2, 132, 199, 0.06)';
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(cx - cylW / 2, cy, rx, cylH / 2, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx - cylW / 2, cy - cylH / 2);
  ctx.lineTo(cx + cylW / 2, cy - cylH / 2);
  ctx.lineTo(cx + cylW / 2, cy + cylH / 2);
  ctx.lineTo(cx - cylW / 2, cy + cylH / 2);
  ctx.stroke();
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx + cylW / 2, cy, rx, cylH / 2, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fill();

  // Enclosed charge distribution in center
  ctx.beginPath();
  ctx.arc(cx, cy, 12, 0, Math.PI * 2);
  ctx.fillStyle = colors.highlight;
  ctx.fill();
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('+q_enc', cx, cy);

  // Outward electric flux vectors Φ_E piercing through the Gaussian surface
  const fluxArrows = [
    { x: cx + cylW / 2, y: cy, dx: 35, dy: 0, label: 'E⃗·dA⃗' },
    { x: cx - cylW / 2, y: cy, dx: -35, dy: 0, label: 'E⃗·dA⃗' },
    { x: cx, y: cy - cylH / 2, dx: 0, dy: -32, label: 'E⃗' },
    { x: cx, y: cy + cylH / 2, dx: 0, dy: 32, label: 'E⃗' },
    { x: cx + cylW * 0.25, y: cy - cylH * 0.4, dx: 22, dy: -22, label: '' },
    { x: cx - cylW * 0.25, y: cy + cylH * 0.4, dx: -22, dy: 22, label: '' },
  ];

  fluxArrows.forEach((f) => {
    drawArrow(ctx, f.x, f.y, f.x + f.dx, f.y + f.dy, colors.amber, 1.8, 7, f.label);
  });

  // Flux particle animations
  for (let p = 0; p < 8; p++) {
    const angle = (p / 8) * Math.PI * 2 + time * 0.8;
    const prog = ((time * 0.6 + p * 0.15) % 1);
    const px = cx + Math.cos(angle) * (14 + prog * (cylW * 0.6));
    const py = cy + Math.sin(angle) * (14 + prog * (cylH * 0.6));
    ctx.beginPath();
    ctx.arc(px, py, 2, 0, Math.PI * 2);
    ctx.fillStyle = colors.amber;
    ctx.fill();
  }

  // Label
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.text;
  ctx.fillText('∮ E⃗ · dA⃗ = q_enc / ε₀', cx, height - 16);
};

// ==========================================
// 5. CAPACITANCE OF PARALLEL PLATES (capacitance)
// Parallel plates with variable separation d, area A, field lines and charges
// ==========================================
export const renderCapacitance: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const dVal = Math.max(0.3, inputs.d !== undefined ? inputs.d : 1);
  const aVal = Math.max(0.4, inputs.A !== undefined ? inputs.A : 1);

  const plateH = Math.min(height * 0.7, 50 + aVal * 50);
  const sep = Math.max(35, Math.min(width * 0.5, 30 + dVal * 50));

  const p1x = cx - sep / 2;
  const p2x = cx + sep / 2;

  // Draw top & bottom connection wires
  ctx.beginPath();
  ctx.moveTo(p1x, cy);
  ctx.lineTo(p1x - 30, cy);
  ctx.moveTo(p2x, cy);
  ctx.lineTo(p2x + 30, cy);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Uniform Electric Field lines between plates
  const fieldLines = 9;
  for (let i = 0; i < fieldLines; i++) {
    const fy = cy - plateH / 2 + 10 + (i / (fieldLines - 1)) * (plateH - 20);
    ctx.beginPath();
    ctx.moveTo(p1x + 4, fy);
    ctx.lineTo(p2x - 4, fy);
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(2, 132, 199, 0.3)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Arrows on field lines
    drawArrow(ctx, cx - 10, fy, cx + 10, fy, colors.accent, 1.2, 5);

    // Drifting flux pulse
    const prog = ((time * 0.7 + i * 0.12) % 1);
    const px = p1x + 4 + prog * (sep - 8);
    ctx.beginPath();
    ctx.arc(px, fy, 2, 0, Math.PI * 2);
    ctx.fillStyle = colors.accent;
    ctx.fill();
  }

  // Plate 1 (+Q)
  ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
  ctx.strokeStyle = colors.highlight;
  ctx.lineWidth = 2;
  ctx.fillRect(p1x - 6, cy - plateH / 2, 8, plateH);
  ctx.strokeRect(p1x - 6, cy - plateH / 2, 8, plateH);

  // Plate 2 (-Q)
  ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 2;
  ctx.fillRect(p2x - 2, cy - plateH / 2, 8, plateH);
  ctx.strokeRect(p2x - 2, cy - plateH / 2, 8, plateH);

  // Positive & Negative Charge Signs
  for (let c = 0; c < 5; c++) {
    const qy = cy - plateH / 2 + 12 + c * ((plateH - 24) / 4);
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.highlight;
    ctx.textAlign = 'center';
    ctx.fillText('+', p1x - 14, qy + 4);

    ctx.fillStyle = colors.accent;
    ctx.fillText('−', p2x + 14, qy + 4);
  }

  // Separation distance indicator d
  ctx.beginPath();
  ctx.moveTo(p1x, cy + plateH / 2 + 15);
  ctx.lineTo(p2x, cy + plateH / 2 + 15);
  ctx.strokeStyle = colors.emerald;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.emerald;
  ctx.fillText(`d = ${dVal.toFixed(2)}m`, cx, cy + plateH / 2 + 28);
};

// ==========================================
// 6. ENERGY IN CAPACITOR (capacitor_energy)
// Electrostatic energy density U = 1/2 CV^2 stored in dielectric/field with gradient
// ==========================================
export const renderCapacitorEnergy: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const vVal = inputs.V !== undefined ? inputs.V : 100;
  const energyScale = Math.min(1, Math.max(0.2, vVal / 150));

  const plateH = height * 0.55;
  const sep = width * 0.35;
  const p1x = cx - sep / 2;
  const p2x = cx + sep / 2;

  // Stored Energy Field Glow between plates
  const grad = ctx.createLinearGradient(p1x, cy, p2x, cy);
  grad.addColorStop(0, isDark ? `rgba(244, 63, 94, ${0.15 * energyScale})` : `rgba(225, 29, 72, 0.1)`);
  grad.addColorStop(0.5, isDark ? `rgba(56, 189, 248, ${0.3 * energyScale})` : `rgba(2, 132, 199, 0.2)`);
  grad.addColorStop(1, isDark ? `rgba(96, 165, 250, ${0.15 * energyScale})` : `rgba(37, 99, 235, 0.1)`);

  ctx.fillStyle = grad;
  ctx.fillRect(p1x, cy - plateH / 2, sep, plateH);

  // Field lines with energy waves
  for (let i = 0; i < 7; i++) {
    const fy = cy - plateH / 2 + 15 + i * ((plateH - 30) / 6);
    ctx.beginPath();
    for (let x = p1x; x <= p2x; x += 4) {
      const wave = Math.sin((x - p1x) * 0.08 - time * 3) * (3 * energyScale);
      if (x === p1x) ctx.moveTo(x, fy + wave);
      else ctx.lineTo(x, fy + wave);
    }
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.4)' : 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Plates
  ctx.fillStyle = '#334155';
  ctx.fillRect(p1x - 6, cy - plateH / 2, 6, plateH);
  ctx.fillRect(p2x, cy - plateH / 2, 6, plateH);

  // Energy annotation
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.amber;
  ctx.textAlign = 'center';
  ctx.fillText(`U = ½CV²`, cx, cy - plateH / 2 - 14);
};

// ==========================================
// 7. OHM'S LAW (ohms_law)
// Complete DC circuit with voltage source V, resistor R, and drifting current carriers
// ==========================================
export const renderOhmsLaw: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const vVal = inputs.V !== undefined ? inputs.V : 12;
  const rVal = Math.max(0.5, inputs.R !== undefined ? inputs.R : 6);
  const current = vVal / rVal;
  const carrierSpeed = Math.min(3.5, Math.max(0.4, current * 0.25));

  const rw = width * 0.65;
  const rh = height * 0.55;
  const left = cx - rw / 2;
  const right = cx + rw / 2;
  const top = cy - rh / 2;
  const bottom = cy + rh / 2;

  // Circuit loop wires
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(right, top);
  ctx.lineTo(right, bottom);
  ctx.lineTo(left, bottom);
  ctx.closePath();
  ctx.stroke();

  // Battery (Left leg)
  const batY = cy;
  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fillRect(left - 12, batY - 22, 24, 44);
  // Long positive line
  ctx.beginPath();
  ctx.moveTo(left - 14, batY - 10);
  ctx.lineTo(left + 14, batY - 10);
  ctx.strokeStyle = colors.highlight;
  ctx.lineWidth = 3;
  ctx.stroke();
  // Short negative line
  ctx.beginPath();
  ctx.moveTo(left - 8, batY + 10);
  ctx.lineTo(left + 8, batY + 10);
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.highlight;
  ctx.fillText('+', left - 20, batY - 10);
  ctx.fillStyle = colors.accent;
  ctx.fillText('−', left - 20, batY + 10);
  ctx.fillText(`${vVal}V`, left + 26, batY + 4);

  // Resistor Zigzag (Top leg)
  const resX = cx;
  const resY = top;
  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fillRect(resX - 35, resY - 12, 70, 24);

  ctx.beginPath();
  ctx.moveTo(resX - 30, resY);
  ctx.lineTo(resX - 20, resY - 8);
  ctx.lineTo(resX - 10, resY + 8);
  ctx.lineTo(resX, resY - 8);
  ctx.lineTo(resX + 10, resY + 8);
  ctx.lineTo(resX + 20, resY - 8);
  ctx.lineTo(resX + 30, resY);
  ctx.strokeStyle = colors.amber;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.amber;
  ctx.textAlign = 'center';
  ctx.fillText(`R = ${rVal}Ω`, resX, resY - 18);

  // Moving electron carriers along perimeter
  const perimeter = 2 * (rw + rh);
  const eCount = 18;
  for (let e = 0; e < eCount; e++) {
    const dist = ((time * 60 * carrierSpeed + e * (perimeter / eCount)) % perimeter);
    let px = 0;
    let py = 0;

    if (dist < rw) {
      // Top edge (moving left to right)
      px = left + dist;
      py = top;
    } else if (dist < rw + rh) {
      // Right edge (moving down)
      px = right;
      py = top + (dist - rw);
    } else if (dist < 2 * rw + rh) {
      // Bottom edge (moving right to left)
      px = right - (dist - (rw + rh));
      py = bottom;
    } else {
      // Left edge (moving up)
      px = left;
      py = bottom - (dist - (2 * rw + rh));
    }

    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fillStyle = colors.accent;
    ctx.fill();
  }

  // Current Readout Indicator
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.emerald;
  ctx.textAlign = 'center';
  ctx.fillText(`I = ${current.toFixed(2)} A`, cx, cy + 10);
};

// ==========================================
// 8. ELECTRICAL POWER (power_electric)
// Thermal energy dissipation waves P = VI radiating from load resistor
// ==========================================
export const renderPowerElectric: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const v = inputs.V !== undefined ? inputs.V : 12;
  const i = inputs.I !== undefined ? inputs.I : 2;
  const p = v * i;

  // Heating element load in center
  const pulse = 1 + Math.sin(time * 4) * 0.1;
  const glowR = Math.min(60, 20 + (p / 50) * 35);

  const glowGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, glowR * pulse);
  glowGrad.addColorStop(0, 'rgba(244, 63, 94, 0.6)');
  glowGrad.addColorStop(0.6, 'rgba(251, 146, 60, 0.25)');
  glowGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');

  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, glowR * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Radiating thermal waves
  for (let w = 1; w <= 3; w++) {
    const rProg = ((time * 0.5 + w * 0.33) % 1);
    ctx.beginPath();
    ctx.arc(cx, cy, 25 + rProg * 50, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(251, 146, 60, ${(1 - rProg) * 0.5})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Central filament resistor coil
  ctx.beginPath();
  for (let c = -4; c <= 4; c++) {
    const fx = cx + c * 8;
    const fy = cy + (c % 2 === 0 ? -12 : 12);
    if (c === -4) ctx.moveTo(fx, fy);
    else ctx.lineTo(fx, fy);
  }
  ctx.strokeStyle = colors.highlight;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Text metrics
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.highlight;
  ctx.textAlign = 'center';
  ctx.fillText(`P = ${p.toFixed(1)} W`, cx, cy + 55);
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.text;
  ctx.fillText(`Thermal Dissipation (P = VI)`, cx, cy + 72);
};

// ==========================================
// 9. RESISTANCE & RESISTIVITY (resistivity)
// Cylindrical conductor with variable length L, area A, and electron lattice scattering
// ==========================================
export const renderResistivity: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const lVal = Math.max(0.4, inputs.L !== undefined ? inputs.L : 1);
  const aVal = Math.max(0.3, inputs.A !== undefined ? inputs.A : 1);

  const cylLen = Math.min(width * 0.65, 80 + lVal * 60);
  const cylRadius = Math.min(height * 0.3, 16 + aVal * 18);

  const startX = cx - cylLen / 2;
  const endX = cx + cylLen / 2;

  // 3D Cylinder Conductor
  ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.1)' : 'rgba(2, 132, 199, 0.08)';
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 1.5;

  // Body
  ctx.beginPath();
  ctx.moveTo(startX, cy - cylRadius);
  ctx.lineTo(endX, cy - cylRadius);
  ctx.ellipse(endX, cy, 10, cylRadius, 0, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(startX, cy + cylRadius);
  ctx.ellipse(startX, cy, 10, cylRadius, 0, Math.PI / 2, -Math.PI / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left & Right Cross-Section faces
  ctx.beginPath();
  ctx.ellipse(startX, cy, 10, cylRadius, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(endX, cy, 10, cylRadius, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Internal Metal Ion Lattice (scattering centers)
  const rows = 3;
  const cols = 6;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ix = startX + 18 + (c / (cols - 1)) * (cylLen - 36);
      const iy = cy - cylRadius * 0.5 + (r / (rows - 1)) * (cylRadius);
      ctx.beginPath();
      ctx.arc(ix, iy, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.fill();
    }
  }

  // Drifting electron with zig-zag scattering path
  for (let e = 0; e < 6; e++) {
    const prog = ((time * 0.6 + e * 0.2) % 1);
    const ex = startX + 8 + prog * (cylLen - 16);
    const ey = cy + Math.sin(time * 4 + e * 1.5) * (cylRadius * 0.6);
    ctx.beginPath();
    ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = colors.highlight;
    ctx.fill();
  }

  // Length Dimension
  drawArrow(ctx, startX, cy + cylRadius + 18, endX, cy + cylRadius + 18, colors.emerald, 1, 6, `L = ${lVal}m`);
  // Area annotation
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.amber;
  ctx.textAlign = 'center';
  ctx.fillText(`Area A`, startX - 22, cy - cylRadius - 4);
};

// ==========================================
// 10. DRIFT VELOCITY (drift_velocity)
// Microscopic conductor lattice with stationary ions and free electrons drifting under E field
// ==========================================
export const renderDriftVelocity: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const w = width * 0.7;
  const h = height * 0.5;

  // Electric field direction arrow E⃗
  drawArrow(ctx, cx - 60, cy - h / 2 - 16, cx + 60, cy - h / 2 - 16, colors.highlight, 2, 7, 'E⃗ (Applied Field)');

  // Conductor slice
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);

  // Positive Ion Lattice
  const cols = 7;
  const rows = 3;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ix = cx - w / 2 + 25 + (c / (cols - 1)) * (w - 50);
      const iy = cy - h / 2 + 18 + (r / (rows - 1)) * (h - 36);
      ctx.beginPath();
      ctx.arc(ix, iy, 6, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.fill();
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+', ix, iy);
    }
  }

  // Free electrons drifting against E field (towards left)
  for (let e = 0; e < 14; e++) {
    const prog = ((time * 0.5 + e * 0.12) % 1);
    const ex = cx + w / 2 - 10 - prog * (w - 20);
    const ey = cy - h / 2 + 15 + ((e * 17) % (h - 30)) + Math.sin(time * 5 + e) * 6;

    ctx.beginPath();
    ctx.arc(ex, ey, 3, 0, Math.PI * 2);
    ctx.fillStyle = colors.accent;
    ctx.fill();

    // Small drift velocity vector
    drawArrow(ctx, ex, ey, ex - 10, ey, colors.accent, 1, 3);
  }

  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.accent;
  ctx.textAlign = 'center';
  ctx.fillText('Drift Velocity v_d = I / (nAe) ◀', cx, cy + h / 2 + 20);
};

// ==========================================
// 11. WHEATSTONE BRIDGE (wheatstone)
// 4-arm bridge circuit (P, Q, R, S) with central Galvanometer needle deflection & balance condition
// ==========================================
export const renderWheatstone: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const P = inputs.P !== undefined ? inputs.P : 10;
  const Q = inputs.Q !== undefined ? inputs.Q : 20;
  const R = inputs.R !== undefined ? inputs.R : 30;
  const S = inputs.S !== undefined ? inputs.S : 60;

  const ratio1 = P / Q;
  const ratio2 = R / S;
  const isBalanced = Math.abs(ratio1 - ratio2) < 0.001;

  // Diamond bridge vertices
  const top = { x: cx, y: cy - 65 };
  const bottom = { x: cx, y: cy + 65 };
  const left = { x: cx - 80, y: cy };
  const right = { x: cx + 80, y: cy };

  // Arms
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(left.x, left.y);
  ctx.lineTo(top.x, top.y);
  ctx.lineTo(right.x, right.y);
  ctx.lineTo(bottom.x, bottom.y);
  ctx.lineTo(left.x, left.y);
  ctx.stroke();

  // Resistor Labels on 4 arms
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.amber;
  ctx.textAlign = 'center';
  ctx.fillText(`P = ${P}Ω`, (left.x + top.x) / 2 - 14, (left.y + top.y) / 2 - 6);
  ctx.fillText(`Q = ${Q}Ω`, (top.x + right.x) / 2 + 14, (top.y + right.y) / 2 - 6);
  ctx.fillText(`R = ${R}Ω`, (left.x + bottom.x) / 2 - 14, (left.y + bottom.y) / 2 + 14);
  ctx.fillText(`S = ${S}Ω`, (bottom.x + right.x) / 2 + 14, (bottom.y + right.y) / 2 + 14);

  // Central Galvanometer (Top to Bottom)
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(cx, cy - 20);
  ctx.moveTo(cx, cy + 20);
  ctx.lineTo(bottom.x, bottom.y);
  ctx.stroke();

  // Galvanometer meter circle
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = isBalanced ? colors.emerald : colors.highlight;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Galvanometer Needle
  const deflection = isBalanced ? 0 : Math.sin(time * 3) * (ratio1 - ratio2) * 0.5;
  const needleAngle = -Math.PI / 2 + deflection;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needleAngle) * 14, cy + Math.sin(needleAngle) * 14);
  ctx.strokeStyle = isBalanced ? colors.emerald : colors.highlight;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Balance Badge
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.fillStyle = isBalanced ? colors.emerald : colors.highlight;
  ctx.fillText(isBalanced ? '✓ BRIDGE BALANCED (Ig = 0)' : 'UNBALANCED BRIDGE', cx, height - 12);
};

// ==========================================
// 12. BIOT-SAVART LAW (biot_savart)
// Current-carrying straight conductor with 3D concentric circular magnetic field lines B
// ==========================================
export const renderBiotSavart: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const current = inputs.I !== undefined ? inputs.I : 1;

  // Central Vertical Current Wire
  ctx.beginPath();
  ctx.moveTo(cx, 25);
  ctx.lineTo(cx, height - 25);
  ctx.strokeStyle = colors.amber;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Current direction arrow along wire (Upward)
  drawArrow(ctx, cx, height - 45, cx, 40, colors.amber, 2.5, 8, `I = ${current}A`);

  // Concentric Elliptical Magnetic Field Rings
  const rings = [35, 60, 90, 125];
  rings.forEach((r, idx) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = isDark ? `rgba(56, 189, 248, ${0.7 - idx * 0.15})` : `rgba(2, 132, 199, ${0.6 - idx * 0.12})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Circulating B-field vectors (Right-hand rule curl)
    const arrowAngle = time * (1.8 / (idx + 1)) + idx * 1.5;
    const ax = cx + Math.cos(arrowAngle) * r;
    const ay = cy + Math.sin(arrowAngle) * (r * 0.35);
    const tangentAngle = arrowAngle + Math.PI / 2;
    drawArrow(
      ctx,
      ax,
      ay,
      ax + Math.cos(tangentAngle) * 10,
      ay + Math.sin(tangentAngle) * 4,
      colors.accent,
      1.5,
      5
    );
  });

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.accent;
  ctx.textAlign = 'center';
  ctx.fillText('Concentric B-field (B = μ₀I / 2πr)', cx, height - 8);
};

// ==========================================
// 13. LORENTZ FORCE ON CHARGE (magnetic_force_charge)
// Charged particle entering B field with velocity v, undergoing helical/circular trajectory
// ==========================================
export const renderMagneticForceCharge: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  // Background Magnetic Field Grid (Perpendicular into screen ⊗)
  const cols = 7;
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const gx = cx - width * 0.38 + c * (width * 0.76 / (cols - 1));
      const gy = cy - height * 0.35 + r * (height * 0.7 / (rows - 1));
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
      ctx.textAlign = 'center';
      ctx.fillText('⊗', gx, gy);
    }
  }

  // Circular Orbit of Particle under Lorentz Force F = q(v × B)
  const orbitR = Math.min(width, height) * 0.28;
  const angle = time * 2;
  const px = cx + Math.cos(angle) * orbitR;
  const py = cy + Math.sin(angle) * orbitR;

  // Trace Orbit Path
  ctx.beginPath();
  ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
  ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.3)' : 'rgba(2, 132, 199, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Velocity Vector (Tangent)
  const vAngle = angle + Math.PI / 2;
  drawArrow(ctx, px, py, px + Math.cos(vAngle) * 35, py + Math.sin(vAngle) * 35, colors.emerald, 2, 7, 'v⃗');

  // Centripetal Magnetic Force Vector (Towards Center)
  drawArrow(ctx, px, py, px - Math.cos(angle) * 32, py - Math.sin(angle) * 32, colors.highlight, 2, 7, 'F⃗_B');

  // Charged Particle
  ctx.beginPath();
  ctx.arc(px, py, 7, 0, Math.PI * 2);
  ctx.fillStyle = colors.highlight;
  ctx.fill();
  ctx.font = 'bold 9px "JetBrains Mono", monospace';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('+q', px, py);
};

// ==========================================
// 14. FORCE BETWEEN PARALLEL WIRES (force_between_wires)
// Two long parallel conductors with currents I1, I2 with mutual magnetic fields and force vectors
// ==========================================
export const renderForceBetweenWires: FormulaRenderer = (rc) => {
  const { ctx, width, height, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const i1 = inputs.I1 !== undefined ? inputs.I1 : 1;
  const i2 = inputs.I2 !== undefined ? inputs.I2 : 1;
  const isAttractive = (i1 >= 0 && i2 >= 0) || (i1 < 0 && i2 < 0);

  const sep = width * 0.35;
  const w1x = cx - sep / 2;
  const w2x = cx + sep / 2;

  // Wire 1
  ctx.beginPath();
  ctx.moveTo(w1x, 30);
  ctx.lineTo(w1x, height - 30);
  ctx.strokeStyle = colors.amber;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  drawArrow(ctx, w1x, height - 40, w1x, 40, colors.amber, 2, 7, `I₁`);

  // Wire 2
  ctx.beginPath();
  ctx.moveTo(w2x, 30);
  ctx.lineTo(w2x, height - 30);
  ctx.strokeStyle = colors.amber;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  drawArrow(ctx, w2x, height - 40, w2x, 40, colors.amber, 2, 7, `I₂`);

  // Mutual Force Vectors
  const fDir1 = isAttractive ? 1 : -1;
  const fDir2 = isAttractive ? -1 : 1;
  drawArrow(ctx, w1x, cy, w1x + fDir1 * 35, cy, colors.highlight, 2.2, 8, isAttractive ? 'F (Attract)' : 'F (Repel)');
  drawArrow(ctx, w2x, cy, w2x + fDir2 * 35, cy, colors.highlight, 2.2, 8, isAttractive ? 'F' : 'F');

  // Dimension d
  ctx.beginPath();
  ctx.moveTo(w1x, cy + 45);
  ctx.lineTo(w2x, cy + 45);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.text;
  ctx.textAlign = 'center';
  ctx.fillText(`Separation d`, cx, cy + 60);
};

// ==========================================
// 15. FARADAY'S LAW & LENZ'S LAW (faradays_law)
// Reciprocating bar magnet moving into solenoid coil with induced EMF and Galvanometer deflection
// ==========================================
export const renderFaradaysLaw: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  // Solenoid Coil on Right
  const coilX = cx + 40;
  const coilW = 70;
  const turns = 6;
  for (let t = 0; t < turns; t++) {
    const tx = coilX - coilW / 2 + (t / (turns - 1)) * coilW;
    ctx.beginPath();
    ctx.ellipse(tx, cy, 10, 32, 0, 0, Math.PI * 2);
    ctx.strokeStyle = colors.amber;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // Bar Magnet moving on Left
  const magnetPos = Math.sin(time * 2.5); // -1 to 1
  const magX = cx - 75 + magnetPos * 30;
  const magW = 60;
  const magH = 24;

  // N-pole (Red)
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(magX + magW / 2, cy - magH / 2, magW / 2, magH);
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', magX + magW * 0.75, cy);

  // S-pole (Blue)
  ctx.fillStyle = '#3b82f6';
  ctx.fillRect(magX, cy - magH / 2, magW / 2, magH);
  ctx.fillStyle = '#fff';
  ctx.fillText('S', magX + magW * 0.25, cy);

  // Magnetic flux field lines moving with magnet
  for (let f = 0; f < 4; f++) {
    const angle = (f / 4) * Math.PI - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(magX + magW, cy);
    ctx.quadraticCurveTo(magX + magW + 35, cy + Math.sin(angle) * 35, coilX, cy + Math.sin(angle) * 20);
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.3)' : 'rgba(2, 132, 199, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Induced EMF Meter (Galvanometer)
  const galX = cx + 5;
  const galY = cy + 60;
  ctx.beginPath();
  ctx.arc(galX, galY, 18, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Galvanometer needle swinging proportional to rate of change dPhi/dt
  const velocity = Math.cos(time * 2.5); // derivative of position
  const gAngle = -Math.PI / 2 + velocity * 0.6;
  ctx.beginPath();
  ctx.moveTo(galX, galY);
  ctx.lineTo(galX + Math.cos(gAngle) * 13, galY + Math.sin(gAngle) * 13);
  ctx.strokeStyle = colors.highlight;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.highlight;
  ctx.textAlign = 'center';
  ctx.fillText('ε = -N (dΦ/dt)', cx, height - 8);
};

// ==========================================
// 16. RMS & AC SINE CURRENT (ac_rms_current)
// Sinusoidal waveform with Peak I0, RMS level I0/√2 and rotating phasor circle
// ==========================================
export const renderAcRmsCurrent: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width * 0.38;
  const cy = height / 2;

  // Phasor Circle on Left
  const pr = 35;
  const px = 55;
  const py = cy;

  ctx.beginPath();
  ctx.arc(px, py, pr, 0, Math.PI * 2);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Rotating phasor vector
  const pAngle = time * 3;
  const vx = px + Math.cos(pAngle) * pr;
  const vy = py + Math.sin(pAngle) * pr;
  drawArrow(ctx, px, py, vx, vy, colors.accent, 2, 6, 'I₀');

  // Sinusoidal waveform on right
  const waveStart = 100;
  const waveEnd = width - 20;

  // Zero axis
  ctx.beginPath();
  ctx.moveTo(waveStart, cy);
  ctx.lineTo(waveEnd, cy);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.stroke();

  // RMS Level Lines (+I_rms and -I_rms)
  const rmsY = pr * 0.707;
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = colors.emerald;
  ctx.beginPath();
  ctx.moveTo(waveStart, cy - rmsY);
  ctx.lineTo(waveEnd, cy - rmsY);
  ctx.moveTo(waveStart, cy + rmsY);
  ctx.lineTo(waveEnd, cy + rmsY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = '9px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.emerald;
  ctx.fillText('I_rms = 0.707 I₀', waveEnd - 45, cy - rmsY - 5);

  // Sine Wave
  ctx.beginPath();
  for (let x = waveStart; x <= waveEnd; x += 2) {
    const y = cy + Math.sin((x - waveStart) * 0.05 - time * 3) * pr;
    if (x === waveStart) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 2.2;
  ctx.stroke();
};

// ==========================================
// 17. SPEED OF EM WAVES (speed_of_light_em)
// 3D Orthogonal Electric and Magnetic Wave propagation c = 1/√(μ₀ε₀)
// ==========================================
export const renderSpeedOfLightEm: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const startX = 30;
  const endX = width - 30;

  // Propagation Axis X
  ctx.beginPath();
  ctx.moveTo(startX, cy);
  ctx.lineTo(endX, cy);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Electric Field (Vertical oscillation Y)
  ctx.beginPath();
  for (let x = startX; x <= endX; x += 3) {
    const ey = cy + Math.sin((x - startX) * 0.04 - time * 3) * 35;
    if (x === startX) ctx.moveTo(x, ey);
    else ctx.lineTo(x, ey);
  }
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Magnetic Field (Perspective Transverse oscillation Z)
  ctx.beginPath();
  for (let x = startX; x <= endX; x += 3) {
    const by = cy + Math.cos((x - startX) * 0.04 - time * 3) * 20;
    if (x === startX) ctx.moveTo(x, by);
    else ctx.lineTo(x, by);
  }
  ctx.strokeStyle = colors.highlight;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Legend
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.accent;
  ctx.fillText('E-Field (Vertical)', startX + 20, 25);
  ctx.fillStyle = colors.highlight;
  ctx.fillText('B-Field (Transverse)', startX + 160, 25);

  drawArrow(ctx, endX - 40, cy - 30, endX, cy - 30, colors.emerald, 2, 6, 'c⃗ (Light Speed)');
};

// ==========================================
// 18. WAVE EQUATION (wave_equation)
// Harmonic traveling wave showing wavelength λ, frequency f, and velocity v = fλ
// ==========================================
export const renderWaveEquation: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cy = height / 2;

  const lambda = Math.min(180, Math.max(70, (inputs.lambda || 6e-7) * 2e8 + 90));
  const f = Math.max(0.5, (inputs.f || 5e14) / 2e14);

  // Traveling wave
  ctx.beginPath();
  for (let x = 20; x <= width - 20; x += 2) {
    const y = cy + Math.sin((x * Math.PI * 2) / lambda - time * f * 4) * 35;
    if (x === 20) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Wavelength Marker λ
  const markX1 = width * 0.25;
  const markX2 = markX1 + lambda;
  ctx.beginPath();
  ctx.moveTo(markX1, cy - 45);
  ctx.lineTo(markX2, cy - 45);
  ctx.strokeStyle = colors.emerald;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.emerald;
  ctx.textAlign = 'center';
  ctx.fillText(`λ = ${lambda.toFixed(0)}px`, (markX1 + markX2) / 2, cy - 52);

  // Velocity arrow
  drawArrow(ctx, width * 0.5, cy + 50, width * 0.5 + 40, cy + 50, colors.highlight, 2, 6, 'v = fλ');
};

// ==========================================
// 19. THIN LENS FORMULA (lens_formula)
// Optical ray tracing with convex lens, object u, focal points F1/F2, and inverted real image v
// ==========================================
export const renderLensFormula: FormulaRenderer = (rc) => {
  const { ctx, width, height, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  // Principal Axis
  ctx.beginPath();
  ctx.moveTo(20, cy);
  ctx.lineTo(width - 20, cy);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Convex Lens
  ctx.beginPath();
  ctx.ellipse(cx, cy, 8, height * 0.38, 0, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.15)' : 'rgba(2, 132, 199, 0.12)';
  ctx.fill();
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Focal Points F1 and F2
  const f = Math.min(width * 0.22, 60);
  const f1x = cx - f;
  const f2x = cx + f;

  [f1x, f2x].forEach((fx, idx) => {
    ctx.beginPath();
    ctx.arc(fx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = colors.emerald;
    ctx.fill();
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText(idx === 0 ? 'F₁' : 'F₂', fx, cy + 14);
  });

  // Object Arrow at distance u
  const u = Math.min(width * 0.4, f * 1.8);
  const ox = cx - u;
  const oh = 32; // object height
  drawArrow(ctx, ox, cy, ox, cy - oh, colors.highlight, 2.5, 7, 'Object');

  // Real Inverted Image at distance v: 1/v = 1/f - 1/u
  const v = (f * u) / (u - f);
  const ix = cx + Math.min(width * 0.42, v);
  const ih = (oh * v) / u; // magnified height
  drawArrow(ctx, ix, cy, ix, cy + ih, colors.amber, 2.5, 7, 'Image');

  // Ray 1: Parallel to axis, then through F2
  ctx.beginPath();
  ctx.moveTo(ox, cy - oh);
  ctx.lineTo(cx, cy - oh);
  ctx.lineTo(ix, cy + ih);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.8)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Ray 2: Through optical center (undeviated)
  ctx.beginPath();
  ctx.moveTo(ox, cy - oh);
  ctx.lineTo(cx, cy);
  ctx.lineTo(ix, cy + ih);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.8)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
};

// ==========================================
// 20. LENS MAKER'S FORMULA (lens_makers)
// Curved spherical surfaces R1, R2 with refraction index μ and converging focal point
// ==========================================
export const renderLensMakers: FormulaRenderer = (rc) => {
  const { ctx, width, height, isDark, colors } = rc;
  const cx = width * 0.4;
  const cy = height / 2;

  // Lens Cross-Section with radii R1 and R2
  const lensR = 60;
  ctx.beginPath();
  ctx.arc(cx - 30, cy, lensR, -Math.PI / 4, Math.PI / 4);
  ctx.arc(cx + 30, cy, lensR, (3 * Math.PI) / 4, (5 * Math.PI) / 4);
  ctx.closePath();
  ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(2, 132, 199, 0.14)';
  ctx.fill();
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Incoming parallel rays
  const rays = [-22, 0, 22];
  const fx = cx + 110;

  rays.forEach((offset) => {
    ctx.beginPath();
    ctx.moveTo(30, cy + offset);
    ctx.lineTo(cx, cy + offset);
    ctx.lineTo(fx, cy);
    ctx.strokeStyle = colors.amber;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  });

  // Focal point F
  ctx.beginPath();
  ctx.arc(fx, cy, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = colors.emerald;
  ctx.fill();
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.emerald;
  ctx.textAlign = 'center';
  ctx.fillText('Focus F', fx, cy + 16);

  ctx.fillStyle = colors.text;
  ctx.fillText('1/f = (μ - 1)(1/R₁ - 1/R₂)', width / 2, height - 12);
};

// ==========================================
// 21. YOUNG'S DOUBLE SLIT (ydse_fringe)
// Two coherent slits d, screen distance D, wavefront interference and bright/dark fringes
// ==========================================
export const renderYdseFringe: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const slitX = width * 0.28;
  const screenX = width * 0.82;
  const d = 36; // slit separation

  const s1y = cy - d / 2;
  const s2y = cy + d / 2;

  // Double Slit Barrier
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(slitX, 20);
  ctx.lineTo(slitX, s1y - 4);
  ctx.moveTo(slitX, s1y + 4);
  ctx.lineTo(slitX, s2y - 4);
  ctx.moveTo(slitX, s2y + 4);
  ctx.lineTo(slitX, height - 20);
  ctx.stroke();

  // Circular Interfering Wavefronts from S1 and S2
  for (let w = 1; w <= 5; w++) {
    const waveR = ((time * 30 + w * 22) % (screenX - slitX));
    ctx.beginPath();
    ctx.arc(slitX, s1y, waveR, -Math.PI / 3, Math.PI / 3);
    ctx.arc(slitX, s2y, waveR, -Math.PI / 3, Math.PI / 3);
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Target Screen with Interference Fringes
  ctx.lineWidth = 2;
  ctx.strokeStyle = colors.subtle;
  ctx.beginPath();
  ctx.moveTo(screenX, 20);
  ctx.lineTo(screenX, height - 20);
  ctx.stroke();

  // Fringe intensity pattern on screen
  const fringeCount = 7;
  const fringeW = 14;
  for (let f = -3; f <= 3; f++) {
    const fy = cy + f * fringeW;
    const isBright = f % 2 === 0;
    const alpha = isBright ? 0.9 - Math.abs(f) * 0.15 : 0.08;

    ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
    ctx.fillRect(screenX + 4, fy - fringeW / 2, 22, fringeW);
  }

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.accent;
  ctx.fillText('Fringe Width β = λD/d', cx, height - 10);
};

// ==========================================
// 22. PHOTOELECTRIC EFFECT (photoelectric)
// High energy photons striking metal surface, releasing photoelectrons with kinetic energy
// ==========================================
export const renderPhotoelectric: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  // Target Metal Plate
  const plateX = cx - 20;
  ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
  ctx.fillRect(plateX, cy - 50, 16, 100);
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(plateX, cy - 50, 16, 100);

  ctx.font = '9px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.text;
  ctx.textAlign = 'center';
  ctx.fillText('Metal (Φ)', plateX + 8, cy + 65);

  // Incoming Photons (Wavy light packets)
  for (let p = 0; p < 3; p++) {
    const prog = ((time * 0.8 + p * 0.33) % 1);
    const startX = 30;
    const px = startX + prog * (plateX - startX);
    const py = cy - 35 + p * 25 + Math.sin(prog * 15) * 5;

    ctx.beginPath();
    ctx.arc(px, py, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = colors.amber;
    ctx.fill();

    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.amber;
    ctx.fillText('hν', px - 8, py - 6);
  }

  // Ejected Photoelectrons (Moving right)
  for (let e = 0; e < 3; e++) {
    const prog = ((time * 1.2 + e * 0.33) % 1);
    const ex = plateX + 16 + prog * (width - plateX - 40);
    const ey = cy - 30 + e * 25 - prog * 15;

    ctx.beginPath();
    ctx.arc(ex, ey, 3, 0, Math.PI * 2);
    ctx.fillStyle = colors.highlight;
    ctx.fill();

    drawArrow(ctx, ex, ey, ex + 10, ey - 2, colors.highlight, 1, 3);
  }

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.highlight;
  ctx.fillText('K_max = hf - Φ', cx, height - 10);
};

// ==========================================
// 23. BOHR ATOM ORBIT ENERGY (bohr_energy)
// Hydrogen atom nucleus with Bohr circular quantum orbits (n=1,2,3,4) & quantum jumps
// ==========================================
export const renderBohrEnergy: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, inputs, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const targetN = inputs.n !== undefined ? Math.min(4, Math.max(1, Math.round(inputs.n))) : 2;

  // Nucleus (+e)
  ctx.beginPath();
  ctx.arc(cx, cy, 9, 0, Math.PI * 2);
  ctx.fillStyle = colors.highlight;
  ctx.fill();
  ctx.font = 'bold 9px "JetBrains Mono", monospace';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('+Ze', cx, cy);

  // Quantum Orbits n = 1, 2, 3, 4
  const orbits = [28, 48, 70, 95];
  orbits.forEach((r, idx) => {
    const nLevel = idx + 1;
    const isSelected = nLevel === targetN;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = isSelected ? colors.emerald : (isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)');
    ctx.lineWidth = isSelected ? 2 : 1;
    ctx.stroke();

    // Orbit label
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = isSelected ? colors.emerald : colors.subtle;
    ctx.fillText(`n=${nLevel}`, cx + r + 12, cy);
  });

  // Orbiting Electron on active level
  const activeR = orbits[targetN - 1];
  const eAngle = time * (3.5 / targetN);
  const ex = cx + Math.cos(eAngle) * activeR;
  const ey = cy + Math.sin(eAngle) * activeR;

  ctx.beginPath();
  ctx.arc(ex, ey, 4, 0, Math.PI * 2);
  ctx.fillStyle = colors.accent;
  ctx.fill();

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.accent;
  ctx.fillText(`E_${targetN} = ${(-13.6 / (targetN * targetN)).toFixed(2)} eV`, cx, height - 10);
};

// ==========================================
// 24. RADIOACTIVE DECAY (radioactive_decay)
// Lattice of radioactive nuclei decaying exponentially N(t) = N0 e^(-λt) with live curve
// ==========================================
export const renderRadioactiveDecay: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width * 0.35;
  const cy = height / 2;

  // Sample Nuclei Grid
  const cols = 6;
  const rows = 5;
  const decayCycle = (time * 0.3) % 4; // 0 to 4 time units
  const lambda = 0.693; // half life = 1s

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = cx - 60 + c * 24;
      const ny = cy - 50 + r * 24;
      const nucleusId = r * cols + c;
      const decayThreshold = (nucleusId * 0.13) % 3;
      const hasDecayed = decayCycle > decayThreshold;

      ctx.beginPath();
      ctx.arc(nx, ny, 5, 0, Math.PI * 2);
      ctx.fillStyle = hasDecayed ? (isDark ? '#475569' : '#cbd5e1') : colors.highlight;
      ctx.fill();
    }
  }

  // Exponential Decay Graph on Right
  const gx = width * 0.68;
  const gw = width * 0.25;
  const gh = 70;

  // Graph Axes
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(gx, cy - gh / 2);
  ctx.lineTo(gx, cy + gh / 2);
  ctx.lineTo(gx + gw, cy + gh / 2);
  ctx.stroke();

  // Decay curve N = N0 e^(-λt)
  ctx.beginPath();
  for (let x = 0; x <= gw; x += 2) {
    const tNorm = (x / gw) * 3;
    const yVal = Math.exp(-lambda * tNorm);
    const plotY = cy + gh / 2 - yVal * (gh - 10);
    if (x === 0) ctx.moveTo(gx + x, plotY);
    else ctx.lineTo(gx + x, plotY);
  }
  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.accent;
  ctx.textAlign = 'center';
  ctx.fillText('N = N₀ e^(-λt)', width * 0.55, height - 10);
};

// ==========================================
// 25. SEMICONDUCTOR CURRENT (semiconductor_current)
// Simultaneous drift of electrons I_e (towards +) and holes I_h (towards -) summing to total current
// ==========================================
export const renderSemiconductorCurrent: FormulaRenderer = (rc) => {
  const { ctx, width, height, time, isDark, colors } = rc;
  const cx = width / 2;
  const cy = height / 2;

  const w = width * 0.72;
  const h = height * 0.52;

  // Semiconductor Crystal Boundary
  ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(2, 132, 199, 0.06)';
  ctx.strokeStyle = colors.subtle;
  ctx.lineWidth = 1.5;
  ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);

  // Conduction Band (Top): Drifting Electrons (Negative, moving left to right)
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.accent;
  ctx.textAlign = 'left';
  ctx.fillText('Conduction Band (Electrons I_e ➔)', cx - w / 2 + 10, cy - h / 2 + 18);

  for (let e = 0; e < 6; e++) {
    const prog = ((time * 0.6 + e * 0.16) % 1);
    const ex = cx - w / 2 + 20 + prog * (w - 40);
    const ey = cy - h / 2 + 35;
    ctx.beginPath();
    ctx.arc(ex, ey, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = colors.accent;
    ctx.fill();
  }

  // Valence Band (Bottom): Drifting Holes (Positive, moving right to left)
  ctx.fillStyle = colors.highlight;
  ctx.fillText('Valence Band (Holes I_h ➔)', cx - w / 2 + 10, cy + 12);

  for (let hIdx = 0; hIdx < 6; hIdx++) {
    const prog = ((time * 0.4 + hIdx * 0.16) % 1);
    const hx = cx - w / 2 + 20 + prog * (w - 40);
    const hy = cy + 30;
    ctx.beginPath();
    ctx.arc(hx, hy, 4, 0, Math.PI * 2);
    ctx.strokeStyle = colors.highlight;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Total Current Equation
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.fillStyle = colors.emerald;
  ctx.textAlign = 'center';
  ctx.fillText('Total Current: I = I_e + I_h', cx, height - 10);
};

// ==========================================
// MASTER REGISTRY MAP
// Maps any formula ID or visualization ID to its exact scientific renderer
// ==========================================
export const formulaRenderers: Record<string, FormulaRenderer> = {
  // Direct Visualization IDs
  coulombs_law: renderCoulombsLaw,
  electric_field_point: renderElectricFieldPoint,
  dipole_axial: renderDipoleAxial,
  gauss_law: renderGaussLaw,
  capacitance: renderCapacitance,
  capacitor_energy: renderCapacitorEnergy,
  ohms_law: renderOhmsLaw,
  power_electric: renderPowerElectric,
  resistivity: renderResistivity,
  drift_velocity: renderDriftVelocity,
  wheatstone: renderWheatstone,
  biot_savart: renderBiotSavart,
  magnetic_force_charge: renderMagneticForceCharge,
  force_between_wires: renderForceBetweenWires,
  faradays_law: renderFaradaysLaw,
  ac_rms_current: renderAcRmsCurrent,
  speed_of_light_em: renderSpeedOfLightEm,
  wave_equation: renderWaveEquation,
  lens_formula: renderLensFormula,
  lens_makers: renderLensMakers,
  ydse_fringe: renderYdseFringe,
  photoelectric: renderPhotoelectric,
  bohr_energy: renderBohrEnergy,
  radioactive_decay: renderRadioactiveDecay,
  semiconductor_current: renderSemiconductorCurrent,

  // Direct Formula IDs from CISCE Curriculum
  dipole_axial_field: renderDipoleAxial,
  dipole_equatorial_field: renderDipoleAxial,
  dipole_torque: renderDipoleAxial,
  gauss_straight_wire: renderGaussLaw,
  capacitance_dielectric_slab: renderCapacitance,
  resistance_resistivity: renderResistivity,
  biot_savart_loop_axis: renderBiotSavart,
  force_parallel_wires: renderForceBetweenWires,
  motional_emf: renderFaradaysLaw,
  lcr_resonant_frequency: renderAcRmsCurrent,
  lens_makers_formula: renderLensMakers,
  prism_refraction: renderLensFormula,
  ydse_fringe_width: renderYdseFringe,
  photoelectric_equation: renderPhotoelectric,
  de_broglie_wavelength: renderWaveEquation,
  bohr_radius_energy: renderBohrEnergy,
  semiconductor_conductivity: renderSemiconductorCurrent,
};
