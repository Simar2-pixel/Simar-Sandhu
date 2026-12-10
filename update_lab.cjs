const fs = require('fs');
const content = fs.readFileSync('src/components/LabView.tsx', 'utf8');

const imports = `import ProjectileMotion from './lab/ProjectileMotion';
import OhmLaw from './lab/OhmLaw';
import WaveMotion from './lab/WaveMotion';
import NewtonsLaws from './lab/NewtonsLaws';
import RayTracer from './lab/RayTracer';
import Photoelectric from './lab/Photoelectric';
import LorentzForce from './lab/LorentzForce';
import LogicGates from './lab/LogicGates';
import OpticsPractical from './lab/OpticsPractical';
import CircuitPractical from './lab/CircuitPractical';
import DemonstrationSim from './lab/DemonstrationSim';\n`;

let newContent = content.replace(/(import React.*?from 'react';\nimport \{.*?\} from 'lucide-react';\n)/s, `$1\n${imports}`);

// Delete all the states between `const iscPracticals = [...]` and `return (` that we migrated.
// Specifically from `const [projAngle...` to `const activeCategoryObj...`
// Let's just find the start of Simulation States and end of Game loop

const stateStart = newContent.indexOf('// --- Simulation States ---');
const activeCategoryObjStart = newContent.indexOf('const activeCategoryObj =');

if (stateStart > -1 && activeCategoryObjStart > -1) {
  newContent = newContent.substring(0, stateStart) + newContent.substring(activeCategoryObjStart);
}

// Now replace the `PARAMETERS PANEL` and `SIMULATION STAGE` inside the grid.
const gridStart = newContent.indexOf('<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">');
const gridEnd = newContent.indexOf('</div>\n        </div>\n      )}\n    </div>\n  );\n}');

if (gridStart > -1 && gridEnd > -1) {
  const replacement = `{/* RENDER SIMULATION HERE */}
            {(() => {
              if (selectedSim === 'projectile') return <ProjectileMotion />;
              if (selectedSim === 'ohms_law') return <OhmLaw />;
              if (selectedSim === 'wave_motion') return <WaveMotion />;
              if (selectedSim === 'newtons_laws') return <NewtonsLaws />;
              if (selectedSim === 'ray_tracer') return <RayTracer />;
              if (selectedSim === 'photoelectric') return <Photoelectric />;
              if (selectedSim === 'lorentz_force') return <LorentzForce />;
              if (selectedSim === 'logic_gates') return <LogicGates />;
              
              if (selectedSim.startsWith('exp_')) {
                const idx = parseInt(selectedSim.split('_')[1], 10);
                const title = iscPracticals[idx];
                if (title.includes('lens') || title.includes('mirror') || title.includes('Refractive')) {
                  return <OpticsPractical title={title} type={title.includes('concave') ? 'concave_mirror' : 'convex_lens'} trueFocalLength={20} />;
                }
                if (title.includes('Ohm') || title.includes('resistance') || title.includes('metre bridge') || title.includes('Potentiometer')) {
                   return <CircuitPractical title={title} type={title.includes('internal') ? 'internal_resistance' : 'ohms_law'} trueResistance={15} />;
                }
                // fallback
                return <OpticsPractical title={title} type="convex_lens" trueFocalLength={20} />;
              }

              if (selectedSim.startsWith('demo_')) {
                const idx = parseInt(selectedSim.split('_')[1], 10);
                return <DemonstrationSim title={demonstrationExperiments[idx]} />;
              }

              return <div className="p-8 text-center text-slate-500">Select a simulation</div>;
            })()}
`;
  newContent = newContent.substring(0, gridStart) + replacement + newContent.substring(gridEnd);
}

// Oh wait, `handleReset` is used by the `Back to Labs` button. I need to keep `const handleReset = () => { ... }` or just remove it from `Back to Labs`.
// The Back button had: `onClick={() => { setSelectedCategory(null); handleReset(); }}`
// I can just change it to `onClick={() => setSelectedCategory(null)}`
newContent = newContent.replace('onClick={() => { setSelectedCategory(null); handleReset(); }}', 'onClick={() => setSelectedCategory(null)}');

fs.writeFileSync('src/components/LabView.tsx', newContent);
