const fs = require('fs');

const content = `import React, { useState, useEffect, useRef } from 'react';
import { 
  Beaker, Compass, Zap, Waves as WavesIcon, Eye, Atom, Cpu, 
  Play, Pause, RotateCcw, Sparkles, ArrowLeft, ChevronRight, Activity, Info
} from 'lucide-react';

type LabSection = 'virtual' | 'isc_practicals' | 'demonstration';

export default function LabView() {
  const [activeSection, setActiveSection] = useState<LabSection>('virtual');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSim, setSelectedSim] = useState<string>('');
  
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const animationRef = useRef<number | null>(null);

  // --- Virtual Lab Categories ---
  const virtualCategories = [
    { id: 'mechanics', title: 'Mechanics', icon: Compass, color: 'from-blue-500 to-cyan-500', 
      sims: [{ id: 'newtons_laws', name: "Newton's Second Law" }, { id: 'projectile', name: 'Projectile Motion' }] 
    },
    { id: 'electricity', title: 'Electricity', icon: Zap, color: 'from-amber-500 to-yellow-500', 
      sims: [{ id: 'ohms_law', name: "Ohm's Law Circuit" }] 
    },
    { id: 'magnetism', title: 'Magnetism', icon: Activity, color: 'from-rose-500 to-pink-500', 
      sims: [{ id: 'lorentz_force', name: 'Lorentz Force' }] 
    },
    { id: 'waves', title: 'Waves', icon: WavesIcon, color: 'from-teal-500 to-emerald-500', 
      sims: [{ id: 'wave_motion', name: 'Transverse Wave' }] 
    },
    { id: 'optics', title: 'Optics', icon: Eye, color: 'from-indigo-500 to-purple-500', 
      sims: [{ id: 'ray_tracer', name: 'Thin Lens Ray Tracer' }] 
    },
    { id: 'modern', title: 'Modern Physics', icon: Atom, color: 'from-violet-500 to-fuchsia-500', 
      sims: [{ id: 'photoelectric', name: 'Photoelectric Effect' }] 
    },
    { id: 'electronics', title: 'Electronics', icon: Cpu, color: 'from-emerald-500 to-sky-500', 
      sims: [{ id: 'logic_gates', name: 'Logic Gates' }] 
    }
  ];

  // --- ISC Practicals ---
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

  // --- Simulation States ---
  // Mechanics
  const [projAngle, setProjAngle] = useState<number>(45);
  const [projVelocity, setProjVelocity] = useState<number>(20);
  const [projGravity, setProjGravity] = useState<number>(9.8);
  
  const [newtonForce, setNewtonForce] = useState<number>(30);
  const [newtonMass, setNewtonMass] = useState<number>(10);
  const [newtonFriction, setNewtonFriction] = useState<number>(0.1);
  const [newtonVelocity, setNewtonVelocity] = useState<number>(0);
  const [newtonPosition, setNewtonPosition] = useState<number>(0);

  // Electricity
  const [ohmVoltage, setOhmVoltage] = useState<number>(9);
  const [ohmResistance, setOhmResistance] = useState<number>(120);
  const [electronOffset, setElectronOffset] = useState<number>(0);
  const ohmCurrent = ohmVoltage / ohmResistance;

  // Optics
  const [lensFocal, setLensFocal] = useState<number>(60);
  const [objDistance, setObjDistance] = useState<number>(120);
  const [objHeight, setObjHeight] = useState<number>(30);
  const isVirtual = objDistance <= lensFocal;
  const imageDistance = objDistance === lensFocal ? Infinity : (objDistance * lensFocal) / (objDistance - lensFocal);
  const opticsMagnification = objDistance === lensFocal ? 0 : -imageDistance / objDistance;
  const imageHeight = objHeight * opticsMagnification;

  // Modern Physics (Photoelectric)
  const [wavelength, setWavelength] = useState<number>(350);
  const [intensity, setIntensity] = useState<number>(60);
  const workFunction = 2.3; // eV
  const planckConstant = 1240; // eV*nm
  const photonEnergy = planckConstant / wavelength;
  const isEjecting = photonEnergy > workFunction;

  // Game loop
  useEffect(() => {
    if (isPlaying) {
      let lastTime = performance.now();
      const loop = (now: number) => {
        const delta = (now - lastTime) / 1000;
        lastTime = now;
        setSimTime(prev => prev + delta);

        if (selectedSim === 'newtons_laws') {
          const normalForce = newtonMass * 9.8;
          const frictionForce = newtonFriction * normalForce;
          const netForce = Math.max(0, newtonForce - frictionForce);
          const acceleration = netForce / newtonMass;

          setNewtonVelocity(v => {
            const nextVel = v + acceleration * delta;
            setNewtonPosition(x => (x + nextVel * delta * 50) % 500);
            return nextVel;
          });
        }
        
        if (selectedSim === 'ohms_law') {
          setElectronOffset(offset => (offset + ohmCurrent * 140 * delta) % 100);
        }

        animationRef.current = requestAnimationFrame(loop);
      };
      animationRef.current = requestAnimationFrame(loop);
    } else {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, selectedSim, newtonForce, newtonMass, newtonFriction, ohmCurrent]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
    setNewtonVelocity(0);
    setNewtonPosition(0);
  };

  const activeCategoryObj = virtualCategories.find(c => c.id === selectedCategory);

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
              className={\`px-4 py-2 text-sm font-bold rounded-xl transition-all whitespace-nowrap \${activeSection === 'virtual' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}\`}
            >
              Virtual Lab
            </button>
            <button 
              onClick={() => setActiveSection('isc_practicals')}
              className={\`px-4 py-2 text-sm font-bold rounded-xl transition-all whitespace-nowrap \${activeSection === 'isc_practicals' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}\`}
            >
              ISC Practicals (12)
            </button>
            <button 
              onClick={() => setActiveSection('demonstration')}
              className={\`px-4 py-2 text-sm font-bold rounded-xl transition-all whitespace-nowrap \${activeSection === 'demonstration' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}\`}
            >
              Demonstrations (6)
            </button>
          </div>

          {activeSection === 'virtual' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {virtualCategories.map((cat) => {
                const IconComp = cat.icon;
                return (
                  <div
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); setSelectedSim(cat.sims[0].id); }}
                    className={\`group cursor-pointer rounded-2xl p-6 border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-200 flex flex-col justify-between h-48 relative overflow-hidden\`}
                  >
                    <div className={\`absolute -right-6 -bottom-6 w-24 h-24 bg-gradient-to-br \${cat.color} opacity-10 group-hover:opacity-20 rounded-full blur-xl transition-all duration-300\`}></div>
                    <div>
                      <div className={\`w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm\`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white mt-4">{cat.title}</h3>
                      <p className="text-xs text-slate-500 font-bold">{cat.sims.length} Simulations</p>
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
              onClick={() => { setSelectedCategory(null); handleReset(); }} 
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* PARAMETERS PANEL */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
              
              {activeCategoryObj?.sims && activeCategoryObj.sims.length > 1 && (
                <div className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <label className="text-[10px] font-black uppercase text-slate-400">Select Simulation</label>
                  <select 
                    value={selectedSim} 
                    onChange={e => { setSelectedSim(e.target.value); handleReset(); }}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-bold"
                  >
                    {activeCategoryObj.sims.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              )}

              {/* Dynamic Controls based on selectedSim */}
              <div className="space-y-5">
                {selectedSim === 'newtons_laws' && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Push Force (N)</span><span>{newtonForce} N</span>
                      </div>
                      <input type="range" min="5" max="100" value={newtonForce} onChange={e => { setNewtonForce(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Mass (kg)</span><span>{newtonMass} kg</span>
                      </div>
                      <input type="range" min="2" max="50" value={newtonMass} onChange={e => { setNewtonMass(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Friction (μ)</span><span>{newtonFriction}</span>
                      </div>
                      <input type="range" min="0" max="0.5" step="0.05" value={newtonFriction} onChange={e => { setNewtonFriction(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                  </>
                )}

                {selectedSim === 'projectile' && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Angle (θ)</span><span>{projAngle}°</span>
                      </div>
                      <input type="range" min="10" max="85" value={projAngle} onChange={e => { setProjAngle(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Velocity (v₀)</span><span>{projVelocity} m/s</span>
                      </div>
                      <input type="range" min="10" max="40" value={projVelocity} onChange={e => { setProjVelocity(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                  </>
                )}
                
                {selectedSim === 'ohms_law' && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Voltage (V)</span><span>{ohmVoltage} V</span>
                      </div>
                      <input type="range" min="1.5" max="24" step="0.5" value={ohmVoltage} onChange={e => { setOhmVoltage(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Resistance (Ω)</span><span>{ohmResistance} Ω</span>
                      </div>
                      <input type="range" min="10" max="300" step="5" value={ohmResistance} onChange={e => { setOhmResistance(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                  </>
                )}

                {selectedSim === 'ray_tracer' && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Focal Length (f)</span><span>{lensFocal} cm</span>
                      </div>
                      <input type="range" min="20" max="100" value={lensFocal} onChange={e => { setLensFocal(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Object Distance (d₀)</span><span>{objDistance} cm</span>
                      </div>
                      <input type="range" min="10" max="250" value={objDistance} onChange={e => { setObjDistance(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                  </>
                )}

                {selectedSim === 'photoelectric' && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Wavelength (λ)</span><span>{wavelength} nm</span>
                      </div>
                      <input type="range" min="200" max="750" value={wavelength} onChange={e => { setWavelength(Number(e.target.value)); handleReset(); }} className="w-full" />
                    </div>
                  </>
                )}
                
                {selectedSim.startsWith('exp_') || selectedSim.startsWith('demo_') ? (
                  <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                    This represents a physical practical experiment setup. In a real lab, you would adjust the apparatus directly.
                  </div>
                ) : null}
              </div>

              {['newtons_laws', 'projectile', 'ohms_law'].includes(selectedSim) && (
                <div className="flex space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button onClick={() => setIsPlaying(!isPlaying)} className={\`flex-1 font-bold py-2 rounded-xl text-white transition-all \${isPlaying ? 'bg-amber-600' : 'bg-blue-600'}\`}>
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button onClick={handleReset} className="px-4 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <RotateCcw className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  </button>
                </div>
              )}
            </div>

            {/* SIMULATION STAGE */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-slate-950 rounded-3xl p-6 relative h-96 overflow-hidden border border-slate-900 shadow-lg flex flex-col items-center justify-center">
                {selectedSim === 'newtons_laws' && (
                  <svg className="w-full h-full" viewBox="0 0 500 200">
                    <line x1="0" y1="150" x2="500" y2="150" stroke="#334155" strokeWidth="4" />
                    <rect x={50 + newtonPosition} y="90" width="60" height="60" fill="#3b82f6" rx="4" />
                    {newtonForce > 0 && (
                      <path d={\`M\${20 + newtonPosition} 120 L\${45 + newtonPosition} 120 L\${40 + newtonPosition} 115 M\${45 + newtonPosition} 120 L\${40 + newtonPosition} 125\`} stroke="#ef4444" strokeWidth="3" fill="none" />
                    )}
                    <text x={80 + newtonPosition} y="125" fill="white" fontSize="14" textAnchor="middle" fontWeight="bold">{newtonMass}kg</text>
                  </svg>
                )}
                
                {selectedSim === 'ohms_law' && (
                  <svg className="w-full h-full" viewBox="0 0 400 300">
                    <rect x="100" y="50" width="200" height="150" fill="none" stroke="#64748b" strokeWidth="4" />
                    <rect x="80" y="100" width="40" height="50" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="100" y="130" fill="white" fontSize="14" textAnchor="middle">{ohmVoltage}V</text>
                    <path d="M 170 50 L 180 30 L 190 70 L 200 30 L 210 70 L 220 30 L 230 50" fill="none" stroke="#f59e0b" strokeWidth="4" />
                    <text x="200" y="20" fill="white" fontSize="14" textAnchor="middle">{ohmResistance}Ω</text>
                    {isPlaying && (
                      <circle cx={100 + (electronOffset * 2)} cy="200" r="4" fill="#60a5fa" />
                    )}
                  </svg>
                )}

                {selectedSim === 'ray_tracer' && (
                  <svg className="w-full h-full" viewBox="-250 -100 500 200">
                    <line x1="-250" y1="0" x2="250" y2="0" stroke="#475569" strokeWidth="2" />
                    <path d="M 0 -80 Q 20 0 0 80 Q -20 0 0 -80" fill="#3b82f6" opacity="0.3" />
                    <circle cx={-lensFocal} cy="0" r="3" fill="#f87171" />
                    <circle cx={lensFocal} cy="0" r="3" fill="#f87171" />
                    <line x1={-objDistance} y1="0" x2={-objDistance} y2={-objHeight} stroke="#60a5fa" strokeWidth="4" />
                    {objDistance !== lensFocal && (
                      <line x1={imageDistance} y1="0" x2={imageDistance} y2={-imageHeight} stroke="#34d399" strokeWidth="4" strokeDasharray={isVirtual ? "5,5" : "none"} />
                    )}
                    <line x1={-objDistance} y1={-objHeight} x2="0" y2={-objHeight} stroke="#fbbf24" strokeWidth="1" />
                    <line x1="0" y1={-objHeight} x2={lensFocal} y2="0" stroke="#fbbf24" strokeWidth="1" />
                    <line x1={lensFocal} y1="0" x2={250} y2={(-objHeight / lensFocal) * (250 - lensFocal)} stroke="#fbbf24" strokeWidth="1" />
                  </svg>
                )}

                {selectedSim === 'photoelectric' && (
                  <div className="w-full h-full flex flex-col items-center justify-center space-y-4">
                    <div className="text-white font-mono text-sm">Photon Energy: {photonEnergy.toFixed(2)} eV</div>
                    <div className="text-white font-mono text-sm">Work Function: {workFunction.toFixed(2)} eV</div>
                    {isEjecting ? (
                      <div className="text-emerald-400 font-bold animate-pulse">Electrons are being ejected! (KE = {(photonEnergy - workFunction).toFixed(2)} eV)</div>
                    ) : (
                      <div className="text-rose-400 font-bold">No emission (Frequency too low)</div>
                    )}
                  </div>
                )}

                {(selectedSim.startsWith('exp_') || selectedSim.startsWith('demo_') || selectedSim === 'projectile') && (
                  <div className="text-slate-500 font-bold text-sm text-center">
                    <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>Apparatus Setup Visualization</p>
                  </div>
                )}
              </div>

              {/* Readouts */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                  <p className="text-[10px] uppercase font-black text-slate-400">Time / Status</p>
                  <p className="text-lg font-mono font-bold text-slate-700 dark:text-slate-200">{simTime.toFixed(2)}s</p>
                </div>
                {selectedSim === 'ohms_law' && (
                  <>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                      <p className="text-[10px] uppercase font-black text-slate-400">Current (I)</p>
                      <p className="text-lg font-mono font-bold text-blue-600">{ohmCurrent.toFixed(3)} A</p>
                    </div>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                      <p className="text-[10px] uppercase font-black text-slate-400">Power (P)</p>
                      <p className="text-lg font-mono font-bold text-amber-600">{(ohmVoltage * ohmCurrent).toFixed(2)} W</p>
                    </div>
                  </>
                )}
                {selectedSim === 'ray_tracer' && (
                  <>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                      <p className="text-[10px] uppercase font-black text-slate-400">Image Distance (v)</p>
                      <p className="text-lg font-mono font-bold text-blue-600">{imageDistance === Infinity ? 'Infinity' : imageDistance.toFixed(1)} cm</p>
                    </div>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                      <p className="text-[10px] uppercase font-black text-slate-400">Magnification (m)</p>
                      <p className="text-lg font-mono font-bold text-indigo-600">{opticsMagnification.toFixed(2)}</p>
                    </div>
                  </>
                )}
                {selectedSim === 'newtons_laws' && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                    <p className="text-[10px] uppercase font-black text-slate-400">Velocity (v)</p>
                    <p className="text-lg font-mono font-bold text-emerald-600">{newtonVelocity.toFixed(2)} m/s</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
`

fs.writeFileSync('src/components/LabView.tsx', content);
