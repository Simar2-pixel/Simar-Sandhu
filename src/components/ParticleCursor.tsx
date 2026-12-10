import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxLife: number;
  life: number;
  color: string;
}

export default function ParticleCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    let mouse = { x: -100, y: -100, lastX: -100, lastY: -100, moving: false };
    let moveTimeout: number;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.moving = true;

      window.clearTimeout(moveTimeout);
      moveTimeout = window.setTimeout(() => {
        mouse.moving = false;
      }, 100);

      // Spawn subtle cosmic cyan particles along the trail
      const particleCount = Math.floor(Math.random() * 2) + 1;
      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.8 + 0.2;
        const colors = ['#4ed5e2', '#38bdf8', '#a5f3fc', '#ffffff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particles.push({
          x: mouse.x + (Math.random() - 0.5) * 6,
          y: mouse.y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3, // Slight upward drift
          size: Math.random() * 2 + 1,
          alpha: Math.random() * 0.6 + 0.4,
          maxLife: Math.random() * 25 + 20,
          life: 0,
          color,
        });
      }

      if (particles.length > 80) {
        particles.splice(0, particles.length - 80);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Automatically sleeps the code and frees resources when the browser tab goes into the background
    const handleVisibilityChange = () => {
      if (document.hidden) {
        particles = []; // Empties memory registers instantly
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const animate = () => {
      if (document.hidden) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        const currentAlpha = p.alpha * (1 - progress);

        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, currentAlpha);
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#4ed5e2';
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.clearTimeout(moveTimeout);
    };
  }, []);

  return (
    <canvas
      id="particle-cursor-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
}
