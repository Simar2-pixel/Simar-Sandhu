import React, { useRef, useState, useEffect, useCallback } from 'react';

interface CustomPrecisionSliderProps {
  id?: string;
  title?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
  className?: string;
  maxWidth?: string;
}

export default function CustomPrecisionSlider({
  id = 'slider',
  title = 'Adjust Value',
  value,
  min = 0,
  max = 100,
  step = 0.1,
  unit = '',
  onChange,
  className = '',
  maxWidth = '340px',
}: CustomPrecisionSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Compute percentage from current value
  const percent = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  const calculateValueFromClientX = useCallback(
    (clientX: number) => {
      if (!sliderRef.current) return;
      const rect = sliderRef.current.getBoundingClientRect();
      const offsetX = clientX - rect.left;
      const rawPercent = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
      const rawVal = min + (rawPercent / 100) * (max - min);
      
      // Snap to step if provided
      let steppedVal = rawVal;
      if (step > 0) {
        steppedVal = Math.round((rawVal - min) / step) * step + min;
      }
      steppedVal = Math.max(min, Math.min(max, steppedVal));
      onChange(Number(steppedVal.toFixed(4)));
    },
    [min, max, step, onChange]
  );

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    calculateValueFromClientX(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    if (e.touches.length > 0) {
      calculateValueFromClientX(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      calculateValueFromClientX(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      if (e.touches.length > 0) {
        calculateValueFromClientX(e.touches[0].clientX);
      }
    };

    const handleStopDrag = () => {
      if (isDragging) setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseup', handleStopDrag);
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleStopDrag);
      window.addEventListener('touchcancel', handleStopDrag);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleStopDrag);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleStopDrag);
      window.removeEventListener('touchcancel', handleStopDrag);
    };
  }, [isDragging, calculateValueFromClientX]);

  return (
    <div 
      className={`apple-slider-wrapper select-none ${className}`}
      style={maxWidth ? { maxWidth } : undefined}
    >
      <div className="apple-slider-header">
        <span className="apple-slider-title">{title}</span>
        <span className="apple-slider-badge font-mono" id={`${id}-readout`}>
          {step >= 1 ? value.toFixed(0) : value.toFixed(2)}{unit ? ` ${unit}` : ''}
        </span>
      </div>

      {/* Direct DOM Slider Track Workspace */}
      <div 
        id={id}
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className="relative flex items-center w-full h-6 cursor-pointer"
      >
        {/* Baseline Track Container */}
        <div className="w-full h-1.5 rounded-full bg-white/[0.12] border border-white/[0.05] relative overflow-hidden">
          {/* Active Progress Fill */}
          <div 
            id="progress"
            className="h-full bg-[#4ed5e2] transition-[width] duration-75 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Floating Capsule Thumb */}
        <div 
          id="thumb"
          className={`absolute top-1/2 -translate-y-1/2 -ml-2.5 w-5 h-5 rounded-full bg-white border border-black/15 shadow-[0_2px_4px_rgba(0,0,0,0.2),0_4px_10px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,1)] transition-transform duration-150 ease-out cursor-grab ${
            isDragging ? 'scale-105 cursor-grabbing active shadow-[0_1px_2px_rgba(0,0,0,0.3),0_2px_5px_rgba(0,0,0,0.2)]' : 'hover:scale-108 hover:shadow-[0_3px_6px_rgba(0,0,0,0.25),0_6px_14px_rgba(0,0,0,0.2),0_0_0_4px_rgba(255,255,255,0.12)]'
          }`}
          style={{ left: `${percent}%` }}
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
