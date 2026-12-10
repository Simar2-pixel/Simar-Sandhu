import React, { useState } from 'react';

export default function RayTracer() {
  const [focal, setFocal] = useState(60);
  const [objDist, setObjDist] = useState(120);
  const [objHeight, setObjHeight] = useState(30);

  const isVirtual = objDist <= focal;
  const imageDist = objDist === focal ? Infinity : (objDist * focal) / (objDist - focal);
  const magnification = objDist === focal ? 0 : -imageDist / objDist;
  const imageHeight = objHeight * magnification;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 order-2 lg:order-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <h3 className="font-black text-slate-800 dark:text-slate-200 text-lg">Lens Controls</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Focal Length (f)</span><span>{focal} cm</span>
            </div>
            <input type="range" min="20" max="100" value={focal} onChange={e => setFocal(Number(e.target.value))} className="w-full" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Object Distance (u)</span><span>{objDist} cm</span>
            </div>
            <input type="range" min="10" max="250" value={objDist} onChange={e => setObjDist(Number(e.target.value))} className="w-full" />
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 order-1 lg:order-1 space-y-6">
        <div className="bg-slate-950 rounded-3xl p-6 relative h-96 overflow-hidden border border-slate-900 shadow-lg flex flex-col items-center justify-center">
          <svg className="w-full h-full" viewBox="-250 -100 500 200">
            <line x1="-250" y1="0" x2="250" y2="0" stroke="#475569" strokeWidth="2" />
            <path d="M 0 -80 Q 20 0 0 80 Q -20 0 0 -80" fill="#3b82f6" opacity="0.3" />
            <circle cx={-focal} cy="0" r="3" fill="#f87171" />
            <circle cx={focal} cy="0" r="3" fill="#f87171" />
            <line x1={-objDist} y1="0" x2={-objDist} y2={-objHeight} stroke="#60a5fa" strokeWidth="4" />
            {objDist !== focal && (
              <line x1={imageDist} y1="0" x2={imageDist} y2={-imageHeight} stroke="#34d399" strokeWidth="4" strokeDasharray={isVirtual ? "5,5" : "none"} />
            )}
            <line x1={-objDist} y1={-objHeight} x2="0" y2={-objHeight} stroke="#fbbf24" strokeWidth="1" />
            <line x1="0" y1={-objHeight} x2={focal} y2="0" stroke="#fbbf24" strokeWidth="1" />
            <line x1={focal} y1="0" x2={250} y2={(-objHeight / focal) * (250 - focal)} stroke="#fbbf24" strokeWidth="1" />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Image Distance (v)</p>
            <p className="text-lg font-mono font-bold text-blue-600">{imageDist === Infinity ? 'Infinity' : imageDist.toFixed(1)} cm</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
            <p className="text-[10px] uppercase font-black text-slate-400">Magnification (m)</p>
            <p className="text-lg font-mono font-bold text-indigo-600">{magnification.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
