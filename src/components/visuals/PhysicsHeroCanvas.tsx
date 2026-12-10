import React, { useRef, useEffect } from 'react';

interface PhysicsHeroCanvasProps {
  className?: string;
}

export default function PhysicsHeroCanvas({ className = '' }: PhysicsHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef({ y: 0, targetY: 0 });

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

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    const handleScroll = () => {
      scrollRef.current.targetY = window.scrollY || window.pageYOffset;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Generate layered 3D particle field (background, midground, foreground)
    const particleCount = 140;
    const particles: {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      radius: number;
      hue: number;
      alpha: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 1200,
        y: (Math.random() - 0.5) * 800,
        z: Math.random() * 1000 - 500,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        vz: (Math.random() - 0.5) * 0.4,
        radius: 1 + Math.random() * 2.2,
        hue: 195 + Math.random() * 40,
        alpha: 0.2 + Math.random() * 0.6
      });
    }

    const render = () => {
      time += 0.012;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      // Smooth camera and interaction interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;
      scrollRef.current.y += (scrollRef.current.targetY - scrollRef.current.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains('dark') || true;
      const scrollOffset = scrollRef.current.y * 0.22;
      
      // Center position in viewport
      const cx = w * 0.5;
      const cy = h * 0.46 + scrollOffset;

      // Independent multi-axis rotations with different periodic time scales
      const rotY = time * 0.14 + mouseRef.current.x * 0.5;
      const rotX = -0.32 + mouseRef.current.y * 0.35 + (scrollRef.current.y * 0.0004);
      const rotZ = Math.sin(time * 0.08) * 0.1;
      const fov = 520;
      const camDist = 580;

      // 3D perspective projection function
      const project = (x: number, y: number, z: number) => {
        // Rotate Z
        const cosZ = Math.cos(rotZ);
        const sinZ = Math.sin(rotZ);
        const x0 = x * cosZ - y * sinZ;
        const y0 = x * sinZ + y * cosZ;

        // Rotate Y
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x1 = x0 * cosY + z * sinY;
        const z1 = -x0 * sinY + z * cosY;

        // Rotate X
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX + camDist;

        const scale = fov / Math.max(1, z2);
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2,
          scale,
          intensity: Math.max(0.1, Math.min(1.0, 1 - (z2 - 300) / 700))
        };
      };

      // ==========================================
      // LAYER 1: DEEP BACKGROUND ATMOSPHERIC RADIAL GLOW
      // ==========================================
      const bgGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.max(w, h) * 0.65);
      bgGrad.addColorStop(0, isDark ? 'rgba(14, 165, 233, 0.14)' : 'rgba(2, 132, 199, 0.08)');
      bgGrad.addColorStop(0.5, isDark ? 'rgba(30, 58, 138, 0.06)' : 'rgba(59, 130, 246, 0.04)');
      bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // ==========================================
      // LAYER 2: DISTANT FLOATING PARTICLES
      // ==========================================
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        if (p.x > 600) p.x = -600;
        if (p.x < -600) p.x = 600;
        if (p.y > 400) p.y = -400;
        if (p.y < -400) p.y = 400;
        if (p.z > 500) p.z = -500;
        if (p.z < -500) p.z = 500;

        const pt = project(p.x, p.y, p.z);
        if (pt.z > 50 && pt.x > 0 && pt.x < w && pt.y > 0 && pt.y < h) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, Math.max(0.5, p.radius * pt.scale), 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 90%, 65%, ${p.alpha * pt.intensity})`;
          ctx.fill();
        }
      });

      // ==========================================
      // LAYER 3: ENORMOUS 3D SCIENTIFIC WIREFRAME STRUCTURE
      // Spanning behind typography with nested orbital shells
      // ==========================================
      const outerRadius = Math.min(w, h) * 0.48;
      const numRings = 6;

      for (let r = 0; r < numRings; r++) {
        const ringFraction = (r + 1) / numRings;
        const ringRad = outerRadius * ringFraction;
        const ringSegments = 48;
        const tilt = (r / numRings) * Math.PI * 0.6;
        const ringSpeed = time * (0.05 + r * 0.02) * (r % 2 === 0 ? 1 : -1);

        ctx.beginPath();
        for (let s = 0; s <= ringSegments; s++) {
          const theta = (s / ringSegments) * Math.PI * 2 + ringSpeed;
          const x0 = Math.cos(theta) * ringRad;
          const y0 = Math.sin(theta) * ringRad * Math.sin(tilt);
          const z0 = Math.sin(theta) * ringRad * Math.cos(tilt);

          const pt = project(x0, y0, z0);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }

        const alpha = isDark ? 0.2 + ringFraction * 0.35 : 0.15 + ringFraction * 0.25;
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.lineWidth = r === numRings - 1 ? 1.8 : 1.0;
        ctx.stroke();

        // Orbital nodes on rings
        const nodeAngle = ringSpeed * 2.5 + r * 1.5;
        const nx = Math.cos(nodeAngle) * ringRad;
        const ny = Math.sin(nodeAngle) * ringRad * Math.sin(tilt);
        const nz = Math.sin(nodeAngle) * ringRad * Math.cos(tilt);
        const nodePt = project(nx, ny, nz);

        if (nodePt.z > 50) {
          ctx.beginPath();
          ctx.arc(nodePt.x, nodePt.y, 4 * nodePt.scale, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // 3D Dipole Field Curves connecting poles
      const fieldLines = 8;
      for (let f = 0; f < fieldLines; f++) {
        const fAngle = (f / fieldLines) * Math.PI * 2 + time * 0.08;
        const poleDist = outerRadius * 0.7;
        const poleY = outerRadius * 0.55;

        ctx.beginPath();
        const steps = 30;
        for (let st = 0; st <= steps; st++) {
          const t = st / steps; // 0 to 1
          const py = -poleY + t * (2 * poleY);
          const bulge = Math.sin(t * Math.PI) * outerRadius * 0.6;
          const px = Math.cos(fAngle) * bulge;
          const pz = Math.sin(fAngle) * bulge;

          const pt = project(px, py, pz);
          if (st === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = `rgba(129, 140, 248, ${isDark ? 0.25 : 0.15})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Central Quantum Core Node
      const corePt = project(0, 0, 0);
      if (corePt.z > 50) {
        const coreGrad = ctx.createRadialGradient(corePt.x, corePt.y, 2, corePt.x, corePt.y, 24 * corePt.scale);
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.3, '#38bdf8');
        coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(corePt.x, corePt.y, 24 * corePt.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
}
