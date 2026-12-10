import React, { useRef, useEffect } from 'react';

export type WireframeShape = 
  | 'cylinder' 
  | 'torus' 
  | 'prism' 
  | 'sphere' 
  | 'coil' 
  | 'orbital' 
  | 'atom' 
  | 'lens' 
  | 'field_loops';

interface WireframeObjectProps {
  shape?: WireframeShape;
  size?: number;
  className?: string;
  color?: string;
  glow?: boolean;
}

export default function WireframeObject({
  shape = 'cylinder',
  size = 260,
  className = '',
  color,
  glow = true
}: WireframeObjectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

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
      mouseRef.current.targetX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseRef.current.targetY = (e.clientY - rect.top) / rect.height - 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const render = () => {
      time += 0.014;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const cx = w / 2;
      const cy = h / 2;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains('dark') || true;
      const strokeColor = color || (isDark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(2, 132, 199, 0.85)');
      const subColor = isDark ? 'rgba(96, 165, 250, 0.3)' : 'rgba(37, 99, 235, 0.25)';
      const accentColor = isDark ? '#38bdf8' : '#0284c7';

      // Multi-axis rotation with different periodic frequencies for genuine 3D feel
      const rotX = -0.35 + mouseRef.current.y * 0.5 + Math.sin(time * 0.4) * 0.12;
      const rotY = time * 0.35 + mouseRef.current.x * 0.6;
      const rotZ = Math.cos(time * 0.25) * 0.08;
      const fov = 380;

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
        const z2 = y0 * sinX + z1 * cosX + 420;

        const scale = fov / Math.max(1, z2);
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2,
          scale,
          intensity: Math.max(0.2, Math.min(1.2, 1 - (z2 - 300) / 400))
        };
      };

      ctx.lineWidth = 1.2;

      // 1. CYLINDER / TECHNICAL SOLENOID
      if (shape === 'cylinder') {
        const radius = size * 0.32;
        const len = size * 0.55;
        const rings = 8;
        const segments = 24;

        for (let r = 0; r < rings; r++) {
          const y = -len / 2 + (r / (rings - 1)) * len;
          ctx.beginPath();
          for (let s = 0; s <= segments; s++) {
            const angle = (s / segments) * Math.PI * 2;
            const pt = project(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
            if (s === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = r === 0 || r === rings - 1 ? strokeColor : subColor;
          ctx.stroke();
        }

        // Longitudinal ribs
        for (let rib = 0; rib < 8; rib++) {
          const angle = (rib / 8) * Math.PI * 2;
          ctx.beginPath();
          const p1 = project(Math.cos(angle) * radius, -len / 2, Math.sin(angle) * radius);
          const p2 = project(Math.cos(angle) * radius, len / 2, Math.sin(angle) * radius);
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = subColor;
          ctx.stroke();
        }
      }

      // 2. HELICAL COIL
      else if (shape === 'coil') {
        const radius = size * 0.3;
        const len = size * 0.6;
        const turns = 6;
        const totalPoints = 140;

        ctx.beginPath();
        for (let i = 0; i <= totalPoints; i++) {
          const t = i / totalPoints;
          const angle = t * turns * Math.PI * 2;
          const y = -len / 2 + t * len;
          const pt = project(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // 3. TORUS / TOKAMAK FIELD
      else if (shape === 'torus') {
        const R = size * 0.32;
        const r = size * 0.14;
        const uSegs = 18;
        const vSegs = 14;

        for (let u = 0; u < uSegs; u++) {
          const uAngle = (u / uSegs) * Math.PI * 2;
          ctx.beginPath();
          for (let v = 0; v <= vSegs; v++) {
            const vAngle = (v / vSegs) * Math.PI * 2;
            const x = (R + r * Math.cos(vAngle)) * Math.cos(uAngle);
            const y = (R + r * Math.cos(vAngle)) * Math.sin(uAngle);
            const z = r * Math.sin(vAngle);
            const pt = project(x, z, y);
            if (v === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = u % 2 === 0 ? strokeColor : subColor;
          ctx.stroke();
        }
      }

      // 4. DISPERSIVE OPTICAL PRISM
      else if (shape === 'prism') {
        const h = size * 0.48;
        const r = size * 0.38;
        const angles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

        const topPoints = angles.map(a => project(Math.cos(a) * r, -h / 2, Math.sin(a) * r));
        const btmPoints = angles.map(a => project(Math.cos(a) * r, h / 2, Math.sin(a) * r));

        // Top triangle
        ctx.beginPath();
        ctx.moveTo(topPoints[0].x, topPoints[0].y);
        ctx.lineTo(topPoints[1].x, topPoints[1].y);
        ctx.lineTo(topPoints[2].x, topPoints[2].y);
        ctx.closePath();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Bottom triangle
        ctx.beginPath();
        ctx.moveTo(btmPoints[0].x, btmPoints[0].y);
        ctx.lineTo(btmPoints[1].x, btmPoints[1].y);
        ctx.lineTo(btmPoints[2].x, btmPoints[2].y);
        ctx.closePath();
        ctx.strokeStyle = strokeColor;
        ctx.stroke();

        // Vertical edges
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo(topPoints[i].x, topPoints[i].y);
          ctx.lineTo(btmPoints[i].x, btmPoints[i].y);
          ctx.strokeStyle = strokeColor;
          ctx.stroke();
        }

        // Refracted ray path inside prism
        const rayStart = project(-r * 1.5, 0, 0);
        const rayHit1 = project(-r * 0.4, 0, -r * 0.2);
        const rayHit2 = project(r * 0.4, 0, r * 0.2);
        const rayEnd = project(r * 1.6, 0, r * 0.8);

        ctx.beginPath();
        ctx.moveTo(rayStart.x, rayStart.y);
        ctx.lineTo(rayHit1.x, rayHit1.y);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(rayHit1.x, rayHit1.y);
        ctx.lineTo(rayHit2.x, rayHit2.y);
        ctx.strokeStyle = '#38bdf8';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(rayHit2.x, rayHit2.y);
        ctx.lineTo(rayEnd.x, rayEnd.y);
        ctx.strokeStyle = '#a855f7';
        ctx.stroke();
      }

      // 5. SPHERE / GEODESIC SHELL
      else if (shape === 'sphere') {
        const radius = size * 0.36;
        const latCount = 8;
        const lonCount = 12;

        // Latitudes
        for (let lat = 1; lat < latCount; lat++) {
          const theta = (lat / latCount) * Math.PI;
          const rLat = radius * Math.sin(theta);
          const y = radius * Math.cos(theta);

          ctx.beginPath();
          for (let s = 0; s <= 24; s++) {
            const phi = (s / 24) * Math.PI * 2;
            const pt = project(Math.cos(phi) * rLat, y, Math.sin(phi) * rLat);
            if (s === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = subColor;
          ctx.stroke();
        }

        // Longitudes
        for (let lon = 0; lon < lonCount; lon++) {
          const phi = (lon / lonCount) * Math.PI;
          ctx.beginPath();
          for (let s = 0; s <= 24; s++) {
            const theta = (s / 24) * Math.PI * 2;
            const pt = project(
              radius * Math.sin(theta) * Math.cos(phi),
              radius * Math.cos(theta),
              radius * Math.sin(theta) * Math.sin(phi)
            );
            if (s === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = lon % 2 === 0 ? strokeColor : subColor;
          ctx.stroke();
        }
      }

      // 6. QUANTUM ATOM / MULTI-PLANAR ORBITALS
      else if (shape === 'atom' || shape === 'orbital') {
        const radius = size * 0.38;
        const planes = 3;

        // Nucleus
        const centerPt = project(0, 0, 0);
        ctx.beginPath();
        ctx.arc(centerPt.x, centerPt.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();

        for (let p = 0; p < planes; p++) {
          const planeAngle = (p / planes) * Math.PI;
          ctx.beginPath();
          for (let s = 0; s <= 36; s++) {
            const theta = (s / 36) * Math.PI * 2;
            const localX = Math.cos(theta) * radius;
            const localY = Math.sin(theta) * radius * 0.35;
            
            // Rotate into plane
            const px = localX * Math.cos(planeAngle);
            const py = localY;
            const pz = localX * Math.sin(planeAngle);

            const pt = project(px, py, pz);
            if (s === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = strokeColor;
          ctx.stroke();

          // Electron on orbital
          const eTheta = time * (1.5 + p * 0.4) + p * 2;
          const ex = Math.cos(eTheta) * radius;
          const ey = Math.sin(eTheta) * radius * 0.35;
          const ePt = project(
            ex * Math.cos(planeAngle),
            ey,
            ex * Math.sin(planeAngle)
          );

          ctx.beginPath();
          ctx.arc(ePt.x, ePt.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.fill();
        }
      }

      // 7. BICONVEX LENS
      else if (shape === 'lens') {
        const r = size * 0.35;
        const thick = size * 0.12;

        // Front curve
        ctx.beginPath();
        for (let s = 0; s <= 24; s++) {
          const a = (s / 24) * Math.PI * 2;
          const pt = project(Math.cos(a) * r, Math.sin(a) * r, -thick / 2);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = strokeColor;
        ctx.stroke();

        // Back curve
        ctx.beginPath();
        for (let s = 0; s <= 24; s++) {
          const a = (s / 24) * Math.PI * 2;
          const pt = project(Math.cos(a) * r, Math.sin(a) * r, thick / 2);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = strokeColor;
        ctx.stroke();
      }

      // 8. MAGNETIC FIELD LOOPS
      else {
        const loopCount = 5;
        for (let l = 1; l <= loopCount; l++) {
          const rL = (l / loopCount) * (size * 0.38);
          ctx.beginPath();
          for (let s = 0; s <= 24; s++) {
            const a = (s / 24) * Math.PI * 2;
            const pt = project(Math.cos(a) * rL, 0, Math.sin(a) * rL);
            if (s === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = l === loopCount ? strokeColor : subColor;
          ctx.stroke();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [shape, size, color, glow]);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: `${size}px`, height: `${size}px` }}
        className="block pointer-events-none"
      />
    </div>
  );
}
