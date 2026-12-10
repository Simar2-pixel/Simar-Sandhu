const fs = require('fs');

const content = `import React, { useState, useEffect, useRef } from 'react';
import { 
  Beaker, 
  Compass, 
  Zap, 
  Waves as WavesIcon, 
  Eye, 
  Atom, 
  Cpu, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  ArrowLeft,
  ChevronRight,
  Activity,
  Maximize2,
  Info,
  Microscope,
  Thermometer,
  Wrench
} from 'lucide-react';

type LabSection = 'virtual' | 'isc_practicals' | 'demonstration';

export default function LabView() {
  const [activeSection, setActiveSection] = useState<LabSection>('virtual');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSim, setSelectedSim] = useState<string>('');

  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Virtual Lab Categories
  const virtualCategories = [
    { id: 'mechanics', title: 'Mechanics', icon: Compass, color: 'from-blue-500 to-cyan-500' },
    { id: 'electricity', title: 'Electricity', icon: Zap, color: 'from-amber-500 to-yellow-500' },
    { id: 'magnetism', title: 'Magnetism', icon: Activity, color: 'from-rose-500 to-pink-500' },
    { id: 'waves', title: 'Waves', icon: WavesIcon, color: 'from-teal-500 to-emerald-500' },
    { id: 'optics', title: 'Optics', icon: Eye, color: 'from-indigo-500 to-purple-500' },
    { id: 'modern', title: 'Modern Physics', icon: Atom, color: 'from-violet-500 to-fuchsia-500' },
    { id: 'electronics', title: 'Electronics', icon: Cpu, color: 'from-emerald-500 to-sky-500' }
  ];

  const iscPracticals = [
    'Focal length of convex lens using u-v method',
    'Focal length of convex lens using displacement method',
    'Focal length of convex lens using an auxiliary convex lens',
    'Focal length of concave lens using an auxiliary convex lens',
    'Focal length of concave mirror using u-v method',
    'Refractive index of a liquid using a convex lens and plane mirror',
    'Focal length of convex mirror using a convex lens',
    'Metre bridge determination of resistance and specific resistance',
    'Verification of Ohm\\'s law and resistance from graph',
    'Internal resistance of a cell using potentiometer',
    'Potentiometer potential-gradient experiment',
    'Laws of combination of resistances using metre bridge'
  ];

  const demonstrationExperiments = [
    'Convert galvanometer into ammeter and voltmeter',
    'I-V characteristics of semiconductor diode',
    'Refractive index of glass slab using travelling microscope',
    'Identification of diode, LED, transistor, IC, resistor and capacitor',
    'Multimeter identification/testing of electronic components',
    'Charging and discharging of a capacitor'
  ];

  const handleBack = () => {
    setSelectedCategory(null);
    setSelectedSim('');
    setIsPlaying(false);
  };

  return (
    <div className="space-y-8 pb-24 md:pb-8">
      
      {!selectedCategory && !selectedSim ? (
        <>
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">Physics Laboratory</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold max-w-2xl">
              ISC Class XII standard virtual experiments, official practicals, and conceptual demonstrations.
            </p>
          </div>

          <div className="flex space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <button 
              onClick={() => setActiveSection('virtual')}
              className={\`px-4 py-2 text-sm font-bold rounded-xl transition-all \${activeSection === 'virtual' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}\`}
            >
              Virtual Lab
            </button>
            <button 
              onClick={() => setActiveSection('isc_practicals')}
              className={\`px-4 py-2 text-sm font-bold rounded-xl transition-all \${activeSection === 'isc_practicals' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}\`}
            >
              ISC Practicals
            </button>
            <button 
              onClick={() => setActiveSection('demonstration')}
              className={\`px-4 py-2 text-sm font-bold rounded-xl transition-all \${activeSection === 'demonstration' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}\`}
            >
              Demonstration
            </button>
          </div>

          {activeSection === 'virtual' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {virtualCategories.map((cat) => {
                const IconComp = cat.icon;
                return (
                  <div
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); setSelectedSim('generic_sim'); }}
                    className="group cursor-pointer rounded-2xl p-6 border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all duration-200 flex flex-col justify-between h-48 relative overflow-hidden shadow-sm hover:shadow-md"
                  >
                    <div className={\`absolute -right-6 -bottom-6 w-24 h-24 bg-gradient-to-br \${cat.color} opacity-10 group-hover:opacity-20 rounded-full blur-xl transition-all duration-300\`}></div>
                    
                    <div>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-blue-600 mb-4 transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white">{cat.title}</h3>
                    </div>
                    <div className="flex items-center text-xs font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                      <span>Open Simulations &rarr;</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeSection === 'isc_practicals' && (
            <div className="space-y-4">
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 p-4 rounded-xl flex items-start space-x-3">
                <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-amber-800 dark:text-amber-300 leading-relaxed">
                  These 12 experiments are prescribed by the CISCE for the ISC Class XII Physics practical examination.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {iscPracticals.map((exp, index) => (
                  <div 
                    key={index}
                    onClick={() => { setSelectedCategory('isc_practicals'); setSelectedSim('exp_' + index); }}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-500 cursor-pointer transition-colors flex items-start space-x-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 flex items-center justify-center font-black shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-amber-600 dark:group-hover:text-amber-400">
                      {exp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'demonstration' && (
            <div className="space-y-4">
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 p-4 rounded-xl flex items-start space-x-3">
                <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300 leading-relaxed">
                  These 6 demonstration experiments are required by the CISCE syllabus to be shown to students.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {demonstrationExperiments.map((exp, index) => (
                  <div 
                    key={index}
                    onClick={() => { setSelectedCategory('demonstration'); setSelectedSim('demo_' + index); }}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 cursor-pointer transition-colors flex items-start space-x-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-black shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      {exp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-xs font-black text-slate-400 uppercase tracking-wider">
            <button 
              onClick={handleBack} 
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              Back to Labs
            </button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-800 dark:text-slate-200">{selectedCategory}</span>
          </div>

          <div className="bg-slate-950 rounded-3xl p-6 relative h-[500px] flex items-center justify-center border border-slate-900 shadow-xl overflow-hidden">
            <div className="text-center space-y-4 relative z-10">
              <Microscope className="w-16 h-16 text-slate-700 mx-auto opacity-50" />
              <h3 className="text-xl font-black text-slate-400 uppercase tracking-widest">Simulation Canvas</h3>
              <p className="text-slate-600 max-w-md mx-auto text-sm font-semibold">
                Interactive visualization parameters and real-time scope outputs will be rendered here. Adjust the controls to manipulate the physical environment.
              </p>
              <div className="flex justify-center space-x-4 pt-4">
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-colors">Start Experiment</button>
                <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-6 py-2.5 rounded-xl font-bold text-sm transition-colors border border-slate-700">View Data Table</button>
              </div>
            </div>
            
            {/* Grid overlay for aesthetic */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">Apparatus</h4>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2 list-disc pl-4 font-medium">
                <li>Virtual testing equipment</li>
                <li>Variable parameter controls</li>
                <li>Digital multimeter & oscilloscope</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">Parameters</h4>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>Variable X</span>
                    <span>50.0</span>
                  </div>
                  <input type="range" className="w-full accent-blue-600" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>Variable Y</span>
                    <span>12.5</span>
                  </div>
                  <input type="range" className="w-full accent-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm uppercase tracking-wider">Calculations</h4>
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800">
                  <span>Resulting Force:</span>
                  <span className="text-blue-600">42.5 N</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800">
                  <span>Efficiency:</span>
                  <span className="text-emerald-600">85%</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Error Margin:</span>
                  <span className="text-rose-600">±0.2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
`;

fs.writeFileSync('src/components/LabView.tsx', content);
