import React, { useState, useEffect } from 'react';
import { chapters, formulas } from '../data/physicsData';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';

export default function AuditView({ goBack }: { goBack: () => void }) {
  // Let's analyze the data
  const unitsCount = chapters.length;
  const totalConcepts = chapters.reduce((acc, c) => acc + c.concepts.length, 0);
  const totalDerivations = chapters.reduce((acc, c) => acc + c.derivations.length, 0);
  const totalNumericals = chapters.reduce((acc, c) => acc + c.numericals.length, 0);
  
  const totalFormulas = formulas.length;
  const withVisualizations = formulas.filter(f => !!f.visualizationId).length;
  const withSimulations = formulas.filter(f => !!f.simulationId).length;
  const withPracticals = formulas.filter(f => !!f.practicalId).length;

  const missingVisualizations = formulas.filter(f => !f.visualizationId);
  const orphanFormulas = formulas.filter(f => !f.simulationId && !f.practicalId);

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div className="flex items-center space-x-4 mb-6">
        <button onClick={goBack} className="p-2 bg-white dark:bg-slate-900 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-700 dark:text-slate-300" />
        </button>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Physix Content Audit</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Units</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{unitsCount}/9</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Topics</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{totalConcepts}/60</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Derivations</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{totalDerivations}/45</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Formulas</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{totalFormulas}/80</p>
        </div>
        
        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl shadow-sm border border-emerald-200 dark:border-emerald-800/30">
          <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Visualizations</p>
          <p className="text-2xl font-black text-emerald-700 dark:text-emerald-400">{withVisualizations}/{totalFormulas}</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl shadow-sm border border-blue-200 dark:border-blue-800/30">
          <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Simulations Linked</p>
          <p className="text-2xl font-black text-blue-700 dark:text-blue-400">{withSimulations}</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-black text-slate-800 dark:text-slate-200">Missing Visualizations ({missingVisualizations.length})</h3>
        {missingVisualizations.length > 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/50 rounded-xl overflow-hidden">
            {missingVisualizations.map(f => (
              <div key={f.id} className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between">
                <span className="font-bold text-slate-700 dark:text-slate-300">{f.name}</span>
                <span className="text-rose-500 text-xs font-mono">{f.id}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center text-emerald-600"><CheckCircle className="w-4 h-4 mr-2" /> All formulas have visualizations</div>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-black text-slate-800 dark:text-slate-200">Orphan Formulas (No Sim/Prac Link) ({orphanFormulas.length})</h3>
        {orphanFormulas.length > 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/50 rounded-xl overflow-hidden">
            {orphanFormulas.map(f => (
              <div key={f.id} className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between">
                <span className="font-bold text-slate-700 dark:text-slate-300">{f.name}</span>
                <span className="text-amber-500 text-xs font-mono">{f.id}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center text-emerald-600"><CheckCircle className="w-4 h-4 mr-2" /> All formulas have learning chains</div>
        )}
      </div>

    </div>
  );
}
