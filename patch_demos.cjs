const fs = require('fs');
let content = fs.readFileSync('src/components/lab/DemonstrationSim.tsx', 'utf8');

const demoAdditions = `
    if (simType.includes('galvanometer') || simType.includes('ammeter') || simType.includes('voltmeter')) {
      const isAmmeter = val < 50;
      return (
        <svg className="w-full h-full" viewBox="0 0 400 300">
          <text x="200" y="30" fill="white" textAnchor="middle" fontSize="16" fontWeight="bold">Conversion of Galvanometer</text>
          
          {/* Main Circuit */}
          <line x1="50" y1="150" x2="100" y2="150" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="300" y1="150" x2="350" y2="150" stroke="#cbd5e1" strokeWidth="3" />
          
          {/* Galvanometer */}
          <circle cx="200" cy="150" r="30" fill="none" stroke="#ef4444" strokeWidth="3" />
          <text x="200" y="155" fill="#ef4444" textAnchor="middle" fontSize="20" fontWeight="bold">G</text>
          <line x1="170" y1="150" x2="100" y2="150" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="230" y1="150" x2="300" y2="150" stroke="#cbd5e1" strokeWidth="3" />
          
          {isAmmeter ? (
            <g>
              {/* Shunt Resistance Parallel */}
              <line x1="120" y1="150" x2="120" y2="220" stroke="#3b82f6" strokeWidth="3" />
              <line x1="280" y1="150" x2="280" y2="220" stroke="#3b82f6" strokeWidth="3" />
              <line x1="120" y1="220" x2="160" y2="220" stroke="#3b82f6" strokeWidth="3" />
              <path d="M 160 220 L 170 210 L 190 230 L 210 210 L 230 230 L 240 220" fill="none" stroke="#3b82f6" strokeWidth="3" />
              <line x1="240" y1="220" x2="280" y2="220" stroke="#3b82f6" strokeWidth="3" />
              <text x="200" y="250" fill="#3b82f6" textAnchor="middle" fontSize="12" fontWeight="bold">Shunt (Low S)</text>
              <text x="200" y="190" fill="#94a3b8" textAnchor="middle" fontSize="12">Parallel Connection -> AMMETER</text>
            </g>
          ) : (
            <g>
              {/* Series Resistance */}
              <line x1="260" y1="150" x2="270" y2="140" stroke="#3b82f6" strokeWidth="3" />
              <path d="M 270 140 L 290 160 L 310 140 L 330 160 L 340 150" fill="none" stroke="#3b82f6" strokeWidth="3" />
              <line x1="340" y1="150" x2="350" y2="150" stroke="#3b82f6" strokeWidth="3" />
              <text x="300" y="120" fill="#3b82f6" textAnchor="middle" fontSize="12" fontWeight="bold">High Resistance (R)</text>
              <text x="300" y="180" fill="#94a3b8" textAnchor="middle" fontSize="12">Series Connection -> VOLTMETER</text>
            </g>
          )}
        </svg>
      );
    }

    if (simType.includes('diode') && simType.includes('i-v')) {
      const isForward = val > 50;
      const v = isForward ? ((val - 50) / 10).toFixed(1) : (-(50 - val)).toFixed(0);
      return (
        <svg className="w-full h-full" viewBox="0 0 400 300">
          <text x="200" y="30" fill="white" textAnchor="middle" fontSize="16" fontWeight="bold">PN Junction I-V Characteristics</text>
          
          <rect x="100" y="50" width="200" height="150" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          
          <rect x="180" y="40" width="40" height="20" fill="#1e293b" />
          <line x1="190" y1="35" x2="190" y2="65" stroke={isForward ? "#ef4444" : "#3b82f6"} strokeWidth="4" />
          <line x1="210" y1="40" x2="210" y2="60" stroke={!isForward ? "#ef4444" : "#3b82f6"} strokeWidth="2" />
          <text x="200" y="25" fill="white" textAnchor="middle" fontSize="12">{isForward ? 'Forward Bias' : 'Reverse Bias'} (V = {v} V)</text>

          <rect x="180" y="190" width="40" height="20" fill="#1e293b" />
          <polygon points="190,190 190,210 210,200" fill="#f59e0b" />
          <line x1="210" y1="190" x2="210" y2="210" stroke="#f59e0b" strokeWidth="2" />
          
          <g transform="translate(50, 250)">
            <line x1="0" y1="0" x2="300" y2="0" stroke="#94a3b8" strokeWidth="1" />
            <line x1="150" y1="-50" x2="150" y2="50" stroke="#94a3b8" strokeWidth="1" />
            <path d="M 0 0 Q 140 0 150 0 Q 180 -2 200 -40" fill="none" stroke="#ef4444" strokeWidth="2" />
            <circle cx={isForward ? 150 + (val-50)*1.5 : 150 - (50-val)*2} cy={isForward ? Math.max(-40, -(val-50)) : 0} r="4" fill="#3b82f6" />
          </g>
        </svg>
      );
    }
    
    if (simType.includes('travelling') || simType.includes('microscope') && simType.includes('refract')) {
      return (
        <svg className="w-full h-full" viewBox="0 0 400 300">
           <text x="200" y="30" fill="white" textAnchor="middle" fontSize="16" fontWeight="bold">Travelling Microscope</text>
           <rect x="150" y="200" width="100" height="50" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2" />
           <line x1="120" y1="250" x2="280" y2="250" stroke="#cbd5e1" strokeWidth="2" />
           
           <circle cx="200" cy="250" r="3" fill="#ef4444" />
           <circle cx="200" cy="217" r="3" fill="#f59e0b" opacity="0.5" />
           <text x="210" y="255" fill="#ef4444" fontSize="10">Real Mark (R1)</text>
           <text x="210" y="215" fill="#f59e0b" fontSize="10">Apparent Mark (R2)</text>
           
           <rect x="185" y={50 + val} width="30" height="80" fill="#475569" />
           <line x1="175" y1={130 + val} x2="225" y2={130 + val} stroke="#94a3b8" strokeWidth="4" />
           <text x="250" y={100 + val} fill="white" fontSize="12">Focused: {val < 30 ? 'Surface' : val < 70 ? 'Apparent' : 'Real'}</text>
           
           <line x1="350" y1="50" x2="350" y2="250" stroke="#cbd5e1" strokeWidth="2" />
           {Array.from({length: 20}).map((_, i) => (
             <line key={i} x1={350} y1={50 + i*10} x2={i%5===0 ? 340 : 345} y2={50 + i*10} stroke="#cbd5e1" strokeWidth="1" />
           ))}
           <polygon points={\`350,\${100+val} 360,\${95+val} 360,\${105+val}\`} fill="#ef4444" />
        </svg>
      );
    }

    if (simType.includes('identification') || simType.includes('component')) {
      return (
        <svg className="w-full h-full" viewBox="0 0 400 300">
           <text x="200" y="30" fill="white" textAnchor="middle" fontSize="16" fontWeight="bold">Electronic Components</text>
           
           <g transform="translate(50, 80)" opacity={val < 20 ? 1 : 0.2}>
             <rect x="0" y="0" width="80" height="30" rx="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
             <line x1="20" y1="0" x2="20" y2="30" stroke="#ef4444" strokeWidth="4" />
             <line x1="40" y1="0" x2="40" y2="30" stroke="#f59e0b" strokeWidth="4" />
             <text x="40" y="50" fill="white" textAnchor="middle" fontSize="12">Resistor</text>
           </g>

           <g transform="translate(160, 80)" opacity={val >= 20 && val < 40 ? 1 : 0.2}>
             <circle cx="40" cy="15" r="15" fill="#f59e0b" />
             <line x1="40" y1="30" x2="30" y2="60" stroke="#cbd5e1" strokeWidth="2" />
             <line x1="40" y1="30" x2="50" y2="60" stroke="#cbd5e1" strokeWidth="2" />
             <text x="40" y="80" fill="white" textAnchor="middle" fontSize="12">Capacitor</text>
           </g>

           <g transform="translate(270, 80)" opacity={val >= 40 && val < 60 ? 1 : 0.2}>
             <path d="M 20 0 L 60 0 L 60 30 L 20 30 Z" fill="#1e293b" stroke="#cbd5e1" />
             <line x1="50" y1="0" x2="50" y2="30" stroke="#94a3b8" strokeWidth="2" />
             <text x="40" y="50" fill="white" textAnchor="middle" fontSize="12">Diode</text>
           </g>

           <g transform="translate(100, 180)" opacity={val >= 60 && val < 80 ? 1 : 0.2}>
             <path d="M 20 15 A 20 20 0 0 1 60 15 L 60 30 L 20 30 Z" fill="#ef4444" />
             <line x1="30" y1="30" x2="30" y2="60" stroke="#cbd5e1" strokeWidth="2" />
             <line x1="50" y1="30" x2="50" y2="50" stroke="#cbd5e1" strokeWidth="2" />
             <text x="40" y="80" fill="white" textAnchor="middle" fontSize="12">LED</text>
           </g>

           <g transform="translate(220, 180)" opacity={val >= 80 ? 1 : 0.2}>
             <rect x="20" y="10" width="40" height="30" fill="#1e293b" />
             <line x1="30" y1="40" x2="30" y2="60" stroke="#cbd5e1" strokeWidth="2" />
             <line x1="40" y1="40" x2="40" y2="60" stroke="#cbd5e1" strokeWidth="2" />
             <line x1="50" y1="40" x2="50" y2="60" stroke="#cbd5e1" strokeWidth="2" />
             <text x="40" y="80" fill="white" textAnchor="middle" fontSize="12">Transistor (IC)</text>
           </g>
        </svg>
      );
    }
    
    if (simType.includes('multimeter')) {
      return (
        <svg className="w-full h-full" viewBox="0 0 400 300">
           <text x="200" y="30" fill="white" textAnchor="middle" fontSize="16" fontWeight="bold">Digital Multimeter</text>
           
           <rect x="120" y="60" width="160" height="200" rx="10" fill="#334155" stroke="#1e293b" strokeWidth="4" />
           <rect x="140" y="80" width="120" height="50" fill="#84cc16" />
           <text x="200" y="115" fill="#1e293b" textAnchor="middle" fontSize="24" fontFamily="monospace" fontWeight="bold">
             {val < 33 ? '0.00 V' : val < 66 ? 'O.L Ω' : '1.2 mA'}
           </text>
           
           <circle cx="200" cy="180" r="30" fill="#475569" />
           <line x1="200" y1="180" x2={200 + 20*Math.cos((val/100)*Math.PI - Math.PI/2)} y2={180 + 20*Math.sin((val/100)*Math.PI - Math.PI/2)} stroke="#ef4444" strokeWidth="4" />
           <text x="160" y="170" fill="white" fontSize="10">V</text>
           <text x="200" y="145" fill="white" fontSize="10">Ω</text>
           <text x="240" y="170" fill="white" fontSize="10">A</text>
           
           <line x1="160" y1="240" x2="160" y2="280" stroke="#ef4444" strokeWidth="4" />
           <line x1="240" y1="240" x2="240" y2="280" stroke="#0f172a" strokeWidth="4" />
        </svg>
      );
    }

    if (simType.includes('capacitor') && simType.includes('charging')) {
      const isCharging = val > 50;
      const t = isCharging ? (val - 50) : val;
      const vc = isCharging ? 10 * (1 - Math.exp(-t/10)) : 10 * Math.exp(-t/10);
      
      return (
        <svg className="w-full h-full" viewBox="0 0 400 300">
           <text x="200" y="30" fill="white" textAnchor="middle" fontSize="16" fontWeight="bold">Capacitor {isCharging ? 'Charging' : 'Discharging'}</text>
           
           <rect x="100" y="60" width="200" height="100" fill="none" stroke="#cbd5e1" strokeWidth="2" />
           
           <rect x="180" y="50" width="40" height="20" fill="#1e293b" />
           <line x1="190" y1="45" x2="190" y2="75" stroke="#ef4444" strokeWidth="2" />
           <line x1="210" y1="50" x2="210" y2="70" stroke="#3b82f6" strokeWidth="2" />
           <text x="200" y="40" fill="white" textAnchor="middle" fontSize="12">V_in (DC)</text>

           <rect x="180" y="150" width="40" height="20" fill="#1e293b" />
           <line x1="190" y1="145" x2="190" y2="175" stroke="#f59e0b" strokeWidth="4" />
           <line x1="210" y1="145" x2="210" y2="175" stroke="#f59e0b" strokeWidth="4" />
           <text x="200" y="190" fill="white" textAnchor="middle" fontSize="12">C (V_c = {vc.toFixed(2)} V)</text>
           
           <g transform="translate(50, 220)">
             <line x1="0" y1="60" x2="300" y2="60" stroke="#94a3b8" strokeWidth="1" />
             <line x1="0" y1="0" x2="0" y2="60" stroke="#94a3b8" strokeWidth="1" />
             <path d={\`M 0 \${isCharging ? 60 : 10} Q \${isCharging ? '100 10 300 10' : '100 60 300 60'}\`} fill="none" stroke="#ef4444" strokeWidth="2" opacity="0.3" />
             <circle cx={t * 5} cy={60 - (vc/10)*50} r="4" fill="#3b82f6" />
           </g>
        </svg>
      );
    }
`;

content = content.replace('// Default visualization if none matched', demoAdditions + '\n    // Default visualization if none matched');

fs.writeFileSync('src/components/lab/DemonstrationSim.tsx', content);

