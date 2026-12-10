import React, { useState } from 'react';
import { RotateCcw, Plus, Trash2 } from 'lucide-react';
import { MathDisplay } from '../MathDisplay';

interface OpticsPracticalProps {
  title: string;
  type: 'convex_lens' | 'concave_mirror';
  trueFocalLength: number;
}

export default function OpticsPractical({ title, type, trueFocalLength }: OpticsPracticalProps) {
  const [u, setU] = useState(30);
  const [observations, setObservations] = useState<Array<{ u: number; v: number; f: number }>>([]);

  // Calculate actual v based on true focal length
  // Lens formula: 1/f = 1/v - 1/u => 1/v = 1/f + 1/u => v = uf / (u + f)
  // Note sign conventions: for real object, u is negative. 
  // Let's use magnitude for simple sliders:
  // Convex lens: 1/f = 1/v - 1/(-u) => 1/v = 1/f - 1/u => v = (uf)/(u-f)
  
  let v = 0;
  if (type === 'convex_lens') {
    if (u === trueFocalLength) v = Infinity;
    else v = (u * trueFocalLength) / (u - trueFocalLength);
  } else if (type === 'concave_mirror') {
    if (u === trueFocalLength) v = Infinity;
    else v = (u * trueFocalLength) / (u - trueFocalLength); // Same magnitude formula for real image
  }

  // Add some realistic error
  const displayV = v === Infinity ? Infinity : v * (1 + (Math.random() * 0.02 - 0.01));

  const addObservation = () => {
    if (v === Infinity || v <= 0) return;
    
    // Calculate experimental f: 1/f = 1/v + 1/u => f = uv/(u+v)
    const expF = (u * displayV) / (u + displayV);
    
    setObservations([...observations, { u, v: displayV, f: expF }]);
  };

  const removeObservation = (index: number) => {
    setObservations(observations.filter((_, i) => i !== index));
  };

  const meanF = observations.length > 0 
    ? observations.reduce((sum, obs) => sum + obs.f, 0) / observations.length 
    : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-xl font-black text-slate-800 dark:text-slate-200 mb-2">{title}</h2>
        <div className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          <strong>Aim:</strong> To determine the focal length of a {type.replace('_', ' ')} using the u-v method.
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Apparatus & Controls */}
          <div className="space-y-6">
            <div className="bg-slate-950 rounded-2xl p-4 h-64 flex flex-col items-center justify-center relative overflow-hidden border border-slate-900">
              <svg className="w-full h-full" viewBox="0 0 400 200">
                {/* Optical bench */}
                <rect x="20" y="140" width="360" height="20" fill="#334155" />
                
                {/* Scale markings */}
                {Array.from({ length: 37 }).map((_, i) => (
                  <line key={i} x1={20 + i * 10} y1="140" x2={20 + i * 10} y2="145" stroke="#94a3b8" strokeWidth="1" />
                ))}

                {/* Object Pin */}
                <line x1={200 - u * 2} y1="140" x2={200 - u * 2} y2="60" stroke="#f87171" strokeWidth="4" />
                <polygon points={`${200 - u * 2},60 ${195 - u * 2},70 ${205 - u * 2},70`} fill="#f87171" />
                
                {/* Lens / Mirror */}
                {type === 'convex_lens' ? (
                  <path d="M 200 40 Q 210 100 200 140 Q 190 100 200 40" fill="#60a5fa" opacity="0.6" />
                ) : (
                  <path d="M 210 40 Q 190 90 210 140" fill="none" stroke="#60a5fa" strokeWidth="4" />
                )}
                <line x1="200" y1="140" x2="200" y2="160" stroke="#94a3b8" strokeWidth="4" />

                {/* Image Pin (only if real and positive) */}
                {v > 0 && v !== Infinity && v * 2 < 200 && (
                  <>
                    <line x1={200 + v * 2} y1="140" x2={200 + v * 2} y2="90" stroke="#34d399" strokeWidth="4" />
                    <polygon points={`${200 + v * 2},90 ${195 + v * 2},100 ${205 + v * 2},100`} fill="#34d399" />
                  </>
                )}
                
                {/* Rays */}
                {v > 0 && v !== Infinity && (
                  <>
                    <line x1={200 - u * 2} y1="60" x2="200" y2="60" stroke="#fbbf24" strokeWidth="1" />
                    <line x1="200" y1="60" x2={200 + v * 2} y2="90" stroke="#fbbf24" strokeWidth="1" />
                    <line x1={200 - u * 2} y1="60" x2="200" y2="100" stroke="#fbbf24" strokeWidth="1" />
                    <line x1="200" y1="100" x2={200 + v * 2} y2="90" stroke="#fbbf24" strokeWidth="1" />
                  </>
                )}
              </svg>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>Object Distance (u)</span>
                  <span>{u.toFixed(1)} cm</span>
                </div>
                <input 
                  type="range" 
                  min={trueFocalLength + 1} 
                  max="100" 
                  step="1" 
                  value={u} 
                  onChange={e => setU(Number(e.target.value))} 
                  className="w-full" 
                />
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Image Distance (v)</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                    {v === Infinity ? 'Infinity' : v <= 0 ? 'Virtual Image' : `${displayV.toFixed(1)} cm`}
                  </span>
                </div>
              </div>

              <button 
                onClick={addObservation}
                disabled={v === Infinity || v <= 0}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl transition-colors flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Record Observation</span>
              </button>
            </div>
          </div>

          {/* Observation Table & Results */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-3">Observation Table</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold">
                    <tr>
                      <th className="px-3 py-2 rounded-tl-lg">S.No</th>
                      <th className="px-3 py-2">u (cm)</th>
                      <th className="px-3 py-2">v (cm)</th>
                      <th className="px-3 py-2">f (cm)</th>
                      <th className="px-3 py-2 rounded-tr-lg"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {observations.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-8 text-slate-400 font-medium border-b border-slate-100 dark:border-slate-800">
                          No observations recorded yet.<br/> Adjust u and click Record.
                        </td>
                      </tr>
                    ) : (
                      observations.map((obs, i) => (
                        <tr key={i} className="border-b border-slate-100 dark:border-slate-800 font-mono">
                          <td className="px-3 py-2">{i + 1}</td>
                          <td className="px-3 py-2">{obs.u.toFixed(1)}</td>
                          <td className="px-3 py-2">{obs.v.toFixed(1)}</td>
                          <td className="px-3 py-2">{obs.f.toFixed(2)}</td>
                          <td className="px-3 py-2">
                            <button onClick={() => removeObservation(i)} className="text-rose-500 hover:text-rose-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {observations.length > 0 && (
              <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/20 space-y-2">
                <h3 className="text-xs font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">Calculated Result</h3>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-500">
                  Mean f = {meanF.toFixed(2)} cm
                </div>
                <div className="text-xs text-emerald-700/70 dark:text-emerald-400/70 font-medium">
                  Formula: f = (uv)/(u+v)
                </div>
              </div>
            )}
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-xs text-slate-600 dark:text-slate-400 space-y-2">
              <strong className="block text-slate-700 dark:text-slate-300">Precautions:</strong>
              <ul className="list-disc pl-4 space-y-1">
                <li>Parallax must be removed between image pin and image.</li>
                <li>Principal axis of lens must be parallel to the bench.</li>
                <li>Tips of object and image pins should be at the same height as the optical centre of the lens.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
