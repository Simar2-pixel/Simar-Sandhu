import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export default function WaveMotion() {
  const [amplitude, setAmplitude] = useState(40);
  const [frequency, setFrequency] = useState(1);
  const [wavelength, setWavelength] = useState(100);
  const [isPlaying, setIsPlaying] = useState(true);
  
  const [time, setTime] = useState(0);
  const animationRef = useRef<number | null>(null);

  const waveSpeed = frequency * wavelength; // v = f * lambda

  useEffect(() => {
    if (isPlaying) {
      let lastTime = performance.now();
      const loop = (now: number) => {
        const delta = (now - lastTime) / 1000;
        lastTime = now;
        setTime(t => t + delta);
        animationRef.current = requestAnimationFrame(loop);
      };
      animationRef.current = requestAnimationFrame(loop);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  // Generate path for the wave
  const points = [];
  for (let x = 0; x <= 500; x += 5) {
    // y = A * sin(2π(x/λ - ft))
    const y = amplitude * Math.sin(2 * Math.PI * (x / wavelength - frequency * time));
    points.push(`${x},${100 - y}`);
  }
  const wavePath = `M ${points.join(' L ')}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Wave Parameters</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Amplitude (A)</span><span>{amplitude} px</span>
            </div>
            <input type="range" min="10" max="80" value={amplitude} onChange={e => setAmplitude(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Frequency (f)</span><span>{frequency.toFixed(1)} Hz</span>
            </div>
            <input type="range" min="0.1" max="5" step="0.1" value={frequency} onChange={e => setFrequency(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Wavelength (λ)</span><span>{wavelength} px</span>
            </div>
            <input type="range" min="30" max="300" step="10" value={wavelength} onChange={e => setWavelength(Number(e.target.value))} className="w-full" />
          </div>
        </div>
        <div className="flex space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button onClick={() => setIsPlaying(!isPlaying)} className={`flex-1 font-bold py-2 rounded-xl text-white transition-all ${isPlaying ? 'bg-amber-600' : 'bg-blue-600'}`}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 overflow-hidden border border-slate-900 shadow-lg flex flex-col items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
            {/* Center line */}
            <line x1="0" y1="100" x2="500" y2="100" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
            
            {/* Wave */}
            <path d={wavePath} fill="none" stroke="#06b6d4" strokeWidth="4" />
            
            {/* Particle on the wave */}
            <circle cx="250" cy={100 - (amplitude * Math.sin(2 * Math.PI * (250 / wavelength - frequency * time)))} r="6" fill="#f43f5e" />
          </svg>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Time (t)</p>
            <p className="text-lg font-mono font-bold text-slate-700 dark:text-slate-200">{time.toFixed(2)}s</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Wave Speed (v = fλ)</p>
            <p className="text-lg font-mono font-bold text-emerald-600">{waveSpeed.toFixed(0)} px/s</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Time Period (T)</p>
            <p className="text-lg font-mono font-bold text-indigo-600">{(1/frequency).toFixed(2)} s</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Particle Position</p>
            <p className="text-lg font-mono font-bold text-rose-500">{(amplitude * Math.sin(2 * Math.PI * (250 / wavelength - frequency * time))).toFixed(1)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
