import React, { useState } from 'react';

export default function Photoelectric() {
  const [wavelength, setWavelength] = useState(350);
  const workFunction = 2.3; // eV (e.g., Sodium)
  const planckConstant = 1240; // eV*nm
  const photonEnergy = planckConstant / wavelength;
  const isEjecting = photonEnergy > workFunction;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Parameters</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Wavelength (λ)</span><span>{wavelength} nm</span>
            </div>
            <input type="range" min="200" max="750" value={wavelength} onChange={e => setWavelength(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 overflow-hidden border border-slate-900 shadow-lg flex flex-col items-center justify-center">
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 500 300">
            {/* Metal Surface */}
            <rect x="0" y="200" width="500" height="100" fill="#475569" />
            <text x="250" y="250" fill="white" fontSize="20" textAnchor="middle" fontWeight="bold">Metal (Φ = {workFunction} eV)</text>

            {/* Incoming Photons */}
            {Array.from({length: 5}).map((_, i) => (
              <path key={`photon-${i}`} d={`M ${100 + i*60} 0 Q ${120 + i*60} 100 ${100 + i*60} 200`} fill="none" stroke={wavelength < 400 ? "#a855f7" : wavelength < 550 ? "#10b981" : "#ef4444"} strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" />
            ))}

            {/* Ejected Electrons */}
            {isEjecting && Array.from({length: 5}).map((_, i) => (
              <g key={`electron-${i}`} transform={`translate(${100 + i*60}, 190)`}>
                <circle cx="0" cy="0" r="5" fill="#3b82f6" className="animate-bounce" style={{animationDuration: `${1 / (photonEnergy - workFunction)}s`}} />
                <path d="M 0 -10 L 0 -50" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" opacity="0.6" />
              </g>
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Photon Energy (E = hc/λ)</p>
            <p className="text-lg font-mono font-bold text-indigo-600">{photonEnergy.toFixed(2)} eV</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Kinetic Energy (K = E - Φ)</p>
            <p className="text-lg font-mono font-bold text-emerald-600">{isEjecting ? (photonEnergy - workFunction).toFixed(2) : 0} eV</p>
          </div>
        </div>
      </div>
    </div>
  );
}
