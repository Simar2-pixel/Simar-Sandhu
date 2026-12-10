const fs = require('fs');

let content = fs.readFileSync('src/components/LabView.tsx', 'utf8');

const targetStr = `{(() => {
            if (selectedSim === 'projectile') return <ProjectileMotion />;
            if (selectedSim === 'ohms_law') return <OhmLaw />;
            if (selectedSim === 'wave_motion') return <WaveMotion />;
            if (selectedSim === 'newtons_laws') return <NewtonsLaws />;
            if (selectedSim === 'ray_tracer') return <RayTracer />;
            if (selectedSim === 'photoelectric') return <Photoelectric />;
            if (selectedSim === 'lorentz_force') return <LorentzForce />;
            if (selectedSim === 'logic_gates') return <LogicGates />;
            
            if (selectedSim.startsWith('exp_')) {`;

const replStr = `{(() => {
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

content = content.replace(targetStr, replStr);
fs.writeFileSync('src/components/LabView.tsx', content);
