const fs = require('fs');

let content = fs.readFileSync('src/components/LabView.tsx', 'utf8');

// Replace categories structure
const categoriesStart = content.indexOf('const categories = [');
const categoriesEnd = content.indexOf('const iscPracticals = [');

const newCategories = `const labCategories = [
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
`;

content = content.substring(0, categoriesStart) + newCategories + content.substring(categoriesEnd);

// Replace selectedCategory state logic to handle topic view
const stateSearch = `const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSim, setSelectedSim] = useState<string | null>(null);`;
const stateReplacement = `const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedSim, setSelectedSim] = useState<string | null>(null);`;
content = content.replace(stateSearch, stateReplacement);

// Render Category View
const oldGrid = `{categories.map((category) => (
              <div 
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:shadow-lg hover:border-blue-500 dark:hover:border-blue-500 transition-all cursor-pointer group flex flex-col"
              >
                <div className={\`w-14 h-14 rounded-2xl bg-gradient-to-br \${category.color} flex items-center justify-center text-white mb-6 shadow-sm group-hover:scale-110 transition-transform\`}>
                  <category.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-slate-800 dark:text-slate-200 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{category.title}</h3>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-auto">{category.sims.length} Simulation{category.sims.length !== 1 ? 's' : ''}</p>
              </div>
            ))}`;
            
const newGrid = `{labCategories.map((category) => {
              const simCount = category.topics.reduce((acc, topic) => acc + topic.sims.length, 0);
              return (
                <div 
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:shadow-lg hover:border-blue-500 dark:hover:border-blue-500 transition-all cursor-pointer group flex flex-col"
                >
                  <div className={\`w-14 h-14 rounded-2xl bg-gradient-to-br \${category.color} flex items-center justify-center text-white mb-6 shadow-sm group-hover:scale-110 transition-transform\`}>
                    <category.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black text-slate-800 dark:text-slate-200 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{category.title}</h3>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-auto">{simCount} Simulation{simCount !== 1 ? 's' : ''}</p>
                </div>
              );
            })}`;
content = content.replace(oldGrid, newGrid);

const oldActiveCategoryObj = `const activeCategoryObj = categories.find(c => c.id === selectedCategory);`;
const newActiveCategoryObj = `const activeCategoryObj = labCategories.find(c => c.id === selectedCategory);`;
content = content.replace(oldActiveCategoryObj, newActiveCategoryObj);

// Now, handle the view when a category is selected but a sim is not.
const oldSimList = `{activeSection === 'simulations' && (
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-800 dark:text-slate-200 mb-4">{activeCategoryObj?.title} Simulations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeCategoryObj?.sims.map(sim => (
                  <div 
                    key={sim.id}
                    onClick={() => setSelectedSim(sim.id)}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 cursor-pointer transition-colors flex items-center justify-between group"
                  >
                    <span className="font-bold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{sim.name}</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
                  </div>
                ))}
              </div>
            </div>
          )}`;
          
const newSimList = `{activeSection === 'simulations' && activeCategoryObj && (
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
                          onClick={() => {
                            setSelectedTopic(topic.id);
                            setSelectedSim(sim.id);
                          }}
                          className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 cursor-pointer transition-colors flex flex-col justify-between group relative overflow-hidden"
                        >
                          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150"></div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{sim.name}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}`;
content = content.replace(oldSimList, newSimList);


fs.writeFileSync('src/components/LabView.tsx', content);
