import React, { useRef, useEffect } from 'react';

interface PhysicsWorldVisualProps {
  chapterId: string;
  className?: string;
  interactive?: boolean;
}

export default function PhysicsWorldVisual({ chapterId, className = '', interactive = true }: PhysicsWorldVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      time += 0.02;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains('dark');
      const accent = isDark ? '#38bdf8' : '#0284c7';
      const secondary = isDark ? '#818cf8' : '#4f46e5';
      const highlight = isDark ? '#f43f5e' : '#e11d48';

      // 01 ELECTROSTATICS: Dipole with curved field lines
      if (chapterId === 'electrostatics') {
        const d = Math.min(w * 0.28, 70);
        const q1x = cx - d;
        const q2x = cx + d;

        // Draw field lines
        ctx.lineWidth = 1.2;
        const lines = 12;
        for (let j = 0; j < lines; j++) {
          const angle = (j / lines) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(q1x, cy);
          
          const cpY = cy + Math.sin(angle) * (w * 0.45);
          ctx.quadraticCurveTo(cx, cpY, q2x, cy);
          ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(2, 132, 199, 0.25)';
          ctx.stroke();

          // Flowing particle along line
          const prog = ((time * 0.5 + j * 0.1) % 1);
          const px = (1 - prog) * (1 - prog) * q1x + 2 * (1 - prog) * prog * cx + prog * prog * q2x;
          const py = (1 - prog) * (1 - prog) * cy + 2 * (1 - prog) * prog * cpY + prog * prog * cy;
          
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? '#7dd3fc' : '#0284c7';
          ctx.fill();
        }

        // Charges (+ and -)
        ctx.beginPath();
        ctx.arc(q1x, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = highlight;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(q2x, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
      }

      // 02 CURRENT ELECTRICITY: Conductor lattice & electron drift
      else if (chapterId === 'current_electricity') {
        // Conductor boundary
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.rect(cx - w * 0.38, cy - 35, w * 0.76, 70);
        ctx.stroke();

        // Fixed ions
        const cols = 7;
        const rows = 3;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const ix = cx - w * 0.32 + (c / (cols - 1)) * (w * 0.64);
            const iy = cy - 20 + r * 20;
            ctx.beginPath();
            ctx.arc(ix, iy, 4, 0, Math.PI * 2);
            ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
            ctx.fill();
          }
        }

        // Drifting electrons
        for (let e = 0; e < 16; e++) {
          const ex = ((time * 40 + e * 28) % (w * 0.72)) + (cx - w * 0.36);
          const ey = cy + Math.sin(time * 3 + e * 1.5) * 22;
          ctx.beginPath();
          ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? '#38bdf8' : '#2563eb';
          ctx.fill();
        }
      }

      // 03 MAGNETIC EFFECTS: Solenoid magnetic loops
      else if (chapterId === 'magnetic_effects') {
        const coils = 8;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        for (let c = 0; c < coils; c++) {
          const coilX = cx - w * 0.3 + (c / (coils - 1)) * (w * 0.6);
          ctx.beginPath();
          ctx.ellipse(coilX, cy, 14, 38, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? `rgba(56, 189, 248, ${0.3 + (c % 2) * 0.4})` : `rgba(2, 132, 199, 0.4)`;
          ctx.stroke();
        }

        // Central B-field line
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.45, cy);
        ctx.lineTo(cx + w * 0.45, cy);
        ctx.strokeStyle = highlight;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Arrow indicator
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.45, cy);
        ctx.lineTo(cx + w * 0.45 - 10, cy - 5);
        ctx.lineTo(cx + w * 0.45 - 10, cy + 5);
        ctx.fillStyle = highlight;
        ctx.fill();
      }

      // 04 EMI & AC: Sinusoidal AC wave with coil interaction
      else if (chapterId === 'emi_ac') {
        ctx.beginPath();
        for (let x = 0; x < w; x += 2) {
          const y = cy + Math.sin((x * 0.04) - time * 3) * 28;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = secondary;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Phasor rotation on right
        const px = cx + w * 0.28;
        const py = cy;
        const pr = 25;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
        ctx.stroke();

        const pAngle = time * 3;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(pAngle) * pr, py + Math.sin(pAngle) * pr);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // 05 EM WAVES: 3D Orthogonal Electric & Magnetic Wavefronts
      else if (chapterId === 'em_waves') {
        // E-field (Vertical)
        ctx.beginPath();
        for (let x = 0; x < w; x += 3) {
          const ey = cy + Math.sin(x * 0.035 - time * 2) * 32;
          if (x === 0) ctx.moveTo(x, ey);
          else ctx.lineTo(x, ey);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        // B-field (Perspective Depth / Transverse)
        ctx.beginPath();
        for (let x = 0; x < w; x += 3) {
          const by = cy + Math.cos(x * 0.035 - time * 2) * 18;
          if (x === 0) ctx.moveTo(x, by);
          else ctx.lineTo(x, by);
        }
        ctx.strokeStyle = highlight;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // 06 OPTICS: Lens refraction & ray tracing
      else if (chapterId === 'optics') {
        // Lens profile
        ctx.beginPath();
        ctx.ellipse(cx, cy, 8, 48, 0, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(2, 132, 199, 0.15)';
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Rays from object through focal point
        const ox = cx - w * 0.35;
        const oy = cy - 30;
        const fx = cx + w * 0.22;

        ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
        ctx.lineWidth = 1.5;

        // Parallel ray
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(cx, oy);
        ctx.lineTo(fx, cy);
        ctx.lineTo(cx + w * 0.38, cy + (cy - oy));
        ctx.stroke();

        // Center ray
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + w * 0.38, cy + (cy - oy));
        ctx.stroke();
      }

      // 07 DUAL NATURE: Photon waves & ejected electrons
      else if (chapterId === 'dual_nature') {
        // Target Metal Plate
        ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.fillRect(cx - 8, cy - 40, 16, 80);

        // Incident photon stream
        const pProg = (time * 1.5) % 1;
        const photonX = (cx - w * 0.4) + pProg * (w * 0.38);
        const photonY = cy - 25 + Math.sin(photonX * 0.15) * 8;

        ctx.beginPath();
        ctx.arc(photonX, photonY, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Ejected electron
        const eProg = (time * 2.2) % 1;
        const electronX = cx + 8 + eProg * (w * 0.38);
        const electronY = cy - 20 - eProg * 25;

        ctx.beginPath();
        ctx.arc(electronX, electronY, 3, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
      }

      // 08 ATOMS & NUCLEI: Bohr Atomic model with quantum jumps
      else if (chapterId === 'atoms_nuclei') {
        // Nucleus
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fillStyle = highlight;
        ctx.fill();

        // Orbits (n=1, n=2, n=3)
        const orbits = [25, 45, 65];
        orbits.forEach((r, idx) => {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
          ctx.stroke();

          // Orbiting electron
          const eAngle = time * (3 / (idx + 1));
          const ex = cx + Math.cos(eAngle) * r;
          const ey = cy + Math.sin(eAngle) * r;

          ctx.beginPath();
          ctx.arc(ex, ey, 3, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
        });
      }

      // 09 ELECTRONIC DEVICES: Semiconductor PN Junction energy band
      else if (chapterId === 'electronic_devices') {
        // P-region & N-region
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)';
        ctx.strokeRect(cx - w * 0.32, cy - 35, w * 0.64, 70);

        // Depletion barrier
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.15)' : 'rgba(2, 132, 199, 0.1)';
        ctx.fillRect(cx - 15, cy - 35, 30, 70);

        // Holes (circles) on left
        for (let hIdx = 0; hIdx < 6; hIdx++) {
          const hx = cx - w * 0.22 + (hIdx % 3) * 16;
          const hy = cy - 15 + Math.floor(hIdx / 3) * 30;
          ctx.beginPath();
          ctx.arc(hx, hy, 4, 0, Math.PI * 2);
          ctx.strokeStyle = highlight;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Electrons (dots) on right
        for (let eIdx = 0; eIdx < 6; eIdx++) {
          const ex = cx + w * 0.12 + (eIdx % 3) * 16;
          const ey = cy - 15 + Math.floor(eIdx / 3) * 30;
          ctx.beginPath();
          ctx.arc(ex, ey, 3, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [chapterId]);

  return (
    <div className={`relative w-full h-full min-h-[160px] flex items-center justify-center overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
    </div>
  );
}
