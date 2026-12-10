import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function NewtonsLaws() {
  const [force, setForce] = useState(30);
  const [mass, setMass] = useState(10);
  const [friction, setFriction] = useState(0.1);
  const [velocity, setVelocity] = useState(0);
  const [position, setPosition] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      let lastTime = performance.now();
      const loop = (now: number) => {
        const delta = (now - lastTime) / 1000;
        lastTime = now;
        setTime(prev => prev + delta);

        const normalForce = mass * 9.8;
        const frictionForce = friction * normalForce;
        const netForce = Math.max(0, force - frictionForce);
        const acceleration = netForce / mass;

        setVelocity(v => {
          const nextVel = v + acceleration * delta;
          setPosition(x => (x + nextVel * delta * 50) % 500);
          return nextVel;
        });
        
        animationRef.current = requestAnimationFrame(loop);
      };
      animationRef.current = requestAnimationFrame(loop);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, force, mass, friction]);

  const handleReset = () => {
    setIsPlaying(false);
    setTime(0);
    setVelocity(0);
    setPosition(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Controls</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Push Force (N)</span><span>{force} N</span>
            </div>
            <input type="range" min="5" max="100" value={force} onChange={e => { setForce(Number(e.target.value)); handleReset(); }} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Mass (kg)</span><span>{mass} kg</span>
            </div>
            <input type="range" min="2" max="50" value={mass} onChange={e => { setMass(Number(e.target.value)); handleReset(); }} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Friction (μ)</span><span>{friction}</span>
            </div>
            <input type="range" min="0" max="0.5" step="0.05" value={friction} onChange={e => { setFriction(Number(e.target.value)); handleReset(); }} className="w-full" />
          </div>
        </div>
        <div className="flex space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button onClick={() => setIsPlaying(!isPlaying)} className={`flex-1 font-bold py-2 rounded-xl text-white transition-all ${isPlaying ? 'bg-amber-600' : 'bg-blue-600'}`}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button onClick={handleReset} className="px-4 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700">
            <RotateCcw className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </button>
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 overflow-hidden border border-slate-900 shadow-lg flex flex-col items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 500 200">
            <line x1="0" y1="150" x2="500" y2="150" stroke="#334155" strokeWidth="4" />
            <rect x={50 + position} y="90" width="60" height="60" fill="#3b82f6" rx="4" />
            {force > 0 && (
              <path d={`M${20 + position} 120 L${45 + position} 120 L${40 + position} 115 M${45 + position} 120 L${40 + position} 125`} stroke="#ef4444" strokeWidth="3" fill="none" />
            )}
            <text x={80 + position} y="125" fill="white" fontSize="14" textAnchor="middle" fontWeight="bold">{mass}kg</text>
          </svg>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Time (t)</p>
            <p className="text-lg font-mono font-bold text-slate-700 dark:text-slate-200">{time.toFixed(2)}s</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Velocity (v)</p>
            <p className="text-lg font-mono font-bold text-emerald-600">{velocity.toFixed(2)} m/s</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Net Force (F_net)</p>
            <p className="text-lg font-mono font-bold text-rose-500">{Math.max(0, force - friction * mass * 9.8).toFixed(1)} N</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Acceleration (a)</p>
            <p className="text-lg font-mono font-bold text-indigo-600">{(Math.max(0, force - friction * mass * 9.8) / mass).toFixed(2)} m/s²</p>
          </div>
        </div>
      </div>
    </div>
  );
}
