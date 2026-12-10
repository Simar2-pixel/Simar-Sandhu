const fs = require('fs');

const content = `import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface FormulaVisualizationProps {
  formulaId: string;
  visualizationId?: string;
  inputs?: { [symbol: string]: string };
}

// Utility to create clean gradients
function createGradient(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, colorStart: string, colorEnd: string) {
  const grad = ctx.createLinearGradient(x1, y1, x2, y2);
  grad.addColorStop(0, colorStart);
  grad.addColorStop(1, colorEnd);
  return grad;
}

// Utility to draw a premium vector arrow
function drawVector(ctx: CanvasRenderingContext2D, x: number, y: number, length: number, angle: number, color: string, label: string, valStr: string = '') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  
  // Line
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(length, 0);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();
  
  // Arrowhead
  ctx.beginPath();
  ctx.moveTo(length, 0);
  ctx.lineTo(length - 10, -5);
  ctx.lineTo(length - 10, 5);
  ctx.fillStyle = color;
  ctx.fill();
  
  // Label (always upright)
  ctx.rotate(-angle);
  ctx.fillStyle = color;
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText(label, Math.cos(angle)*length + 12, Math.sin(angle)*length);
  if (valStr) {
    ctx.font = '10px monospace';
    ctx.fillStyle = '#64748b'; // slate-500
    ctx.fillText(valStr, Math.cos(angle)*length + 12, Math.sin(angle)*length + 14);
  }
  ctx.restore();
}

export function FormulaVisualization({ formulaId, visualizationId, inputs = {} }: FormulaVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);
  
  // Smooth LERP state
  const targetInputsRef = useRef<{ [k: string]: number }>({});
  const currentInputsRef = useRef<{ [k: string]: number }>({});

  useEffect(() => {
    Object.keys(inputs).forEach(k => {
      targetInputsRef.current[k] = Number(inputs[k]) || 0;
      if (currentInputsRef.current[k] === undefined) {
        currentInputsRef.current[k] = targetInputsRef.current[k];
      }
    });
  }, [inputs]);

  const visualId = (() => {
    const id = visualizationId || formulaId;
    if (['electric_field_point', 'coulombs_law'].includes(id)) return 'charges';
    if (['gauss_law'].includes(id)) return 'gauss';
    if (['capacitance'].includes(id)) return 'capacitor';
    if (['ohms_law', 'power_electric', 'resistivity', 'drift_velocity'].includes(id)) return 'circuit';
    if (['biot_savart'].includes(id)) return 'wire_bfield';
    if (['magnetic_force_charge'].includes(id)) return 'lorentz';
    if (['faradays_law'].includes(id)) return 'emi';
    if (['ac_rms_current'].includes(id)) return 'ac_wave';
    if (['speed_of_light_em', 'wave_equation'].includes(id)) return 'em_wave';
    if (['lens_formula', 'mirror_formula'].includes(id)) return 'lens';
    if (['ydse_fringe'].includes(id)) return 'ydse';
    if (['photoelectric'].includes(id)) return 'photoelectric';
    if (['de_broglie'].includes(id)) return 'em_wave';
    if (['bohr_energy'].includes(id)) return 'bohr';
    if (['radioactive_decay'].includes(id)) return 'radioactive';
    if (['semiconductor_current'].includes(id)) return 'semiconductor';
    return 'charges';
  })();

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // LERP inputs for smooth transitions
    Object.keys(targetInputsRef.current).forEach(k => {
      const target = targetInputsRef.current[k];
      currentInputsRef.current[k] += (target - currentInputsRef.current[k]) * 0.1;
    });
    const i = currentInputsRef.current;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    
    // Subtle background grid
    ctx.strokeStyle = '#f1f5f9'; // slate-100
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y <= h; y += 40) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
    
    const t = timeRef.current * 0.05;
    const cx = w / 2;
    const cy = h / 2;

    if (visualId === 'charges') {
      const q1 = i['q1'] !== undefined ? i['q1'] : (i['q'] || 1);
      const q2 = i['q2'] !== undefined ? i['q2'] : -1;
      const r_raw = i['r'] !== undefined ? i['r'] : 1;
      const r = Math.max(0.2, Math.min(3, r_raw));
      
      const dist = (w * 0.25) * r;
      
      const drawCharge = (x: number, y: number, charge: number) => {
        const isPos = charge > 0;
        const color = isPos ? '#ef4444' : '#3b82f6';
        const grad = ctx.createRadialGradient(x-5, y-5, 2, x, y, 22);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.3, color);
        grad.addColorStop(1, isPos ? '#991b1b' : '#1e40af'); // darker shade
        
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.shadowColor = color;
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
        
        ctx.fillStyle = 'white';
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isPos ? '+' : '-', x, y+2);
      };

      if (formulaId === 'electric_field_point') {
        drawCharge(cx, cy, q1);
        
        // Field Lines (Smooth)
        ctx.strokeStyle = q1 > 0 ? '#fca5a5' : '#93c5fd';
        ctx.lineWidth = 1.5;
        for(let j=0; j<8; j++) {
          const angle = (j * Math.PI * 2) / 8 + (t * 0.05);
          const r0 = 28;
          const maxR = 150;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle)*r0, cy + Math.sin(angle)*r0);
          ctx.lineTo(cx + Math.cos(angle)*maxR, cy + Math.sin(angle)*maxR);
          ctx.stroke();
          
          // Flow particles
          const prog = ((t*2 + j*10) % 100) / 100;
          const pr = q1 > 0 ? r0 + prog*(maxR-r0) : maxR - prog*(maxR-r0);
          ctx.beginPath();
          ctx.arc(cx + Math.cos(angle)*pr, cy + Math.sin(angle)*pr, 3, 0, Math.PI*2);
          ctx.fillStyle = q1 > 0 ? '#ef4444' : '#3b82f6';
          ctx.fill();
        }
      } else {
        const x1 = cx - dist/2;
        const x2 = cx + dist/2;
        drawCharge(x1, cy, q1);
        drawCharge(x2, cy, q2);

        // Force vectors
        const attract = (q1 * q2) < 0;
        const fMag = Math.max(10, Math.min(80, 50 / (r*r)));
        
        drawVector(ctx, x1, cy - 35, fMag, attract ? 0 : Math.PI, '#10b981', 'F');
        drawVector(ctx, x2, cy - 35, fMag, attract ? Math.PI : 0, '#10b981', 'F');
        
        // Distance indicator
        ctx.beginPath();
        ctx.moveTo(x1, cy + 40);
        ctx.lineTo(x2, cy + 40);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '12px sans-serif';
        ctx.fillText(\`r = \${r_raw.toFixed(2)}m\`, cx, cy + 55);
      }
    } 
    else if (visualId === 'lorentz') {
      const v = i['v'] || 1;
      const b = i['B'] || 1;
      const q = i['q'] || 1;
      
      // Premium Magnetic Field dots (spatial grid)
      ctx.fillStyle = '#94a3b8';
      for(let x=20; x<w; x+=40) {
        for(let y=20; y<h; y+=40) {
          const s = b > 0 ? 3 : 0;
          ctx.beginPath();
          ctx.arc(x, y, 2 + s, 0, Math.PI*2);
          ctx.fill();
          if (b < 0) {
            // draw cross for negative B field
            ctx.lineWidth = 1; ctx.strokeStyle = '#94a3b8';
            ctx.moveTo(x-3, y-3); ctx.lineTo(x+3, y+3);
            ctx.moveTo(x+3, y-3); ctx.lineTo(x-3, y+3);
            ctx.stroke();
          } else {
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = '#94a3b8';
          }
        }
      }
      
      // Moving Charge
      const r = Math.max(20, Math.min(100, 40 * Math.abs(v)/(Math.abs(b*q) || 1)));
      const dir = (q * b > 0) ? -1 : 1;
      const qx = cx + Math.cos(t * dir)*r;
      const qy = cy + Math.sin(t * dir)*r;
      
      ctx.beginPath();
      ctx.arc(qx, qy, 10, 0, Math.PI*2);
      ctx.fillStyle = q > 0 ? '#ef4444' : '#3b82f6';
      ctx.fill();
      
      // V and F vectors
      drawVector(ctx, qx, qy, 40, t*dir + (dir > 0 ? Math.PI/2 : -Math.PI/2), '#3b82f6', 'v');
      drawVector(ctx, qx, qy, 40, t*dir + Math.PI, '#10b981', 'F');
      
    }
    else if (visualId === 'capacitor') {
      const dist = Math.max(0.5, Math.min(2, i['d'] || 1));
      const area = i['A'] || 1;
      const gap = 40 * dist;
      const pWidth = 100 * Math.max(0.5, Math.min(2, area));
      
      // Gradient plates
      ctx.fillStyle = createGradient(ctx, cx, cy-gap/2-12, cx, cy-gap/2, '#94a3b8', '#475569');
      ctx.beginPath(); ctx.roundRect(cx - pWidth/2, cy - gap/2 - 12, pWidth, 12, 4); ctx.fill();
      
      ctx.fillStyle = createGradient(ctx, cx, cy+gap/2, cx, cy+gap/2+12, '#475569', '#94a3b8');
      ctx.beginPath(); ctx.roundRect(cx - pWidth/2, cy + gap/2, pWidth, 12, 4); ctx.fill();
      
      // Field lines
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 2;
      const numLines = Math.floor(pWidth / 15);
      for(let j=0; j<=numLines; j++) {
        const lx = cx - pWidth/2 + j*(pWidth/numLines);
        ctx.beginPath();
        ctx.moveTo(lx, cy - gap/2);
        ctx.lineTo(lx, cy + gap/2);
        ctx.globalAlpha = 0.3 + Math.sin(t + j)*0.2;
        ctx.stroke();
      }
      ctx.globalAlpha = 1.0;
      
      ctx.fillStyle = '#ef4444'; ctx.font = '16px sans-serif';
      ctx.fillText('+', cx - pWidth/2 - 20, cy - gap/2 - 2);
      ctx.fillStyle = '#3b82f6';
      ctx.fillText('-', cx - pWidth/2 - 20, cy + gap/2 + 8);
    }
    else if (visualId === 'ydse') {
      const d = Math.max(0.2, Math.min(2, i['d'] || 1));
      const lambda = i['lambda'] || 500e-9;
      const wl = Math.max(0.5, Math.min(2, lambda * 2e6));
      
      // Screen
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(40, cy - 80, 10, 160);
      const slitDist = 30 * d;
      ctx.clearRect(40, cy - slitDist/2 - 3, 10, 6); // slit 1
      ctx.clearRect(40, cy + slitDist/2 - 3, 10, 6); // slit 2
      
      ctx.fillRect(w - 40, cy - 100, 10, 200); // viewing screen
      
      // Waves
      ctx.strokeStyle = '#3b82f6';
      ctx.globalAlpha = 0.15;
      const maxR = w - 80;
      for(let r=10; r<maxR; r+= 15*wl) {
        const rad = r + (t*15)% (15*wl);
        ctx.beginPath(); ctx.arc(45, cy - slitDist/2, rad, -Math.PI/2.5, Math.PI/2.5); ctx.stroke();
        ctx.beginPath(); ctx.arc(45, cy + slitDist/2, rad, -Math.PI/2.5, Math.PI/2.5); ctx.stroke();
      }
      ctx.globalAlpha = 1.0;
      
      // Interference pattern (intensity)
      for(let y=cy-90; y<cy+90; y+=2) {
        const dy = y - cy;
        const pathDiff = (dy * slitDist) / (w - 80);
        const intensity = Math.cos((Math.PI * pathDiff) / (15*wl)) ** 2;
        ctx.fillStyle = \`rgba(16, 185, 129, \${intensity * 0.9})\`;
        ctx.fillRect(w - 45, y, 20, 2);
      }
    }
    else if (visualId === 'lens') {
      const u = i['u'] || -30;
      const f = i['f'] || 15;
      const v = 1 / ((1/f) + (1/u));
      
      // Axis
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
      
      // Lens (clean SVG-like look)
      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy, 12, 70, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      
      const scale = 2.5; 
      const ox = cx + u * scale;
      const oy = cy - 40;
      
      // Object
      drawVector(ctx, ox, cy, 40, -Math.PI/2, '#ef4444', 'O');
      
      if (isFinite(v) && Math.abs(v) < 1000) {
        const ix = cx + v * scale;
        const mag = v / u;
        const iy = cy - 40 * mag;
        
        // Image
        drawVector(ctx, ix, cy, 40*Math.abs(mag), mag > 0 ? -Math.PI/2 : Math.PI/2, '#10b981', 'I');
        
        // Smooth Rays
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)'; ctx.lineWidth = 1.5;
        // Parallel ray
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(cx, oy); ctx.lineTo(ix, iy); ctx.stroke();
        // Optical center ray
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ix, iy); ctx.stroke();
      }
    }
    else {
      // Default / Placeholder fallback (clean animated circles)
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(t)*40, cy + Math.sin(t)*40, 15, 0, Math.PI*2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - Math.cos(t)*40, cy - Math.sin(t)*40, 15, 0, Math.PI*2);
      ctx.fill();
    }
  };

  useEffect(() => {
    const render = () => {
      if (isPlaying) {
        timeRef.current += 1;
        draw();
      }
      animationRef.current = requestAnimationFrame(render);
    };
    render();
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [formulaId, isPlaying]); // Only depend on these, let ref handle inputs

  // Draw once if paused but inputs change
  useEffect(() => { if (!isPlaying) draw(); }, [inputs]);

  return (
    <div className="relative w-full h-full min-h-[200px] flex items-center justify-center bg-white dark:bg-slate-900 rounded-xl overflow-hidden group">
      <canvas 
        ref={canvasRef} 
        width={500} 
        height={300} 
        className="w-full h-full object-contain"
      />
      <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur rounded-full text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors shadow-sm"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button 
          onClick={() => { timeRef.current = 0; if (!isPlaying) draw(); }}
          className="p-2 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur rounded-full text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors shadow-sm"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/components/FormulaVisualization.tsx', content);
