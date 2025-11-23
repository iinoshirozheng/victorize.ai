// Global declaration for the external script
declare global {
  interface Window {
    ImageTracer: {
      imageToSVG: (
        source: string, 
        callback: (svgstr: string) => void, 
        options?: any
      ) => void;
    }
  }
}

export interface VectorOptions {
  ltres: number; // Error threshold (linear)
  qtres: number; // Error threshold (quadratic)
  pathomit: number; // Edge node paths shorter than this will be discarded
  colorsampling: 0 | 1 | 2; // 0: disabled, 1: random, 2: deterministic
  numberofcolors: number; // Color count
  mincolorratio: number;
  colorquantcycles: number; 
  blurradius: number; // Blur before processing
  blurdelta: number;
  strokewidth: number;
  viewbox: boolean;
  desc: boolean;
  scale: number;
  
  // Custom Features
  ignoreWhite: boolean; // Background removal logic
}

export interface AppState {
  file: File | null;
  imageUrl: string | null;
  svgOutput: string | null;
  isProcessing: boolean;
  options: VectorOptions;
  
  // Actions
  setFile: (file: File) => void;
  setSvgOutput: (svg: string) => void;
  setIsProcessing: (isProcessing: boolean) => void;
  updateOption: (key: keyof VectorOptions, value: number | boolean) => void;
  setOptions: (options: Partial<VectorOptions>) => void; // For batch updates
  reset: () => void;
}

// Preset Definitions
export type PresetName = 'low_noise' | 'balanced' | 'high_fidelity';

export const PRESETS: Record<PresetName, Partial<VectorOptions>> = {
  low_noise: {
    numberofcolors: 16,
    pathomit: 500,    // Aggressively remove speckles
    blurradius: 4,    // Smooth out the raster grain significantly
    ltres: 1.5,       // Looser lines for smoother curves
    qtres: 1.5,
    mincolorratio: 0.02,
    colorquantcycles: 5,
    ignoreWhite: true
  },
  balanced: {
    numberofcolors: 32,
    pathomit: 100,
    blurradius: 1,
    ltres: 1,
    qtres: 1,
    mincolorratio: 0.01,
    colorquantcycles: 3,
    ignoreWhite: true
  },
  high_fidelity: {
    numberofcolors: 64,
    pathomit: 10,     // Keep small details
    blurradius: 0,    // No blur
    ltres: 0.1,       // Tight hugging of pixels
    qtres: 0.1,
    mincolorratio: 0,
    colorquantcycles: 3,
    ignoreWhite: false
  }
};

// Optimized defaults for "Balanced" start
export const DEFAULT_OPTIONS: VectorOptions = {
  ltres: 1,
  qtres: 1,
  pathomit: 100,
  colorsampling: 2,
  numberofcolors: 32, 
  mincolorratio: 0.01,
  colorquantcycles: 3,
  blurradius: 1,
  blurdelta: 20,
  strokewidth: 0,
  viewbox: true,
  desc: false,
  scale: 1,
  ignoreWhite: false,
};