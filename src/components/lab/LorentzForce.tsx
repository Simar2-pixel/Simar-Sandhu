import React, { useState } from 'react';

export default function LorentzForce() {
  const [velocity, setVelocity] = useState(10);
  const [bField, setBField] = useState(5);
  const [charge, setCharge] = useState(1); // 1 = positive, -1 = negative

  const force = charge * velocity * bField;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Lorentz Force</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Velocity (v)</span><span>{velocity} m/s</span>
            </div>
            <input type="range" min="0" max="20" value={velocity} onChange={e => setVelocity(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Magnetic Field (B)</span><span>{bField} T</span>
            </div>
            <input type="range" min="-10" max="10" value={bField} onChange={e => setBField(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2 pt-2">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Particle Charge</div>
            <div className="flex space-x-2">
              <button onClick={() => setCharge(1)} className={`flex-1 py-2 rounded-lg font-bold text-xs ${charge > 0 ? 'bg-rose-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'}`}>Proton (+)</button>
              <button onClick={() => setCharge(-1)} className={`flex-1 py-2 rounded-lg font-bold text-xs ${charge < 0 ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'}`}>Electron (-)</button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 overflow-hidden border border-slate-900 shadow-lg flex flex-col items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            {/* B field lines (into/out of page) */}
            {Array.from({length: 8}).map((_, i) => 
              Array.from({length: 5}).map((_, j) => (
                <g key={`b-${i}-${j}`} transform={`translate(${50 + i*40}, ${50 + j*50})`}>
                  {bField > 0 ? (
                    // Into page (cross)
                    <>
                      <line x1="-5" y1="-5" x2="5" y2="5" stroke="#94a3b8" strokeWidth="2" opacity={Math.abs(bField)/10} />
                      <line x1="-5" y1="5" x2="5" y2="-5" stroke="#94a3b8" strokeWidth="2" opacity={Math.abs(bField)/10} />
                    </>
                  ) : bField < 0 ? (
                    // Out of page (dot)
                    <circle cx="0" cy="0" r="3" fill="#94a3b8" opacity={Math.abs(bField)/10} />
                  ) : null}
                </g>
              ))
            )}

            <g transform="translate(200, 150)">
              {/* Charge */}
              <circle cx="0" cy="0" r="15" fill={charge > 0 ? "#ef4444" : "#3b82f6"} />
              <text x="0" y="5" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">{charge > 0 ? "+" : "-"}</text>

              {/* Velocity vector */}
              {velocity > 0 && (
                <>
                  <line x1="20" y1="0" x2={20 + velocity * 5} y2="0" stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arrow-v)" />
                  <text x={30 + velocity * 5} y="5" fill="#fbbf24" fontSize="14" fontWeight="bold">v</text>
                </>
              )}

              {/* Force vector */}
              {force !== 0 && (
                <>
                  <line x1="0" y1={force > 0 ? -20 : 20} x2="0" y2={force > 0 ? -20 - Math.abs(force)*1.5 : 20 + Math.abs(force)*1.5} stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-f)" />
                  <text x="5" y={force > 0 ? -30 - Math.abs(force)*1.5 : 30 + Math.abs(force)*1.5} fill="#10b981" fontSize="14" fontWeight="bold">F</text>
                </>
              )}
            </g>

            <defs>
              <marker id="arrow-v" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
              </marker>
              <marker id="arrow-f" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Lorentz Force (F = qvB)</p>
            <p className="text-lg font-mono font-bold text-emerald-600">{force.toFixed(1)} N</p>
          </div>
        </div>
      </div>
    </div>
  );
}
