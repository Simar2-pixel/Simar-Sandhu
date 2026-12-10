import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function OhmLaw() {
  const [voltage, setVoltage] = useState(9);
  const [resistance, setResistance] = useState(120);
  const [electronOffset, setElectronOffset] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  
  const current = voltage / resistance;
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      let lastTime = performance.now();
      const loop = (now: number) => {
        const delta = (now - lastTime) / 1000;
        lastTime = now;
        setElectronOffset(offset => (offset + current * 140 * delta) % 100);
        animationRef.current = requestAnimationFrame(loop);
      };
      animationRef.current = requestAnimationFrame(loop);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, current]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Circuit Controls</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Voltage (V)</span><span>{voltage.toFixed(1)} V</span>
            </div>
            <input type="range" min="1.5" max="24" step="0.5" value={voltage} onChange={e => setVoltage(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Resistance (Ω)</span><span>{resistance} Ω</span>
            </div>
            <input type="range" min="10" max="300" step="5" value={resistance} onChange={e => setResistance(Number(e.target.value))} className="w-full" />
          </div>
        </div>
        <div className="flex space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button onClick={() => setIsPlaying(!isPlaying)} className={`flex-1 font-bold py-2 rounded-xl text-white transition-all ${isPlaying ? 'bg-amber-600' : 'bg-blue-600'}`}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 flex flex-col md:flex-row border border-slate-900 shadow-lg">
          {/* Circuit SVG */}
          <div className="flex-1 flex items-center justify-center relative">
            <svg className="w-full h-full max-w-[300px]" viewBox="0 0 300 200">
              <rect x="50" y="40" width="200" height="120" fill="none" stroke="#64748b" strokeWidth="4" />
              
              {/* Battery */}
              <rect x="30" y="80" width="40" height="40" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
              <line x1="40" y1="80" x2="60" y2="80" stroke="#3b82f6" strokeWidth="2" />
              <line x1="45" y1="90" x2="55" y2="90" stroke="#3b82f6" strokeWidth="2" />
              <text x="50" y="140" fill="white" fontSize="14" textAnchor="middle">{voltage}V</text>
              <text x="50" y="70" fill="white" fontSize="12" textAnchor="middle">+</text>

              {/* Resistor */}
              <path d="M 120 40 L 130 20 L 140 60 L 150 20 L 160 60 L 170 20 L 180 40" fill="none" stroke="#f59e0b" strokeWidth="4" />
              <text x="150" y="80" fill="white" fontSize="14" textAnchor="middle">{resistance}Ω</text>

              {/* Electrons */}
              {isPlaying && [0, 20, 40, 60, 80].map(offset => {
                const pos = (electronOffset + offset) % 100;
                let cx = 0, cy = 0;
                if (pos < 25) { cx = 50 + (pos / 25) * 200; cy = 40; } // Top
                else if (pos < 50) { cx = 250; cy = 40 + ((pos - 25) / 25) * 120; } // Right
                else if (pos < 75) { cx = 250 - ((pos - 50) / 25) * 200; cy = 160; } // Bottom
                else { cx = 50; cy = 160 - ((pos - 75) / 25) * 120; } // Left
                return <circle key={offset} cx={cx} cy={cy} r="4" fill="#60a5fa" />;
              })}
            </svg>
          </div>
          
          {/* V-I Graph */}
          <div className="flex-1 flex flex-col items-center justify-center relative p-4 border-t md:border-t-0 md:border-l border-slate-800">
             <h4 className="text-white text-xs font-bold mb-4">V-I Characteristics</h4>
             <svg className="w-full h-full max-h-[200px]" viewBox="0 0 200 200">
                {/* Axes */}
                <line x1="20" y1="180" x2="180" y2="180" stroke="#475569" strokeWidth="2" />
                <line x1="20" y1="180" x2="20" y2="20" stroke="#475569" strokeWidth="2" />
                <text x="100" y="195" fill="#94a3b8" fontSize="10" textAnchor="middle">Voltage (V)</text>
                <text x="10" y="100" fill="#94a3b8" fontSize="10" textAnchor="middle" transform="rotate(-90 10 100)">Current (A)</text>
                
                {/* Graph line (slope = 1/R) */}
                <line x1="20" y1="180" x2="180" y2="180 - (160 / 24) * 24 * (100 / resistance)" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" />
                
                {/* Current point */}
                <circle cx={20 + (voltage / 24) * 160} cy={180 - (current / (24/10)) * 160} r="5" fill="#f59e0b" />
             </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Current (I = V/R)</p>
            <p className="text-lg font-mono font-bold text-blue-600">{current.toFixed(3)} A</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Power Dissipated (P = VI)</p>
            <p className="text-lg font-mono font-bold text-amber-600">{(voltage * current).toFixed(2)} W</p>
          </div>
        </div>
      </div>
    </div>
  );
}
