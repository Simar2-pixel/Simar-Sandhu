const fs = require('fs');

const content = `import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface FormulaVisualizationProps {
  formulaId: string;
  inputs?: { [symbol: string]: string };
}

export function FormulaVisualization({ formulaId, inputs = {} }: FormulaVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  // Group related visualizations
  const visualId = (() => {
    if (['electric_field_point', 'coulombs_law'].includes(formulaId)) return 'charges';
    if (['gauss_law'].includes(formulaId)) return 'gauss';
    if (['capacitance'].includes(formulaId)) return 'capacitor';
    if (['ohms_law', 'power_electric', 'resistivity'].includes(formulaId)) return 'circuit';
    if (['biot_savart'].includes(formulaId)) return 'wire_bfield';
    if (['magnetic_force_charge'].includes(formulaId)) return 'lorentz';
    if (['faradays_law'].includes(formulaId)) return 'emi';
    if (['ac_rms_current'].includes(formulaId)) return 'ac_wave';
    if (['speed_of_light_em', 'wave_equation'].includes(formulaId)) return 'em_wave';
    if (['lens_formula', 'mirror_formula'].includes(formulaId)) return 'lens';
    if (['ydse_fringe'].includes(formulaId)) return 'ydse';
    if (['photoelectric'].includes(formulaId)) return 'photoelectric';
    if (['de_broglie'].includes(formulaId)) return 'em_wave';
    if (['bohr_energy'].includes(formulaId)) return 'bohr';
    if (['radioactive_decay'].includes(formulaId)) return 'radioactive';
    if (['semiconductor_current'].includes(formulaId)) return 'semiconductor';
    
    return 'charges';
  })();

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    
    const t = timeRef.current * 0.05;
    const cx = w / 2;
    const cy = h / 2;

    if (visualId === 'charges') {
      const q1 = Number(inputs['q1'] || inputs['q']) || 1;
      const q2 = Number(inputs['q2']) || -1;
      const r = Math.max(0.5, Math.min(2, Number(inputs['r']) || 1));
      
      const dist = (w * 0.3) * r;
      
      const drawCharge = (x: number, y: number, isPos: boolean) => {
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fillStyle = isPos ? '#ef4444' : '#3b82f6';
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.font = '20px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isPos ? '+' : '-', x, y);
      };

      if (formulaId === 'electric_field_point') {
        drawCharge(cx, cy, q1 > 0);
        // Draw field lines radiating
        ctx.strokeStyle = q1 > 0 ? '#ef4444' : '#3b82f6';
        ctx.globalAlpha = 0.3;
        for(let i=0; i<8; i++) {
          const angle = (i * Math.PI * 2) / 8 + (t * 0.1);
          const r0 = 25;
          const r1 = 100 + Math.sin(t + i)*10;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle)*r0, cy + Math.sin(angle)*r0);
          ctx.lineTo(cx + Math.cos(angle)*r1, cy + Math.sin(angle)*r1);
          ctx.stroke();
          
          // arrows
          const ax = cx + Math.cos(angle)*(q1 > 0 ? r1 : r0);
          const ay = cy + Math.sin(angle)*(q1 > 0 ? r1 : r0);
          ctx.beginPath();
          ctx.arc(ax, ay, 3, 0, Math.PI*2);
          ctx.fill();
        }
        ctx.globalAlpha = 1.0;
      } else {
        const x1 = cx - dist/2;
        const x2 = cx + dist/2;
        drawCharge(x1, cy, q1 > 0);
        drawCharge(x2, cy, q2 > 0);

        // Force vectors
        const fMag = 40 + Math.sin(t)*5;
        const attract = (q1 > 0) !== (q2 > 0);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        
        ctx.beginPath();
        ctx.moveTo(x1, cy + 30);
        ctx.lineTo(x1 + (attract ? fMag : -fMag), cy + 30);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(x2, cy + 30);
        ctx.lineTo(x2 + (attract ? -fMag : fMag), cy + 30);
        ctx.stroke();
      }
    } 
    else if (visualId === 'gauss') {
      const q = Number(inputs['q_enc']) || 1;
      
      // Charge at center
      ctx.beginPath();
      ctx.arc(cx, cy, 15, 0, Math.PI*2);
      ctx.fillStyle = q > 0 ? '#ef4444' : '#3b82f6';
      ctx.fill();
      
      // Gaussian surface (pulsing)
      const rad = 80 + Math.sin(t * 2) * 5;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI*2);
      ctx.strokeStyle = '#10b981';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Flux lines
      ctx.strokeStyle = q > 0 ? '#ef4444' : '#3b82f6';
      ctx.globalAlpha = 0.5;
      for(let i=0; i<12; i++) {
        const angle = (i * Math.PI / 6);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle)*20, cy + Math.sin(angle)*20);
        ctx.lineTo(cx + Math.cos(angle)*(rad+20), cy + Math.sin(angle)*(rad+20));
        ctx.stroke();
      }
      ctx.globalAlpha = 1.0;
    }
    else if (visualId === 'capacitor') {
      const dist = Math.max(0.5, Math.min(2, Number(inputs['d']) || 1));
      const gap = 30 * dist;
      
      // Plates
      ctx.fillStyle = '#64748b';
      ctx.fillRect(cx - 60, cy - gap/2 - 10, 120, 10);
      ctx.fillRect(cx - 60, cy + gap/2, 120, 10);
      
      // Charges
      ctx.fillStyle = '#ef4444';
      ctx.font = '14px sans-serif';
      for(let i=0; i<5; i++) ctx.fillText('+', cx - 50 + i*25, cy - gap/2 - 2);
      ctx.fillStyle = '#3b82f6';
      for(let i=0; i<5; i++) ctx.fillText('-', cx - 50 + i*25, cy + gap/2 + 8);
      
      // Field lines
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.4 + Math.sin(t)*0.2;
      for(let i=0; i<5; i++) {
        ctx.beginPath();
        ctx.moveTo(cx - 50 + i*25, cy - gap/2);
        ctx.lineTo(cx - 50 + i*25, cy + gap/2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1.0;
    }
    else if (visualId === 'circuit') {
      const v = Number(inputs['V']) || 12;
      const r = Number(inputs['R']) || 6;
      const current = v / r;
      
      // Draw a simple circuit loop
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.strokeRect(cx - 80, cy - 50, 160, 100);
      
      // Battery
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(cx - 90, cy - 10, 20, 20);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(cx - 90, cy - 20, 20, 10);
      
      // Resistor
      ctx.beginPath();
      ctx.moveTo(cx - 30, cy - 50);
      for(let i=0; i<5; i++) {
        ctx.lineTo(cx - 20 + i*10, cy - 50 + (i%2===0?10:-10));
      }
      ctx.lineTo(cx + 30, cy - 50);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.stroke();
      
      // Flowing electrons
      const speed = Math.max(0.5, Math.min(5, current * 0.5));
      const pos = (timeRef.current * speed) % 520; // total perimeter
      
      let ex = 0, ey = 0;
      if (pos < 160) { ex = cx - 80 + pos; ey = cy + 50; }
      else if (pos < 260) { ex = cx + 80; ey = cy + 50 - (pos - 160); }
      else if (pos < 420) { ex = cx + 80 - (pos - 260); ey = cy - 50; }
      else { ex = cx - 80; ey = cy - 50 + (pos - 420); }
      
      ctx.beginPath();
      ctx.arc(ex, ey, 6, 0, Math.PI*2);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();
    }
    else if (visualId === 'wire_bfield') {
      // Wire
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx, 20);
      ctx.lineTo(cx, h - 20);
      ctx.stroke();
      
      // Current arrow
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy + 20);
      ctx.lineTo(cx + 10, cy + 20);
      ctx.lineTo(cx, cy - 10);
      ctx.fill();
      
      // B field concentric circles
      ctx.strokeStyle = '#10b981';
      ctx.globalAlpha = 0.5;
      for (let r=30; r<=90; r+=30) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r*0.4, 0, 0, Math.PI*2);
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        
        // Field arrows rotating
        const a = (t + r) % (Math.PI*2);
        const ax = cx + Math.cos(a)*r;
        const ay = cy + Math.sin(a)*r*0.4;
        ctx.beginPath();
        ctx.arc(ax, ay, 4, 0, Math.PI*2);
        ctx.fillStyle = '#10b981';
        ctx.fill();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1.0;
    }
    else if (visualId === 'lorentz') {
      // Magnetic field background (crosses)
      ctx.fillStyle = '#94a3b8';
      ctx.font = '16px sans-serif';
      for(let x=20; x<w; x+=40) {
        for(let y=20; y<h; y+=40) {
          ctx.fillText('x', x, y);
        }
      }
      
      // Charge moving in circle
      const r = 50;
      const qx = cx + Math.cos(t)*r;
      const qy = cy + Math.sin(t)*r;
      
      ctx.beginPath();
      ctx.arc(qx, qy, 12, 0, Math.PI*2);
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      
      // Velocity vector
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(qx, qy);
      ctx.lineTo(qx - Math.sin(t)*30, qy + Math.cos(t)*30);
      ctx.stroke();
      
      // Force vector
      ctx.strokeStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(qx, qy);
      ctx.lineTo(qx - Math.cos(t)*30, qy - Math.sin(t)*30);
      ctx.stroke();
    }
    else if (visualId === 'emi') {
      // Coil
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4;
      for (let i=0; i<5; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy + i*10 - 20, 50, 20, 0, 0, Math.PI*2);
        ctx.stroke();
      }
      
      // Magnet moving in and out
      const my = cy - 80 + Math.sin(t*2)*50;
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(cx - 20, my, 40, 30);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(cx - 20, my + 30, 40, 30);
      ctx.fillStyle = 'white';
      ctx.font = '12px sans-serif';
      ctx.fillText('N', cx, my + 15);
      ctx.fillText('S', cx, my + 45);
      
      // Galvanometer needle
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy + 60, 20, Math.PI, 0);
      ctx.stroke();
      
      const deflection = Math.cos(t*2) * 0.8;
      ctx.strokeStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(cx, cy + 60);
      ctx.lineTo(cx + Math.sin(deflection)*20, cy + 60 - Math.cos(deflection)*20);
      ctx.stroke();
    }
    else if (visualId === 'ac_wave') {
      ctx.strokeStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(20, cy);
      ctx.lineTo(w-20, cy);
      ctx.stroke();
      
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for(let x=0; x<w-40; x++) {
        const y = cy - Math.sin(x*0.05 - t)*40;
        if(x===0) ctx.moveTo(x+20, y);
        else ctx.lineTo(x+20, y);
      }
      ctx.stroke();
      
      // RMS line
      ctx.strokeStyle = '#ef4444';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(20, cy - 40*0.707);
      ctx.lineTo(w-20, cy - 40*0.707);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ef4444';
      ctx.font = '12px sans-serif';
      ctx.fillText('RMS', w-30, cy - 40*0.707 - 5);
    }
    else if (visualId === 'lens') {
      // Principal axis
      ctx.strokeStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(10, cy);
      ctx.lineTo(w-10, cy);
      ctx.stroke();
      
      // Lens
      ctx.strokeStyle = '#38bdf8';
      ctx.fillStyle = '#bae6fd';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 10, 60, 0, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
      
      const u = Number(inputs['u']) || -30;
      const f = Number(inputs['f']) || 15;
      const v = 1 / ((1/f) + (1/u));
      
      const scale = 2; // px per cm
      const ox = cx + u * scale;
      const oy = cy - 30;
      
      // Object arrow
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ox, cy);
      ctx.lineTo(ox, oy);
      ctx.moveTo(ox-5, oy+5);
      ctx.lineTo(ox, oy);
      ctx.lineTo(ox+5, oy+5);
      ctx.stroke();
      
      // Image arrow
      if (isFinite(v)) {
        const ix = cx + v * scale;
        const mag = v / u;
        const iy = cy - 30 * mag;
        
        ctx.strokeStyle = '#10b981';
        ctx.beginPath();
        ctx.moveTo(ix, cy);
        ctx.lineTo(ix, iy);
        ctx.moveTo(ix-5, iy+(mag>0?-5:5));
        ctx.lineTo(ix, iy);
        ctx.lineTo(ix+5, iy+(mag>0?-5:5));
        ctx.stroke();
        
        // Rays
        ctx.strokeStyle = '#fcd34d';
        ctx.lineWidth = 1.5;
        // Parallel ray
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(cx, oy);
        ctx.lineTo(ix, iy);
        ctx.stroke();
        // Optical center ray
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ix, iy);
        ctx.stroke();
      }
    }
    else if (visualId === 'ydse') {
      // Screen and slits
      ctx.fillStyle = '#334155';
      ctx.fillRect(40, cy - 60, 10, 120);
      ctx.clearRect(40, cy - 20, 10, 5); // slit 1
      ctx.clearRect(40, cy + 15, 10, 5); // slit 2
      
      ctx.fillRect(w - 40, cy - 80, 10, 160); // viewing screen
      
      // Waves spreading
      ctx.strokeStyle = '#3b82f6';
      ctx.globalAlpha = 0.2;
      for(let r=10; r<w-80; r+=15) {
        const rad = r + (t*10)%15;
        ctx.beginPath();
        ctx.arc(45, cy - 17, rad, -Math.PI/2, Math.PI/2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(45, cy + 17, rad, -Math.PI/2, Math.PI/2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1.0;
      
      // Fringes on screen
      for(let y=cy-70; y<cy+70; y+=20) {
        ctx.fillStyle = '#10b981';
        ctx.globalAlpha = 0.8 - Math.abs(cy - y)/100;
        ctx.fillRect(w - 45, y, 20, 10);
      }
      ctx.globalAlpha = 1.0;
    }
    else if (visualId === 'photoelectric') {
      // Metal surface
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(cx - 80, h - 30, 160, 30);
      
      // Photons (wavy lines)
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      const py = (t*30)%100;
      ctx.beginPath();
      for(let y=0; y<40; y+=2) {
        ctx.lineTo(cx - 40 + Math.sin(y*0.5)*5, py + y);
      }
      ctx.stroke();
      
      // Emitted electrons
      if (py > 60) {
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(cx - 20 + t%20, h - 30 - (py-60)*2, 4, 0, Math.PI*2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + 20 - t%15, h - 30 - (py-60)*2.5, 4, 0, Math.PI*2);
        ctx.fill();
      }
    }
    else if (visualId === 'bohr') {
      // Nucleus
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI*2);
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      
      // Orbits
      ctx.strokeStyle = '#94a3b8';
      ctx.setLineDash([4, 4]);
      for(let r=30; r<=90; r+=30) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI*2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      
      // Electron jumping
      const r = 60 + Math.sin(t)*30; // oscillates between n=2 and n=3
      const a = t*2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a)*r, cy + Math.sin(a)*r, 5, 0, Math.PI*2);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();
      
      // Photon emitted
      if (Math.sin(t) > 0.8) {
         ctx.strokeStyle = '#f59e0b';
         ctx.beginPath();
         ctx.moveTo(cx + r, cy);
         ctx.lineTo(cx + r + 20, cy - 20);
         ctx.stroke();
      }
    }
    else if (visualId === 'radioactive') {
      // Array of circles
      const rows = 5;
      const cols = 10;
      const decayProb = 0.01 * (timeRef.current%100);
      
      for(let r=0; r<rows; r++) {
        for(let c=0; c<cols; c++) {
          const isDecayed = Math.random() < decayProb/100;
          ctx.beginPath();
          ctx.arc(cx - 80 + c*18, cy - 35 + r*18, 6, 0, Math.PI*2);
          // Just use a pseudo-random stable check based on coords
          const stable = ((r*cols + c) * 13) % 100 > decayProb;
          ctx.fillStyle = stable ? '#ef4444' : '#94a3b8';
          ctx.fill();
        }
      }
    }
    else if (visualId === 'semiconductor') {
      // Energy bands
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(cx - 50, cy + 20, 100, 30); // valence band
      ctx.fillStyle = '#fcd34d';
      ctx.fillRect(cx - 50, cy - 50, 100, 30); // conduction band
      
      ctx.fillStyle = 'white';
      ctx.font = '10px sans-serif';
      ctx.fillText('Valence', cx, cy + 35);
      ctx.fillText('Conduction', cx, cy - 35);
      
      // Electrons and holes moving
      const py = cy + 15 - Math.max(0, Math.sin(t)*70);
      if (py < cy - 20) {
        // electron in conduction band
        ctx.beginPath();
        ctx.arc(cx - 20 + t%40, py, 4, 0, Math.PI*2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        // hole left behind
        ctx.beginPath();
        ctx.arc(cx - 20, cy + 25, 4, 0, Math.PI*2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.stroke();
      }
    }
    else {
      // em_wave
      ctx.strokeStyle = '#ef4444'; // E field
      ctx.beginPath();
      for(let x=20; x<w-20; x++) {
        const y = cy - Math.sin(x*0.1 - t)*30;
        if(x===20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      
      ctx.strokeStyle = '#3b82f6'; // B field (isometric)
      ctx.beginPath();
      for(let x=20; x<w-20; x++) {
        const y = cy + Math.sin(x*0.1 - t)*15;
        if(x===20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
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
  }, [formulaId, isPlaying, inputs]);

  // Initial draw
  useEffect(() => { draw(); }, [formulaId, inputs]);

  return (
    <div className="relative w-full h-full min-h-[200px] flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden group">
      <canvas 
        ref={canvasRef} 
        width={400} 
        height={250} 
        className="w-full h-full object-contain"
      />
      <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-full text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors shadow-sm"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button 
          onClick={() => { timeRef.current = 0; if (!isPlaying) draw(); }}
          className="p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-full text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors shadow-sm"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/components/FormulaVisualization.tsx', content);
