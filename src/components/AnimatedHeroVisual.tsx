import React, { useRef, useEffect } from 'react';

export default function AnimatedHeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const particles: { x: number, y: number, r: number, a: number, v: number }[] = [];
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        a: Math.random() * Math.PI * 2,
        v: Math.random() * 0.5 + 0.2
      });
    }

    const draw = () => {
      time += 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Draw subtle orbital paths
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)';
      ctx.lineWidth = 1;
      for (let r = 50; r < Math.max(cx, cy) * 1.5; r += 80) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * 0.6, time * 0.1, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw moving particles
      particles.forEach((p, i) => {
        // Flow field effect based on distance to center
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);
        
        // Orbital motion + slight outward drift
        p.x += Math.cos(angle + Math.PI/2) * p.v * (100 / (dist + 50)) + Math.cos(p.a) * 0.5;
        p.y += Math.sin(angle + Math.PI/2) * p.v * (100 / (dist + 50)) * 0.6 + Math.sin(p.a) * 0.5;

        // Wrap around
        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${0.3 + Math.sin(time + i)*0.2})`;
        ctx.fill();
        
        // Connect nearby particles
        for(let j = i+1; j < particles.length; j++) {
            const p2 = particles[j];
            const d = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (d < 60) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - d/60)})`;
                ctx.stroke();
            }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-60 dark:opacity-40"
    />
  );
}
