import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward, Activity } from 'lucide-react';
import { formulaRenderers, FormulaRenderContext } from './visuals/formulaRenderers';

interface FormulaVisualizationProps {
  formulaId: string;
  visualizationId?: string;
  inputs?: { [symbol: string]: string };
}

export function FormulaVisualization({
  formulaId,
  visualizationId,
  inputs = {},
}: FormulaVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const transitionProgressRef = useRef(1);
  const activeKeyRef = useRef('');

  // Smooth LERP state for numeric input variables
  const targetInputsRef = useRef<{ [k: string]: number }>({});
  const currentInputsRef = useRef<{ [k: string]: number }>({});

  const targetRendererKey = visualizationId || formulaId;

  // Trigger transition when formulaId or visualizationId changes
  useEffect(() => {
    if (activeKeyRef.current !== targetRendererKey) {
      activeKeyRef.current = targetRendererKey;
      transitionProgressRef.current = 0; // trigger smooth morph transition
    }
  }, [targetRendererKey]);

  // Parse and update target inputs
  useEffect(() => {
    Object.keys(inputs).forEach((k) => {
      const parsed = parseFloat(inputs[k]);
      const val = isNaN(parsed) ? 0 : parsed;
      targetInputsRef.current[k] = val;
      if (currentInputsRef.current[k] === undefined) {
        currentInputsRef.current[k] = val;
      }
    });
  }, [inputs]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isMounted = true;

    const render = (now: number) => {
      if (!isMounted) return;

      const deltaMs = Math.min(100, now - lastTimeRef.current);
      lastTimeRef.current = now;

      if (isPlaying) {
        timeRef.current += (deltaMs / 1000) * speed;
      }

      // Smoothly advance transition progress
      if (transitionProgressRef.current < 1) {
        transitionProgressRef.current = Math.min(1, transitionProgressRef.current + deltaMs / 350);
      }

      // LERP inputs smoothly (smooth interpolation factor 0.12)
      Object.keys(targetInputsRef.current).forEach((k) => {
        const target = targetInputsRef.current[k];
        const current = currentInputsRef.current[k] ?? target;
        currentInputsRef.current[k] = current + (target - current) * 0.12;
      });

      // Handle high-DPI scaling
      const dpr = window.devicePixelRatio || 1;
      const displayWidth = canvas.clientWidth || 600;
      const displayHeight = canvas.clientHeight || 360;

      if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear Canvas Background cleanly
      ctx.clearRect(0, 0, displayWidth, displayHeight);

      // Subtle, non-intrusive dot-matrix calibration points
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      const dotSpacing = 32;
      for (let x = dotSpacing; x < displayWidth; x += dotSpacing) {
        for (let y = dotSpacing; y < displayHeight; y += dotSpacing) {
          ctx.beginPath();
          ctx.arc(x, y, 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Theme Colors - Luxury Editorial Tech
      const colors = {
        accent: '#00d2ff', // surgical electric cyan
        secondary: '#60a5fa', // clean sky blue
        highlight: '#f43f5e', // rose
        subtle: '#64748b',
        text: '#e2e8f0',
        amber: '#fbbf24',
        emerald: '#34d399',
        purple: '#a855f7',
      };

      // Select Renderer
      const renderer = formulaRenderers[targetRendererKey] || formulaRenderers.coulombs_law;

      const renderContext: FormulaRenderContext = {
        ctx,
        width: displayWidth,
        height: displayHeight,
        time: timeRef.current,
        isDark: true,
        inputs: currentInputsRef.current,
        transitionProgress: transitionProgressRef.current,
        colors,
      };

      // Transition morphing fade
      if (transitionProgressRef.current < 1) {
        ctx.globalAlpha = transitionProgressRef.current;
      }

      // Execute Renderer
      try {
        renderer(renderContext);
      } catch (err) {
        console.error('Error in formula renderer:', err);
      }

      ctx.restore();

      animationRef.current = requestAnimationFrame(render);
    };

    lastTimeRef.current = performance.now();
    animationRef.current = requestAnimationFrame(render);

    return () => {
      isMounted = false;
      cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, speed, targetRendererKey]);

  const handleReset = () => {
    timeRef.current = 0;
    transitionProgressRef.current = 0;
    Object.keys(targetInputsRef.current).forEach((k) => {
      currentInputsRef.current[k] = targetInputsRef.current[k];
    });
  };

  const cycleSpeed = () => {
    setSpeed((s) => (s === 1 ? 2 : s === 2 ? 0.5 : 1));
  };

  return (
    <div 
      id="formula-visualization-container" 
      className="relative w-full h-[360px] md:h-[420px] rounded-2xl overflow-hidden bg-[rgba(8,12,22,0.45)] border border-white/[0.07] backdrop-blur-2xl flex flex-col group shadow-2xl shadow-black/60"
    >
      {/* Visual Canvas */}
      <canvas
        id="formula-sim-canvas"
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair"
      />

      {/* Top Header Badge */}
      <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#04070c]/80 border border-white/[0.07] text-slate-300 text-[0.72rem] font-medium font-mono tracking-[0.1em] uppercase backdrop-blur-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d2ff] animate-pulse" />
          <span className="font-medium text-slate-200">{targetRendererKey.replace(/_/g, ' ')}</span>
        </div>
      </div>

      {/* Minimalist Wireframe Interactive Controls */}
      <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-1 p-1 rounded-xl bg-[#04070c]/80 border border-white/[0.07] backdrop-blur-xl shadow-lg">
        <button
          id="sim-play-pause-btn"
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          id="sim-speed-btn"
          onClick={cycleSpeed}
          className="px-2 py-1 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white font-mono text-[0.72rem] font-medium tracking-[0.1em] transition-colors flex items-center gap-1 cursor-pointer"
          title="Toggle Speed"
        >
          <FastForward className="w-3 h-3" />
          <span>{speed}x</span>
        </button>

        <button
          id="sim-reset-btn"
          onClick={handleReset}
          className="p-1.5 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
