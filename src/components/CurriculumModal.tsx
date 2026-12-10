import React, { useState } from 'react';
import { X, BookOpen, Layers, CheckCircle2, ChevronDown, ChevronRight, Beaker, ArrowRight, ExternalLink } from 'lucide-react';
import { ISC_CURRICULUM_SYLLABUS_MATRIX } from '../data/physicsData';
import { ActiveTab } from '../types';
import { MathDisplay } from './MathDisplay';

interface CurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedChapterId: (id: string | null) => void;
}

export default function CurriculumModal({
  isOpen,
  onClose,
  setActiveTab,
  setSelectedChapterId
}: CurriculumModalProps) {
  const [expandedUnit, setExpandedUnit] = useState<number | null>(1);

  if (!isOpen) return null;

  const handleLaunchChapter = (unitNum: number, chNum: number) => {
    // Map unit/chapter number to chapterId
    const mapping: Record<number, string> = {
      1: 'ch1_electric_charges',
      2: 'ch2_potential_capacitance',
      3: 'ch3_current_electricity',
      4: 'ch4_moving_charges_magnetism',
      5: 'ch5_magnetism_matter',
      6: 'ch6_emi',
      7: 'ch7_ac',
      8: 'ch8_em_waves',
      9: 'ch9_ray_optics',
      10: 'ch10_wave_optics',
      11: 'ch11_dual_nature',
      12: 'ch12_atoms',
      13: 'ch13_nuclei',
      14: 'ch14_semiconductors'
    };
    const targetId = mapping[chNum] || 'ch1_electric_charges';
    setSelectedChapterId(targetId);
    setActiveTab('chapters');
    onClose();
  };

  const handleLaunchSimulation = () => {
    setActiveTab('lab');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0d12] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.15)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.15)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.6)',
          borderRight: '1px solid rgba(0, 0, 0, 0.6)'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[#4ed5e2]">
              <BookOpen size={18} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
                ISC Class XII Physics Curriculum Syllabus
                <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  CISCE 2025-26
                </span>
              </h2>
              <p className="text-xs text-slate-400 font-light">
                Comprehensive academic matrix of KaTeX derivations & interactive simulation arrays
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Curriculum Tree */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {ISC_CURRICULUM_SYLLABUS_MATRIX.map((unit) => {
            const isExpanded = expandedUnit === unit.unitNumber;
            return (
              <div
                key={unit.unitNumber}
                className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden transition-all"
              >
                {/* Unit Header */}
                <button
                  onClick={() => setExpandedUnit(isExpanded ? null : unit.unitNumber)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[#4ed5e2] tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                      UNIT {unit.unitNumber}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-white">
                      {unit.unitTitle}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-xs font-mono text-slate-500">
                      {unit.chapters.length} Chapter{unit.chapters.length > 1 ? 's' : ''}
                    </span>
                    {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </div>
                </button>

                {/* Unit Chapters Content */}
                {isExpanded && (
                  <div className="p-4 pt-0 border-t border-white/5 space-y-4">
                    {unit.chapters.map((ch, idx) => (
                      <div key={idx} className="p-3 sm:p-4 rounded-lg bg-black/40 border border-white/5 mt-3 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2">
                          <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#4ed5e2]" />
                            {ch.title}
                          </h4>
                          <button
                            onClick={() => handleLaunchChapter(unit.unitNumber, ch.chapterNumber)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#4ed5e2] hover:text-white transition-colors cursor-pointer"
                          >
                            <span>OPEN CHAPTER VIEW</span>
                            <ArrowRight size={12} />
                          </button>
                        </div>

                        {/* Visual Simulations Grid */}
                        <div>
                          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Beaker size={12} className="text-[#4ed5e2]" />
                            <span>Visual Simulation Array Matrix</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                            {ch.simulations.map((sim) => (
                              <div
                                key={sim.id}
                                onClick={handleLaunchSimulation}
                                className="p-2.5 rounded bg-white/[0.02] border border-white/5 hover:border-cyan-500/40 hover:bg-cyan-500/[0.04] transition-all cursor-pointer group"
                              >
                                <div className="text-[11px] font-mono font-medium text-cyan-300 group-hover:text-white flex items-center justify-between">
                                  <span>{sim.name}</span>
                                  <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <p className="text-[11px] text-slate-400 font-light mt-1 line-clamp-2">
                                  {sim.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* KaTeX Academic Derivations */}
                        <div>
                          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Layers size={12} className="text-[#4ed5e2]" />
                            <span>KaTeX Academic Derivations</span>
                          </div>
                          <div className="space-y-2">
                            {ch.katexDerivations.map((d, dIdx) => (
                              <div
                                key={dIdx}
                                className="p-2.5 rounded bg-black/60 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                              >
                                <span className="text-xs text-slate-300 font-light">
                                  {d.title}
                                </span>
                                <div className="text-xs font-mono text-[#4ed5e2] bg-white/[0.03] px-2.5 py-1 rounded border border-white/5">
                                  <MathDisplay math={d.math} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px]">All 9 Units & 14 Chapters Indexed</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-white/10 text-white font-mono text-xs hover:bg-white/20 transition-colors cursor-pointer"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
