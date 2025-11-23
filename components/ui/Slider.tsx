import React from 'react';
import { cn } from '../../lib/utils';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  className?: string;
  unit?: string;
}

export const Slider: React.FC<SliderProps> = ({ 
  label, 
  value, 
  min, 
  max, 
  step = 1, 
  onChange, 
  className,
  unit = ''
}) => {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex justify-between items-center text-xs font-mono">
        <label className="text-muted uppercase tracking-wider">{label}</label>
        <span className="text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
          {value}{unit}
        </span>
      </div>
      <div className="relative flex items-center w-full h-4">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1 bg-border rounded-lg appearance-none cursor-pointer hover:bg-zinc-700 accent-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
      </div>
    </div>
  );
};