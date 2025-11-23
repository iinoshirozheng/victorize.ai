import { create } from 'zustand';
import { AppState, DEFAULT_OPTIONS, VectorOptions } from '../types';

export const useAppStore = create<AppState>((set) => ({
  file: null,
  imageUrl: null,
  svgOutput: null,
  isProcessing: false,
  options: DEFAULT_OPTIONS,

  setFile: (file) => {
    const url = URL.createObjectURL(file);
    set({ file, imageUrl: url, svgOutput: null });
  },
  
  setSvgOutput: (svg) => set({ svgOutput: svg }),
  
  setIsProcessing: (isProcessing) => set({ isProcessing }),
  
  updateOption: (key, value) => set((state) => ({
    options: { ...state.options, [key]: value }
  })),

  setOptions: (newOptions) => set((state) => ({
    options: { ...state.options, ...newOptions }
  })),

  reset: () => set((state) => {
    if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
    return {
      file: null,
      imageUrl: null,
      svgOutput: null,
      isProcessing: false,
      options: DEFAULT_OPTIONS
    };
  }),
}));