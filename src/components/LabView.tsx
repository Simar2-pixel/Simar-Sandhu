import React, { useState, useEffect } from 'react';
import { 
  Compass, Zap, Activity, Waves as WavesIcon, 
  Eye, Atom, Cpu, Info, Search, Filter, 
  ArrowLeft, ChevronRight, PlayCircle
} from 'lucide-react';
import { CoulombsLaw, ParallelPlate, DipoleField } from './lab/ElectrostaticsSims';
import OpticsPractical from './lab/OpticsPractical';
import CircuitPractical from './lab/CircuitPractical';
import DemonstrationSim from './lab/DemonstrationSim';
import ProjectileMotion from './lab/ProjectileMotion';
import NewtonsLaws from './lab/NewtonsLaws';
import WaveMotion from './lab/WaveMotion';
import OhmLaw from './lab/OhmLaw';
import LorentzForce from './lab/LorentzForce';
import RayTracer from './lab/RayTracer';
import Photoelectric from './lab/Photoelectric';
import LogicGates from './lab/LogicGates';

const labCategories = [
  { 
    id: 'electrostatics', title: 'Electrostatics', icon: Zap, color: 'from-blue-500 to-cyan-500', 
    topics: [
      { id: 'charge_field', title: 'Electric Charges & Fields', sims: [{ id: 'coulombs_law', name: "Coulomb's Law Interaction" }, { id: 'dipole_field', name: 'Electric Dipole Field' }] },
      { id: 'capacitance', title: 'Capacitors', sims: [{ id: 'parallel_plate', name: 'Parallel Plate Capacitor' }] }
    ]
  },
  { 
    id: 'electricity', title: 'Current Electricity', icon: Zap, color: 'from-amber-500 to-yellow-500', 
    topics: [
      { id: 'dc_circuits', title: 'DC Circuits', sims: [{ id: 'ohms_law', name: "Ohm's Law & V-I Graph" }, { id: 'kirchhoff', name: "Kirchhoff's Laws" }] }
    ]
  },
  { 
    id: 'magnetism', title: 'Magnetism', icon: Activity, color: 'from-rose-500 to-pink-500', 
    topics: [
      { id: 'mag_forces', title: 'Magnetic Forces', sims: [{ id: 'lorentz_force', name: 'Lorentz Force on Charge' }, { id: 'biot_savart', name: 'Biot-Savart Law Visualizer' }] }
    ]
  },
  {
    id: 'mechanics', title: 'Mechanics (Class XI Review)', icon: Compass, color: 'from-slate-500 to-gray-500',
    topics: [
      { id: 'kinematics', title: 'Kinematics', sims: [{ id: 'projectile', name: 'Projectile Motion' }] },
      { id: 'dynamics', title: 'Dynamics', sims: [{ id: 'newtons_laws', name: "Newton's Second Law" }] }
    ]
  },
  { 
    id: 'waves', title: 'Electromagnetic Waves', icon: WavesIcon, color: 'from-teal-500 to-emerald-500', 
    topics: [
      { id: 'wave_nature', title: 'Wave Nature', sims: [{ id: 'wave_motion', name: 'Transverse EM Wave' }] }
    ]
  },
  { 
    id: 'optics', title: 'Optics', icon: Eye, color: 'from-indigo-500 to-purple-500', 
    topics: [
      { id: 'ray_optics', title: 'Ray Optics', sims: [
        { id: 'spherical_mirror', name: 'Spherical Mirrors' },
        { id: 'refraction_slab', name: 'Refraction & Glass Slab' },
        { id: 'tir_fibre', name: 'TIR & Optical Fibre' },
        { id: 'ray_tracer', name: 'Thin Lens Ray Tracer' },
        { id: 'prism_sim', name: 'Prism Refraction & Dispersion' }
      ]},
      { id: 'wave_optics', title: 'Wave Optics', sims: [
        { id: 'ydse', name: "Young's Double Slit Experiment" },
        { id: 'diffraction', name: 'Single Slit Diffraction' }
      ]},
      { id: 'instruments', title: 'Optical Instruments', sims: [
        { id: 'microscope', name: 'Compound Microscope' },
        { id: 'telescope', name: 'Astronomical Telescope' }
      ]}
    ]
  },
  { 
    id: 'modern', title: 'Dual Nature & Atoms', icon: Atom, color: 'from-violet-500 to-fuchsia-500', 
    topics: [
      { id: 'dual_nature', title: 'Dual Nature of Radiation', sims: [{ id: 'photoelectric', name: 'Photoelectric Effect' }] },
      { id: 'atoms', title: 'Atoms & Nuclei', sims: [{ id: 'bohr_model', name: 'Bohr Model & Spectra' }, { id: 'radioactivity', name: 'Radioactive Decay' }] }
    ]
  },
  { 
    id: 'electronics', title: 'Electronic Devices', icon: Cpu, color: 'from-emerald-500 to-sky-500', 
    topics: [
      { id: 'semiconductors', title: 'Semiconductors', sims: [{ id: 'pn_junction', name: 'PN Junction & Biasing' }] },
      { id: 'digital', title: 'Digital Electronics', sims: [{ id: 'logic_gates', name: 'Logic Gates & Truth Tables' }] }
    ]
  }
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
  'Verification of Ohm\'s law and resistance from graph',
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

type Section = 'virtual' | 'isc_practicals' | 'demonstration';

export default function LabView() {
  const [activeSection, setActiveSection] = useState<Section>('virtual');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSim, setSelectedSim] = useState<string | null>(null);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeSection, selectedCategory, selectedSim]);


  const activeCategoryObj = labCategories.find(c => c.id === selectedCategory);

  return (
    <div className="space-y-8 pb-24 md:pb-8">
      {!selectedCategory ? (
        <>
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">Physics Laboratory</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold max-w-2xl">
              ISC Class XII standard virtual experiments, official practicals, and conceptual demonstrations.
            </p>
          </div>

          <div className="flex space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
            <button 
              onClick={() => setActiveSection('virtual')}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all whitespace-nowrap ${activeSection === 'virtual' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              Virtual Lab
            </button>
            <button 
              onClick={() => setActiveSection('isc_practicals')}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all whitespace-nowrap ${activeSection === 'isc_practicals' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              ISC Practicals (12)
            </button>
            <button 
              onClick={() => setActiveSection('demonstration')}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all whitespace-nowrap ${activeSection === 'demonstration' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              Demonstrations (6)
            </button>
          </div>

          {activeSection === 'virtual' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {labCategories.map((cat) => {
                const IconComp = cat.icon;
                const totalSims = cat.topics.reduce((acc, topic) => acc + topic.sims.length, 0);
                return (
                  <div
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); setSelectedSim(null); }}
                    className={`group cursor-pointer rounded-3xl p-6 border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-200 flex flex-col justify-between h-48 relative overflow-hidden`}
                  >
                    <div className={`absolute -right-6 -bottom-6 w-24 h-24 bg-gradient-to-br ${cat.color} opacity-10 group-hover:opacity-20 rounded-full blur-xl transition-all duration-300`}></div>
                    <div>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white mt-4">{cat.title}</h3>
                      <p className="text-xs text-slate-500 font-bold">{totalSims} Simulations</p>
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
              <div className="grid grid-cols-1 gap-3">
                {iscPracticals.map((exp, index) => (
                  <div 
                    key={index}
                    onClick={() => { setSelectedCategory('isc_practicals'); setSelectedSim('exp_' + index); }}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-500 cursor-pointer transition-colors flex items-center space-x-4 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 flex items-center justify-center font-black shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-amber-600 dark:group-hover:text-amber-400 flex-1">
                      {exp}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500" />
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
              <div className="grid grid-cols-1 gap-3">
                {demonstrationExperiments.map((exp, index) => (
                  <div 
                    key={index}
                    onClick={() => { setSelectedCategory('demonstration'); setSelectedSim('demo_' + index); }}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 cursor-pointer transition-colors flex items-center space-x-4 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-black shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 flex-1">
                      {exp}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500" />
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
              onClick={() => setSelectedCategory(null)} 
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              Back to Labs
            </button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-800 dark:text-slate-200">
              {activeCategoryObj ? activeCategoryObj.title : selectedCategory === 'isc_practicals' ? 'ISC Practical' : 'Demonstration'}
            </span>
          </div>

          {!selectedSim && activeCategoryObj ? (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-black text-slate-800 dark:text-slate-200 mb-2">{activeCategoryObj.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">Select a topic to explore its interactive simulations.</p>
              </div>
              
              <div className="space-y-8">
                {activeCategoryObj.topics.map(topic => (
                  <div key={topic.id} className="space-y-4">
                    <h4 className="text-sm font-black uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2">{topic.title}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {topic.sims.map(sim => (
                        <div 
                          key={sim.id}
                          onClick={() => { setSelectedSim(sim.id); }}
                          className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 cursor-pointer transition-colors flex flex-col justify-between group relative overflow-hidden"
                        >
                          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150"></div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{sim.name}</span>
                            <PlayCircle className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {(() => {
                switch(selectedSim) {
                  case 'coulombs_law': return <CoulombsLaw />;
                  case 'dipole_field': return <DipoleField />;
                  case 'parallel_plate': return <ParallelPlate />;
                  case 'ohms_law': return <OhmLaw />;
                  case 'lorentz_force': return <LorentzForce />;
                  case 'projectile': return <ProjectileMotion />;
                  case 'newtons_laws': return <NewtonsLaws />;
                  case 'wave_motion': return <WaveMotion />;
                  case 'ray_tracer': return <RayTracer />;
                  case 'photoelectric': return <Photoelectric />;
                  case 'logic_gates': return <LogicGates />;
                  case 'spherical_mirror': return <OpticsPractical title="Spherical Mirrors" type="concave_mirror" trueFocalLength={15} />;
                  case 'prism_sim': return <DemonstrationSim title="Prism Refraction & Dispersion" type="prism" />;
                  case 'refraction_slab': return <DemonstrationSim title="Glass Slab Refraction" type="glass_slab" />;
                  case 'tir_fibre': return <DemonstrationSim title="Total Internal Reflection" type="tir" />;
                  case 'ydse': return <DemonstrationSim title="Young's Double Slit Experiment" type="ydse" />;
                  case 'diffraction': return <DemonstrationSim title="Single Slit Diffraction" type="diffraction" />;
                  case 'microscope': return <DemonstrationSim title="Compound Microscope" type="microscope" />;
                  case 'telescope': return <DemonstrationSim title="Astronomical Telescope" type="telescope" />;
                  case 'bohr_model': return <DemonstrationSim title="Bohr Model" type="bohr" />;
                  case 'radioactivity': return <DemonstrationSim title="Radioactivity" type="radio" />;
                  case 'pn_junction': return <DemonstrationSim title="PN Junction" type="pn_junction" />;
                  case 'kirchhoff': return <CircuitPractical title="Kirchhoff's Laws" type="ohms_law" trueResistance={10} />;
                  case 'biot_savart': return <DemonstrationSim title="Biot-Savart Law" type="biot" />;
                }
                
                if (selectedSim?.startsWith('exp_')) {
                  const idx = parseInt(selectedSim.split('_')[1], 10);
                  const title = iscPracticals[idx];
                  if (title.includes('lens') || title.includes('mirror') || title.includes('Refractive')) {
                    return <OpticsPractical title={title} type={title.includes('concave') ? 'concave_mirror' : 'convex_lens'} trueFocalLength={20} />;
                  }
                  if (title.includes('Ohm') || title.includes('resistance') || title.includes('metre bridge') || title.includes('Potentiometer')) {
                     return <CircuitPractical title={title} type={title.includes('internal') ? 'internal_resistance' : 'ohms_law'} trueResistance={15} />;
                  }
                  return <OpticsPractical title={title} type="convex_lens" trueFocalLength={20} />;
                }

                if (selectedSim?.startsWith('demo_')) {
                  const idx = parseInt(selectedSim.split('_')[1], 10);
                  return <DemonstrationSim title={demonstrationExperiments[idx]} />;
                }

                return null;
              })()}
            </>
          )}
        </div>
      )}
    </div>
  );
}
