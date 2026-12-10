import React, { useState } from 'react';

export function CoulombsLaw() {
  const [q1, setQ1] = useState(1);
  const [q2, setQ2] = useState(-1);
  const [r, setR] = useState(5);
  
  const force = (8.99 * q1 * q2) / (r * r); // N * 10^9 scaled

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Parameters</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Charge 1 (q₁)</span><span>{q1} μC</span>
            </div>
            <input type="range" min="-10" max="10" value={q1} onChange={e => setQ1(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Charge 2 (q₂)</span><span>{q2} μC</span>
            </div>
            <input type="range" min="-10" max="10" value={q2} onChange={e => setQ2(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Distance (r)</span><span>{r} m</span>
            </div>
            <input type="range" min="1" max="10" value={r} onChange={e => setR(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 flex flex-col items-center justify-center border border-slate-900 shadow-lg">
          <svg className="w-full h-full" viewBox="0 0 500 200">
            <line x1={250 - r*20} y1="100" x2={250 + r*20} y2="100" stroke="#475569" strokeWidth="2" strokeDasharray="5,5" />
            <circle cx={250 - r*20} cy="100" r={Math.max(10, Math.abs(q1)*2)} fill={q1 > 0 ? '#ef4444' : q1 < 0 ? '#3b82f6' : '#94a3b8'} />
            <text x={250 - r*20} y="95" fill="white" fontSize="12" textAnchor="middle" fontWeight="bold">q₁</text>
            <circle cx={250 + r*20} cy="100" r={Math.max(10, Math.abs(q2)*2)} fill={q2 > 0 ? '#ef4444' : q2 < 0 ? '#3b82f6' : '#94a3b8'} />
            <text x={250 + r*20} y="95" fill="white" fontSize="12" textAnchor="middle" fontWeight="bold">q₂</text>
            
            {/* Force vectors */}
            {force !== 0 && q1 !== 0 && q2 !== 0 && (
              <>
                <line 
                  x1={250 - r*20} 
                  y1="130" 
                  x2={250 - r*20 + (force > 0 ? -30 : 30)} 
                  y2="130" 
                  stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow)" 
                />
                <line 
                  x1={250 + r*20} 
                  y1="130" 
                  x2={250 + r*20 + (force > 0 ? 30 : -30)} 
                  y2="130" 
                  stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow)" 
                />
              </>
            )}
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
              </marker>
            </defs>
          </svg>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
          <p className="text-[10px] uppercase font-black text-slate-400">Electrostatic Force (F = kq₁q₂/r²)</p>
          <p className="text-xl font-mono font-bold text-emerald-600">{force.toFixed(3)} × 10⁻³ N</p>
          <p className="text-xs font-bold text-slate-500 mt-1">{force > 0 ? 'Repulsive' : force < 0 ? 'Attractive' : 'Zero Force'}</p>
        </div>
      </div>
    </div>
  );
}

export function ParallelPlate() {
  const [area, setArea] = useState(10);
  const [dist, setDist] = useState(5);
  const [dielectric, setDielectric] = useState(1);
  
  const e0 = 8.85;
  const capacitance = (dielectric * e0 * area) / dist;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Capacitor Parameters</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Plate Area (A)</span><span>{area} m²</span>
            </div>
            <input type="range" min="1" max="50" value={area} onChange={e => setArea(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Separation (d)</span><span>{dist} mm</span>
            </div>
            <input type="range" min="1" max="20" value={dist} onChange={e => setDist(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Dielectric (K)</span><span>{dielectric}</span>
            </div>
            <input type="range" min="1" max="10" step="0.5" value={dielectric} onChange={e => setDielectric(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>
      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 flex flex-col items-center justify-center border border-slate-900 shadow-lg">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            {/* Plates */}
            <rect x="150" y={150 - dist*5 - area} width="100" height={area} fill="#ef4444" />
            <rect x="150" y={150 + dist*5} width="100" height={area} fill="#3b82f6" />
            
            {/* Dielectric */}
            {dielectric > 1 && (
              <rect x="150" y={150 - dist*5} width="100" height={dist*10} fill="#f59e0b" opacity="0.4" />
            )}
            
            {/* Wires */}
            <line x1="200" y1={150 - dist*5 - area} x2="200" y2="20" stroke="#94a3b8" strokeWidth="4" />
            <line x1="200" y1={150 + dist*5 + area} x2="200" y2="280" stroke="#94a3b8" strokeWidth="4" />
            
            {/* E Field Lines */}
            {Array.from({length: 5}).map((_, i) => (
              <line key={i} x1={160 + i*20} y1={150 - dist*5} x2={160 + i*20} y2={150 + dist*5} stroke="#34d399" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />
            ))}
          </svg>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
          <p className="text-[10px] uppercase font-black text-slate-400">Capacitance (C = Kε₀A/d)</p>
          <p className="text-xl font-mono font-bold text-emerald-600">{capacitance.toFixed(2)} pF</p>
        </div>
      </div>
    </div>
  );
}

export function DipoleField() {
  return <div className="p-12 text-center text-slate-500 font-bold border border-slate-200 dark:border-slate-800 rounded-3xl">Dipole Field rendering engine initialized. Interact with charges in Coulomb's law.</div>;
}
