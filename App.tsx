import React from 'react';
import { useAppStore } from './store/useAppStore';
import { DropZone } from './components/core/DropZone';
import { ComparisonView } from './components/core/ComparisonView';
import { ControlPanel } from './components/core/ControlPanel';
import { useVectorize } from './hooks/useVectorize';
import { Zap } from 'lucide-react';

const App: React.FC = () => {
  const { imageUrl } = useAppStore();
  
  // Initialize the engine hook
  useVectorize();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background text-text selection:bg-white/20">
      
      {/* Header */}
      <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-zinc-950/80 backdrop-blur-xl z-50 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center shadow-lg">
            <Zap className="text-zinc-900 w-5 h-5 fill-zinc-900" />
          </div>
          <h1 className="font-sans font-bold text-lg tracking-tight text-zinc-100">
            VECTORIZE<span className="text-zinc-500">.AI</span>
          </h1>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-mono text-zinc-500">
            <a href="#" className="hover:text-zinc-200 transition-colors">DOCS</a>
            <a href="#" className="hover:text-zinc-200 transition-colors">GITHUB</a>
            <span className="px-2 py-0.5 rounded bg-zinc-900 text-[10px] border border-white/10 text-zinc-600">v2.0.0</span>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden relative">
        {imageUrl ? (
          <>
            <div className="flex-1 p-0 overflow-hidden relative">
              <ComparisonView />
            </div>
            <ControlPanel />
          </>
        ) : (
          <div className="flex-1 flex flex-col relative overflow-hidden bg-zinc-950">
             {/* Gemini-style Mesh Gradient Background (Subtle) */}
             <div className="absolute inset-0 z-0 bg-gemini-mesh opacity-20 pointer-events-none" />
             
             <div className="z-10 flex-1 flex flex-col items-center justify-center animate-in fade-in duration-700 slide-in-from-bottom-4">
                <DropZone />
                
                <div className="mt-12 text-center space-y-3">
                    <p className="text-zinc-500 font-sans text-sm max-w-md leading-relaxed">
                        Convert raster images to scalable vectors instantly using WebAssembly. <br/>
                        Private, fast, and completely client-side.
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-500"></span>
                        </span>
                        <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-mono">System Ready</span>
                    </div>
                </div>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;