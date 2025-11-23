import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Slider } from '../ui/Slider';
import { Settings2, Sparkles, X, Palette, Activity, Fingerprint, Layers, Eraser } from 'lucide-react';
import { Button } from '../ui/Button';
import { PRESETS, PresetName } from '../../types';
import { cn } from '../../lib/utils';

export const ControlPanel: React.FC = () => {
  const { options, updateOption, setOptions, reset, isProcessing } = useAppStore();

  const applyPreset = (name: PresetName) => {
    setOptions(PRESETS[name]);
  };

  return (
    <div className="w-80 border-l border-white/10 bg-zinc-950 flex flex-col h-full z-20 shadow-xl">
      {/* Header */}
      <div className="h-14 min-h-[3.5rem] border-b border-white/10 flex items-center justify-between px-6 bg-zinc-950">
        <div className="flex items-center space-x-2.5">
            <Settings2 className="w-4 h-4 text-zinc-100" />
            <span className="font-sans font-semibold text-sm text-zinc-100 tracking-wide">Parameters</span>
        </div>
        <Button variant="ghost" size="sm" onClick={reset} className="hover:bg-red-500/10 hover:text-red-400 h-8 w-8 p-0 rounded-full" title="Close Image">
            <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Settings Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar bg-zinc-950">
        
        {/* Presets */}
        <section className="space-y-4">
            <h4 className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <Layers className="w-3 h-3" /> Presets
            </h4>
            <div className="grid grid-cols-3 gap-2">
                <button 
                    onClick={() => applyPreset('low_noise')}
                    className="flex flex-col items-center justify-center p-2 rounded bg-zinc-900 border border-white/5 hover:border-zinc-500 hover:bg-zinc-800 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-zinc-800 mb-1 flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                        <Sparkles className="w-4 h-4 text-zinc-300" />
                    </div>
                    <span className="text-[10px] font-medium text-zinc-400 group-hover:text-zinc-200">Clean</span>
                </button>
                
                <button 
                    onClick={() => applyPreset('balanced')}
                    className="flex flex-col items-center justify-center p-2 rounded bg-zinc-900 border border-white/5 hover:border-zinc-500 hover:bg-zinc-800 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-zinc-800 mb-1 flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                        <Activity className="w-4 h-4 text-zinc-300" />
                    </div>
                    <span className="text-[10px] font-medium text-zinc-400 group-hover:text-zinc-200">Balanced</span>
                </button>

                <button 
                    onClick={() => applyPreset('high_fidelity')}
                    className="flex flex-col items-center justify-center p-2 rounded bg-zinc-900 border border-white/5 hover:border-zinc-500 hover:bg-zinc-800 transition-all group"
                >
                    <div className="w-8 h-8 rounded-full bg-zinc-800 mb-1 flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                        <Fingerprint className="w-4 h-4 text-zinc-300" />
                    </div>
                    <span className="text-[10px] font-medium text-zinc-400 group-hover:text-zinc-200">Detailed</span>
                </button>
            </div>
        </section>

        <div className="h-px bg-white/5 w-full" />
        
        {/* Background Removal Toggle */}
        <section className="space-y-4">
            <h4 className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <Eraser className="w-3 h-3" /> Background
            </h4>
            <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900 border border-white/5">
                <span className="text-xs text-zinc-300 font-medium">Remove White Background</span>
                <button 
                    onClick={() => updateOption('ignoreWhite', !options.ignoreWhite)}
                    className={cn(
                        "relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none",
                        options.ignoreWhite ? "bg-zinc-100" : "bg-zinc-700"
                    )}
                >
                    <span className={cn(
                        "inline-block h-3 w-3 transform rounded-full bg-black transition-transform",
                        options.ignoreWhite ? "translate-x-5" : "translate-x-1"
                    )} />
                </button>
            </div>
            <p className="text-[10px] text-zinc-600 leading-tight px-1">
                Automatically removes white or near-white areas from the vector output. Best for sketches and logos.
            </p>
        </section>

        <div className="h-px bg-white/5 w-full" />

        {/* Quantization Settings */}
        <section className="space-y-5 animate-in slide-in-from-right-4 duration-500 delay-100">
            <h4 className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <Palette className="w-3 h-3" /> Colors
            </h4>
            <div className="space-y-6 pl-1">
                <Slider 
                    label="Color Count" 
                    value={options.numberofcolors} 
                    min={2} max={128} 
                    step={1}
                    onChange={(v) => updateOption('numberofcolors', v)} 
                    unit=""
                />
                <Slider 
                    label="Min Color Ratio" 
                    value={options.mincolorratio} 
                    min={0} max={10} 
                    onChange={(v) => updateOption('mincolorratio', v)} 
                />
                <Slider 
                    label="Quant Cycles" 
                    value={options.colorquantcycles} 
                    min={1} max={10} 
                    onChange={(v) => updateOption('colorquantcycles', v)} 
                />
            </div>
        </section>

        {/* Pre-process */}
        <section className="space-y-5 animate-in slide-in-from-right-4 duration-500 delay-300">
            <h4 className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <Fingerprint className="w-3 h-3" /> De-Noise
            </h4>
            <div className="space-y-6 pl-1">
                <Slider 
                    label="Blur Radius" 
                    value={options.blurradius} 
                    min={0} max={10} 
                    onChange={(v) => updateOption('blurradius', v)} 
                    unit="px"
                />
                 <Slider 
                    label="Speckle Filter" 
                    value={options.pathomit} 
                    min={0} max={1000} 
                    onChange={(v) => updateOption('pathomit', v)} 
                    unit="px"
                />
            </div>
        </section>

        {/* Trace / Geometry Settings */}
        <section className="space-y-5 animate-in slide-in-from-right-4 duration-500 delay-200">
            <h4 className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-3 h-3" /> Geometry
            </h4>
            <div className="space-y-6 pl-1">
                <Slider 
                    label="Corner Threshold" 
                    value={options.ltres} 
                    min={0.1} max={5} step={0.1}
                    onChange={(v) => updateOption('ltres', v)} 
                />
                <Slider 
                    label="Curve Threshold" 
                    value={options.qtres} 
                    min={0.1} max={5} step={0.1}
                    onChange={(v) => updateOption('qtres', v)} 
                />
            </div>
        </section>

      </div>

      {/* Footer Status */}
      <div className="p-4 border-t border-white/10 bg-zinc-950 text-xs font-mono text-zinc-500 text-center">
        {isProcessing ? (
            <div className="flex items-center justify-center gap-2 text-zinc-200">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span className="tracking-widest">VECTORIZING...</span>
            </div>
        ) : (
            <div className="flex items-center justify-center gap-2 opacity-60">
                 <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                 <span>ENGINE IDLE</span>
            </div>
        )}
      </div>
    </div>
  );
};