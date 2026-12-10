import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audioEngine } from '../utils/audioEngine';

export interface MathSymbolProps {
  symbol: string;
  name: string;
  value?: string | number;
  unit?: string;
  description?: string;
  isConstant?: boolean;
  color?: 'cyan' | 'violet' | 'rose' | 'amber' | 'emerald';
  className?: string;
  children?: React.ReactNode;
}

export function MathSymbol({
  symbol,
  name,
  value,
  unit,
  description,
  isConstant,
  color = 'cyan',
  className = '',
  children,
}: MathSymbolProps) {
  const [isHovered, setIsHovered] = useState(false);

  const colorStyles = {
    cyan: {
      text: 'text-[#00d2ff]',
      hoverBg: 'hover:bg-[#00d2ff]/10',
      border: 'border-[#00d2ff]/40',
      glow: 'drop-shadow-[0_0_8px_rgba(0,210,255,0.7)]',
      badge: 'bg-[#00d2ff]/15 text-[#00d2ff] border-[#00d2ff]/30',
    },
    violet: {
      text: 'text-[#a855f7]',
      hoverBg: 'hover:bg-[#a855f7]/10',
      border: 'border-[#a855f7]/40',
      glow: 'drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]',
      badge: 'bg-[#a855f7]/15 text-[#a855f7] border-[#a855f7]/30',
    },
    rose: {
      text: 'text-[#f43f5e]',
      hoverBg: 'hover:bg-[#f43f5e]/10',
      border: 'border-[#f43f5e]/40',
      glow: 'drop-shadow-[0_0_8px_rgba(244,63,94,0.7)]',
      badge: 'bg-[#f43f5e]/15 text-[#f43f5e] border-[#f43f5e]/30',
    },
    amber: {
      text: 'text-[#f59e0b]',
      hoverBg: 'hover:bg-[#f59e0b]/10',
      border: 'border-[#f59e0b]/40',
      glow: 'drop-shadow-[0_0_8px_rgba(245,158,11,0.7)]',
      badge: 'bg-[#f59e0b]/15 text-[#f59e0b] border-[#f59e0b]/30',
    },
    emerald: {
      text: 'text-[#10b981]',
      hoverBg: 'hover:bg-[#10b981]/10',
      border: 'border-[#10b981]/40',
      glow: 'drop-shadow-[0_0_8px_rgba(16,185,129,0.7)]',
      badge: 'bg-[#10b981]/15 text-[#10b981] border-[#10b981]/30',
    },
  }[color];

  const handleMouseEnter = () => {
    setIsHovered(true);
    audioEngine.playTactileClick(1350, 4);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <span
      className={`relative inline-flex items-center justify-center cursor-help px-1.5 py-0.5 rounded transition-all duration-200 select-none font-serif italic ${colorStyles.text} ${colorStyles.hoverBg} ${isHovered ? colorStyles.glow : ''} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      tabIndex={0}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {children ? children : <span className="font-mono not-italic font-bold">{symbol}</span>}

      {/* Ultra-refined Glass Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: -4, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute bottom-full left-1/2 -translate-x-1/2 z-50 mb-2 pointer-events-none w-max max-w-[280px] p-3 rounded-2xl bg-[#030712]/95 backdrop-blur-2xl border ${colorStyles.border} shadow-[0_12px_36px_rgba(0,0,0,0.85)] font-sans not-italic text-left`}
          >
            {/* Header with symbol & unit badge */}
            <div className="flex items-center justify-between gap-3 pb-1.5 border-b border-white/[0.08]">
              <span className={`text-xs font-mono font-bold ${colorStyles.text}`}>
                {symbol}
              </span>
              {unit && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${colorStyles.badge}`}>
                  {unit}
                </span>
              )}
            </div>

            {/* Variable / Constant Name */}
            <div className="mt-1.5 text-xs font-semibold text-white tracking-tight">
              {name}
            </div>

            {/* Exact Constant Value (if specified) */}
            {value !== undefined && (
              <div className="mt-1 text-[11px] font-mono text-slate-300 bg-white/[0.04] px-2 py-1 rounded-lg border border-white/[0.06]">
                <span className="text-slate-400 text-[10px] uppercase block tracking-wider font-sans font-medium">Standard Value:</span>
                <span className="font-bold text-white">{String(value)} {unit || ''}</span>
              </div>
            )}

            {/* Description (if provided) */}
            {description && (
              <div className="mt-1.5 text-[11px] text-slate-400 leading-relaxed">
                {description}
              </div>
            )}

            {/* Subtle bottom arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] w-2 h-2 rotate-45 bg-[#030712] border-r border-b border-white/[0.08]" />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
