import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function ProjectileMotion() {
  const [angle, setAngle] = useState(45);
  const [velocity, setVelocity] = useState(20);
  const [gravity, setGravity] = useState(9.8);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const animationRef = useRef<number | null>(null);

  const angleRad = (angle * Math.PI) / 180;
  const vX = velocity * Math.cos(angleRad);
  const vY = velocity * Math.sin(angleRad);
  
  const flightTime = (2 * vY) / gravity;
  const maxRange = vX * flightTime;
  const maxHeight = (vY * vY) / (2 * gravity);

  const currentX = vX * time;
  const currentY = vY * time - 0.5 * gravity * time * time;
  const isFinished = time >= flightTime;

  useEffect(() => {
    if (isPlaying && !isFinished) {
      let lastTime = performance.now();
      const loop = (now: number) => {
        const delta = (now - lastTime) / 1000;
        lastTime = now;
        setTime(t => Math.min(t + delta * 2, flightTime)); // speed up simulation 2x
        if (time < flightTime) {
          animationRef.current = requestAnimationFrame(loop);
        }
      };
      animationRef.current = requestAnimationFrame(loop);
    } else if (isFinished) {
      setIsPlaying(false);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, isFinished, flightTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setTime(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Controls</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Launch Angle (θ)</span><span>{angle}°</span>
            </div>
            <input type="range" min="10" max="85" value={angle} onChange={e => { setAngle(Number(e.target.value)); handleReset(); }} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Initial Velocity (v₀)</span><span>{velocity} m/s</span>
            </div>
            <input type="range" min="5" max="40" value={velocity} onChange={e => { setVelocity(Number(e.target.value)); handleReset(); }} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Gravity (g)</span><span>{gravity} m/s²</span>
            </div>
            <input type="range" min="1.6" max="25" step="0.1" value={gravity} onChange={e => { setGravity(Number(e.target.value)); handleReset(); }} className="w-full" />
          </div>
        </div>
        <div className="flex space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button onClick={() => setIsPlaying(!isPlaying)} disabled={isFinished} className={`flex-1 font-bold py-2 rounded-xl text-white transition-all disabled:opacity-50 ${isPlaying ? 'bg-amber-600' : 'bg-blue-600'}`}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button onClick={handleReset} className="px-4 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700">
            <RotateCcw className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </button>
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 overflow-hidden border border-slate-900 shadow-lg flex flex-col items-center justify-end">
          <svg className="w-full h-full" viewBox="-10 -150 200 160" preserveAspectRatio="xMidYMax meet">
            {/* Ground */}
            <line x1="-10" y1="0" x2="200" y2="0" stroke="#334155" strokeWidth="2" />
            
            {/* Trajectory path */}
            <path 
              d={`M 0 0 Q ${maxRange/2} ${-maxHeight * 2} ${maxRange} 0`} 
              fill="none" 
              stroke="#475569" 
              strokeWidth="1" 
              strokeDasharray="4,4" 
            />

            {/* Projectile */}
            {currentY >= 0 && (
              <circle cx={currentX} cy={-currentY} r="3" fill="#3b82f6" />
            )}
            
            {/* Velocity Vector (only when playing or at start) */}
            {currentY >= 0 && (
              <g transform={`translate(${currentX}, ${-currentY})`}>
                <line 
                  x1="0" y1="0" 
                  x2={vX * 0.5} y2={-(vY - gravity * time) * 0.5} 
                  stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrow)" 
                />
              </g>
            )}

            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Time (t)</p>
            <p className="text-lg font-mono font-bold text-slate-700 dark:text-slate-200">{time.toFixed(2)}s</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Current Height</p>
            <p className="text-lg font-mono font-bold text-blue-600">{Math.max(0, currentY).toFixed(1)} m</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Max Height (H)</p>
            <p className="text-lg font-mono font-bold text-indigo-600">{maxHeight.toFixed(1)} m</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Range (R)</p>
            <p className="text-lg font-mono font-bold text-emerald-600">{maxRange.toFixed(1)} m</p>
          </div>
        </div>
      </div>
    </div>
  );
}
