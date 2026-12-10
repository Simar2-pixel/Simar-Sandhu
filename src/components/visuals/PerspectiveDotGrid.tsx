import React, { useRef, useEffect } from 'react';

interface PerspectiveDotGridProps {
  className?: string;
  interactive?: boolean;
}

export default function PerspectiveDotGrid({ className = '', interactive = true }: PerspectiveDotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const scrollRef = useRef(0);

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
      if (!interactive || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = (e.clientX - rect.left) / rect.width;
      mouseRef.current.targetY = (e.clientY - rect.top) / rect.height;
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // 3D Perspective Grid rendering
    const rows = 28;
    const cols = 36;

    const render = () => {
      time += 0.015;
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const baseAlpha = isDark ? 0.7 : 0.45;
      const dotColor = isDark ? '#38bdf8' : '#0284c7';
      const secondaryColor = isDark ? '#818cf8' : '#4f46e5';

      const horizonY = height * 0.38;
      const fov = 320;
      const cameraZ = 300;

      // Draw perspective dot lattice
      for (let r = 0; r < rows; r++) {
        const depth = (r + 1) / rows; // 0 to 1 (receding)
        const z = (1 - depth) * 1200 + 40; // distance from camera

        const scale = fov / (fov + z);
        const yPos = horizonY + (1 - depth) * (height - horizonY) * 1.05;

        // Wave undulation
        const wave = Math.sin(time * 1.2 + r * 0.25) * 12 * (1 - depth);
        const mouseDistortY = (mouseRef.current.y - 0.5) * 40 * (1 - depth);

        for (let c = 0; c < cols; c++) {
          const normX = (c - cols / 2) / (cols / 2); // -1 to 1
          const spread = width * 1.6;
          const xPos = width / 2 + normX * spread * scale + (mouseRef.current.x - 0.5) * 60 * (1 - depth);

          // Wave equation across coordinates
          const localWave = Math.sin(time * 2 + normX * 4 + r * 0.3) * 6;
          const finalY = yPos + wave + localWave + mouseDistortY;

          // Alpha falls off toward horizon
          const depthAlpha = Math.pow(1 - depth, 1.4) * baseAlpha;
          const dotRadius = Math.max(0.6, (1 - depth) * 2.6);

          if (finalY > horizonY - 10 && finalY < height + 40 && xPos > -20 && xPos < width + 20) {
            ctx.beginPath();
            ctx.arc(xPos, finalY, dotRadius, 0, Math.PI * 2);
            
            // Color variation based on frequency/energy
            const isHighlighted = (c + r) % 5 === 0;
            ctx.fillStyle = isHighlighted 
              ? (isDark ? `rgba(96, 165, 250, ${depthAlpha * 1.3})` : `rgba(37, 99, 235, ${depthAlpha * 1.2})`)
              : (isDark ? `rgba(56, 189, 248, ${depthAlpha})` : `rgba(2, 132, 199, ${depthAlpha})`);

            ctx.fill();

            // Subtle luminous connector lines on closer points
            if (depth < 0.35 && c < cols - 1) {
              const nextNormX = (c + 1 - cols / 2) / (cols / 2);
              const nextXPos = width / 2 + nextNormX * spread * scale + (mouseRef.current.x - 0.5) * 60 * (1 - depth);
              const nextWave = Math.sin(time * 2 + nextNormX * 4 + r * 0.3) * 6;
              const nextY = yPos + wave + nextWave + mouseDistortY;

              ctx.beginPath();
              ctx.moveTo(xPos, finalY);
              ctx.lineTo(nextXPos, nextY);
              ctx.strokeStyle = isDark ? `rgba(56, 189, 248, ${depthAlpha * 0.2})` : `rgba(2, 132, 199, ${depthAlpha * 0.15})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
    };
  }, [interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
