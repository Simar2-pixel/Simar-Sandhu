import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface CircuitPracticalProps {
  title: string;
  type: 'ohms_law' | 'internal_resistance';
  trueResistance: number;
}

export default function CircuitPractical({ title, type, trueResistance }: CircuitPracticalProps) {
  const [voltage, setVoltage] = useState(2); // Battery voltage
  const [observations, setObservations] = useState<Array<{ v: number; i: number; r: number }>>([]);

  // Add realistic noise to the readings
  const displayI = (voltage / trueResistance) * (1 + (Math.random() * 0.04 - 0.02));
  const displayV = voltage * (1 + (Math.random() * 0.02 - 0.01));

  const addObservation = () => {
    setObservations([...observations, { v: displayV, i: displayI, r: displayV / displayI }]);
  };

  const removeObservation = (index: number) => {
    setObservations(observations.filter((_, i) => i !== index));
  };

  const meanR = observations.length > 0 
    ? observations.reduce((sum, obs) => sum + obs.r, 0) / observations.length 
    : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-xl font-black text-slate-800 dark:text-slate-200 mb-2">{title}</h2>
        <div className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          <strong>Aim:</strong> {type === 'ohms_law' ? "To verify Ohm's Law and find the unknown resistance." : "To determine the internal resistance of a cell."}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Apparatus & Controls */}
          <div className="space-y-6">
            <div className="bg-slate-950 rounded-2xl p-4 h-64 flex flex-col items-center justify-center relative overflow-hidden border border-slate-900">
              <svg className="w-full h-full max-w-[350px]" viewBox="0 0 400 250">
                {/* Circuit Wires */}
                <rect x="50" y="50" width="300" height="150" fill="none" stroke="#64748b" strokeWidth="4" />
                
                {/* Rheostat (Adjustable Voltage Source) */}
                <rect x="180" y="35" width="40" height="30" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                <path d="M 210 20 L 200 35" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="200" y="25" fill="white" fontSize="12" textAnchor="middle">Rheostat</text>

                {/* Battery */}
                <rect x="40" y="100" width="20" height="50" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
                <line x1="35" y1="110" x2="65" y2="110" stroke="#ef4444" strokeWidth="3" />
                <line x1="40" y1="130" x2="60" y2="130" stroke="#ef4444" strokeWidth="2" />
                <text x="50" y="90" fill="white" fontSize="12" textAnchor="middle">{voltage}V</text>

                {/* Ammeter */}
                <circle cx="200" cy="200" r="20" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                <text x="200" y="205" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">A</text>
                
                {/* Resistor (Unknown) */}
                <path d="M 350 100 L 330 110 L 370 120 L 330 130 L 370 140 L 350 150" fill="none" stroke="#f59e0b" strokeWidth="4" />
                <text x="380" y="130" fill="white" fontSize="14">R</text>

                {/* Voltmeter */}
                <path d="M 350 80 L 300 80 L 300 170 L 350 170" fill="none" stroke="#64748b" strokeWidth="2" />
                <circle cx="300" cy="125" r="20" fill="#1e293b" stroke="#34d399" strokeWidth="2" />
                <text x="300" y="130" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">V</text>

                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
                  </marker>
                </defs>
              </svg>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>Rheostat (Adjusts Voltage)</span>
                  <span>{voltage.toFixed(1)} V</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="12" 
                  step="0.5" 
                  value={voltage} 
                  onChange={e => setVoltage(Number(e.target.value))} 
                  className="w-full" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="text-[10px] uppercase font-black text-slate-400 mb-1">Voltmeter Reading</div>
                  <div className="font-mono text-emerald-600 dark:text-emerald-400 font-bold text-xl">
                    {displayV.toFixed(2)} V
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="text-[10px] uppercase font-black text-slate-400 mb-1">Ammeter Reading</div>
                  <div className="font-mono text-blue-600 dark:text-blue-400 font-bold text-xl">
                    {(displayI * 1000).toFixed(1)} mA
                  </div>
                </div>
              </div>

              <button 
                onClick={addObservation}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center space-x-2"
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
                      <th className="px-3 py-2">V (Volts)</th>
                      <th className="px-3 py-2">I (mA)</th>
                      <th className="px-3 py-2">R = V/I (Ω)</th>
                      <th className="px-3 py-2 rounded-tr-lg"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {observations.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-8 text-slate-400 font-medium border-b border-slate-100 dark:border-slate-800">
                          No observations recorded yet.
                        </td>
                      </tr>
                    ) : (
                      observations.map((obs, i) => (
                        <tr key={i} className="border-b border-slate-100 dark:border-slate-800 font-mono">
                          <td className="px-3 py-2">{i + 1}</td>
                          <td className="px-3 py-2">{obs.v.toFixed(2)}</td>
                          <td className="px-3 py-2">{(obs.i * 1000).toFixed(1)}</td>
                          <td className="px-3 py-2">{obs.r.toFixed(1)}</td>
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
                  Mean R = {meanR.toFixed(1)} Ω
                </div>
              </div>
            )}
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-xs text-slate-600 dark:text-slate-400 space-y-2">
              <strong className="block text-slate-700 dark:text-slate-300">Precautions:</strong>
              <ul className="list-disc pl-4 space-y-1">
                <li>Connections should be tight and clean.</li>
                <li>Current should not be passed continuously for a long time to avoid heating.</li>
                <li>Voltmeter should be connected in parallel, ammeter in series.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
