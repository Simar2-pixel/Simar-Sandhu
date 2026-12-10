import React, { useState } from 'react';

export default function LogicGates() {
  const [gate, setGate] = useState('AND');
  const [inA, setInA] = useState(0);
  const [inB, setInB] = useState(0);

  let out = 0;
  if (gate === 'AND') out = inA & inB;
  if (gate === 'OR') out = inA | inB;
  if (gate === 'NAND') out = !(inA & inB) ? 1 : 0;
  if (gate === 'NOR') out = !(inA | inB) ? 1 : 0;
  if (gate === 'XOR') out = inA ^ inB;
  if (gate === 'NOT') out = inA === 0 ? 1 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Logic Gate</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400">Select Gate</label>
            <select value={gate} onChange={e => setGate(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-bold">
              <option value="AND">AND Gate</option>
              <option value="OR">OR Gate</option>
              <option value="NOT">NOT Gate</option>
              <option value="NAND">NAND Gate</option>
              <option value="NOR">NOR Gate</option>
              <option value="XOR">XOR Gate</option>
            </select>
          </div>

          <div className="space-y-2 pt-4">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Input A</div>
            <div className="flex space-x-2">
              <button onClick={() => setInA(0)} className={`flex-1 py-2 rounded-lg font-bold text-xs ${inA === 0 ? 'bg-slate-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>0 (LOW)</button>
              <button onClick={() => setInA(1)} className={`flex-1 py-2 rounded-lg font-bold text-xs ${inA === 1 ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>1 (HIGH)</button>
            </div>
          </div>
          
          {gate !== 'NOT' && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Input B</div>
              <div className="flex space-x-2">
                <button onClick={() => setInB(0)} className={`flex-1 py-2 rounded-lg font-bold text-xs ${inB === 0 ? 'bg-slate-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>0 (LOW)</button>
                <button onClick={() => setInB(1)} className={`flex-1 py-2 rounded-lg font-bold text-xs ${inB === 1 ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>1 (HIGH)</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 flex flex-col items-center justify-center border border-slate-900 shadow-lg">
          <div className="flex items-center space-x-8">
            <div className="flex flex-col space-y-16">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">{inA}</div>
                <div className={`w-16 h-2 ${inA ? 'bg-emerald-500' : 'bg-slate-700'}`}></div>
              </div>
              {gate !== 'NOT' && (
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">{inB}</div>
                  <div className={`w-16 h-2 ${inB ? 'bg-emerald-500' : 'bg-slate-700'}`}></div>
                </div>
              )}
            </div>
            
            <div className="w-32 h-32 bg-slate-800 rounded-xl border-4 border-slate-600 flex items-center justify-center flex-col">
              <span className="text-2xl font-black text-white">{gate}</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className={`w-16 h-2 ${out ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-slate-700'}`}></div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all ${out ? 'bg-emerald-500 text-white shadow-[0_0_30px_rgba(16,185,129,0.8)]' : 'bg-slate-800 text-slate-500 border-2 border-slate-700'}`}>
                {out}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex items-center justify-between">
          <p className="text-xs uppercase font-black text-slate-400">Truth Table Output</p>
          <p className="text-2xl font-mono font-bold text-emerald-600">Y = {out}</p>
        </div>
      </div>
    </div>
  );
}
