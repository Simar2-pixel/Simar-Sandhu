import React, { useRef, useEffect, useCallback } from 'react';

interface DepthSliderProps {
  id?: string;
  title: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
  className?: string;
  maxWidth?: string;
}

export default function DepthSlider({
  id = 'depthCoreInput',
  title,
  value,
  min = 0,
  max = 500,
  step = 0.1,
  unit = 'V',
  onChange,
  className = '',
  maxWidth = '320px',
}: DepthSliderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  const percentage = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  const updateFill = useCallback((val: number) => {
    if (fillRef.current) {
      const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
      fillRef.current.style.width = `${pct}%`;
    }
  }, [min, max]);

  useEffect(() => {
    updateFill(value);
  }, [value, updateFill]);

  return (
    <div 
      className={`depth-slider-card ${className}`}
      style={maxWidth ? { maxWidth } : undefined}
    >
      <div className="depth-slider-meta">
        <span className="depth-title">{title}</span>
        <span className="depth-readout font-mono" id={`${id}-readout`}>
          {step >= 1 ? value.toFixed(0) : value.toFixed(2)}{unit ? ` ${unit}` : ''}
        </span>
      </div>

      <div className="depth-slider-container">
        {/* Visual hairline fill track layer */}
        <div 
          ref={fillRef}
          className="depth-fill-track" 
          id={`${id}-fill`}
          style={{ width: `${percentage}%` }}
        />
        
        {/* High-frequency range input overlay */}
        <input
          ref={inputRef}
          type="range"
          id={id}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            onChange(val);
            updateFill(val);
          }}
          className="depth-range-input"
        />
      </div>

      <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-2 px-0.5">
        <span>{min}{unit ? ` ${unit}` : ''}</span>
        <span>{((min + max) / 2).toFixed(step < 1 ? 1 : 0)}{unit ? ` ${unit}` : ''}</span>
        <span>{max}{unit ? ` ${unit}` : ''}</span>
      </div>
    </div>
  );
}
