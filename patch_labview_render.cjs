const fs = require('fs');

let content = fs.readFileSync('src/components/LabView.tsx', 'utf8');

// Add imports
const importTarget = "import { ChevronRight, Filter, Search, RotateCcw } from 'lucide-react';";
const importReplacement = `import { ChevronRight, Filter, Search, RotateCcw } from 'lucide-react';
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
import LogicGates from './lab/LogicGates';`;
content = content.replace(importTarget, importReplacement);

// Render logic
const renderTarget = `{(() => {
            if (selectedSim.startsWith('exp_')) {`;
            
const renderReplacement = `{(() => {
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
              // Routing others to placeholder generic visualizer or appropriate practicals
              case 'spherical_mirror': return <OpticsPractical title="Spherical Mirrors" type="concave_mirror" trueFocalLength={15} />;
              case 'prism_sim': return <DemonstrationSim title="Prism Refraction & Dispersion" />;
              case 'refraction_slab': return <DemonstrationSim title="Glass Slab Refraction" />;
              case 'tir_fibre': return <DemonstrationSim title="Total Internal Reflection" />;
              case 'ydse': return <DemonstrationSim title="Young's Double Slit Experiment" />;
              case 'diffraction': return <DemonstrationSim title="Single Slit Diffraction" />;
              case 'microscope': return <DemonstrationSim title="Compound Microscope" />;
              case 'telescope': return <DemonstrationSim title="Astronomical Telescope" />;
              case 'bohr_model': return <DemonstrationSim title="Bohr Model" />;
              case 'radioactivity': return <DemonstrationSim title="Radioactivity" />;
              case 'pn_junction': return <DemonstrationSim title="PN Junction" />;
              case 'kirchhoff': return <CircuitPractical title="Kirchhoff's Laws" type="ohms_law" trueResistance={10} />;
              case 'biot_savart': return <DemonstrationSim title="Biot-Savart Law" />;
            }
            if (selectedSim.startsWith('exp_')) {`;

content = content.replace(renderTarget, renderReplacement);

fs.writeFileSync('src/components/LabView.tsx', content);
