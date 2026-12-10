import React, { useRef, useEffect } from 'react';

interface AppleSliderProps {
  id?: string;
  title: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  formatValue?: (val: number) => string;
  onChange: (val: number) => void;
  className?: string;
  maxWidth?: string;
  compact?: boolean;
}

export default function AppleSlider({
  id = 'applePhysicsSlider',
  title,
  value,
  min,
  max,
  step = 0.01,
  unit = '',
  formatValue,
  onChange,
  className = '',
  maxWidth = '340px',
  compact = false,
}: AppleSliderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const updateTrackBackground = (currentVal: number) => {
    if (!inputRef.current) return;
    const percentage = ((currentVal - min) / (max - min)) * 100;
    inputRef.current.style.background = `linear-gradient(to right, #4ed5e2 0%, #4ed5e2 ${percentage}%, transparent ${percentage}%, transparent 100%)`;
  };

  useEffect(() => {
    updateTrackBackground(value);
  }, [value, min, max]);

  const displayValue = formatValue 
    ? formatValue(value) 
    : step >= 1 
      ? `${value.toLocaleString()}${unit ? ' ' + unit : ''}`
      : `${value.toFixed(2)}${unit ? ' ' + unit : ''}`;

  return (
    <div 
      className={`apple-slider-wrapper ${className}`}
      style={maxWidth ? { maxWidth } : undefined}
    >
      <div className="apple-slider-header">
        <span className="apple-slider-title">{title}</span>
        <span className="apple-slider-badge font-mono" id={`${id}-readout`}>
          {displayValue}
        </span>
      </div>
      
      <div className="apple-slider-container">
        <input
          ref={inputRef}
          type="range"
          id={id}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => {
            const num = parseFloat(e.target.value);
            onChange(num);
            updateTrackBackground(num);
          }}
          className="apple-liquid-range"
        />
      </div>

      {!compact && (
        <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-2 px-0.5">
          <span>{min}{unit ? ` ${unit}` : ''}</span>
          <span>{((min + max) / 2).toFixed(step < 1 ? 1 : 0)}{unit ? ` ${unit}` : ''}</span>
          <span>{max}{unit ? ` ${unit}` : ''}</span>
        </div>
      )}
    </div>
  );
}
