const fs = require('fs');
let content = fs.readFileSync('src/data/physicsData.ts', 'utf8');

// Add visualizationId & simulationId to coulombs_law
content = content.replace("id: 'coulombs_law',", "id: 'coulombs_law',\n    visualizationId: 'coulombs_law',\n    simulationId: 'coulombs_law',");

// gauss_law
content = content.replace("id: 'gauss_law',", "id: 'gauss_law',\n    visualizationId: 'gauss_law',\n    simulationId: 'gauss_law',");

// ohms_law
content = content.replace("id: 'ohms_law',", "id: 'ohms_law',\n    visualizationId: 'ohms_law',\n    simulationId: 'ohms_law',\n    practicalId: 'ohms_law',");

// biot_savart
content = content.replace("id: 'biot_savart',", "id: 'biot_savart',\n    visualizationId: 'biot_savart',\n    simulationId: 'biot_savart',");

// lens_formula
content = content.replace("id: 'lens_formula',", "id: 'lens_formula',\n    visualizationId: 'lens_formula',\n    simulationId: 'ray_tracer',\n    practicalId: 'lens_formula',");

// photoelectric
content = content.replace("id: 'photoelectric',", "id: 'photoelectric',\n    visualizationId: 'photoelectric',\n    simulationId: 'photoelectric',");

// bohr_energy
content = content.replace("id: 'bohr_energy',", "id: 'bohr_energy',\n    visualizationId: 'bohr_energy',\n    simulationId: 'bohr_model',");

fs.writeFileSync('src/data/physicsData.ts', content);
