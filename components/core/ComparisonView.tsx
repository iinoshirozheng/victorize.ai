import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { 
  Download, 
  Copy, 
  Check, 
  ZoomIn, 
  ZoomOut, 
  Code2, 
  Eye, 
  Maximize,
  Sparkles,
  MoveHorizontal,
  MousePointer2,
  Hand,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { downloadSvg, copyToClipboard, cn } from '../../lib/utils';
import { Button } from '../ui/Button';

type InteractionMode = 'slider' | 'pan' | 'none';

export const ComparisonView: React.FC = () => {
  const { imageUrl, svgOutput, file } = useAppStore();
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  
  // Transform State
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [sliderPosition, setSliderPosition] = useState(50);
  
  // Interaction State
  const [isDragging, setIsDragging] = useState(false);
  const [interactionMode, setInteractionMode] = useState<InteractionMode>('none');
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);

  // Layout Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // --- Interaction Handlers ---

  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (viewMode !== 'preview') return;
    e.stopPropagation(); 
    const delta = -e.deltaY * 0.001;
    const newZoom = Math.min(Math.max(0.1, zoom + delta), 10);
    setZoom(newZoom);
  }, [zoom, viewMode]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (viewMode !== 'preview') return;
    
    const target = e.target as HTMLElement;
    const isSliderHandle = target.closest('[data-role="slider-handle"]');

    if (isSliderHandle) {
      setInteractionMode('slider');
      e.preventDefault(); 
    } else {
      setInteractionMode('pan');
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
    setIsDragging(true);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();

    if (interactionMode === 'pan') {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    } else if (interactionMode === 'slider' && imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    }
  }, [isDragging, interactionMode, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setInteractionMode('none');
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // --- Actions ---

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSliderPosition(50);
  };

  const handleCopy = () => {
    if (svgOutput) {
      copyToClipboard(svgOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (svgOutput && file) {
      downloadSvg(svgOutput, file.name);
    }
  };

  // Highlighting for Gemini Theme (Grey/White/Silver)
  const highlightedCode = useMemo(() => {
    if (!svgOutput) return '';

    const formattedSvg = svgOutput
        .replace(/>\s*</g, '><')
        .replace(/</g, '\n<')
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .reduce((acc, line) => {
            let indent = acc.indent;
            if (line.match(/^<\//)) indent = Math.max(0, indent - 1);
            const pad = '  '.repeat(indent);
            acc.lines.push(pad + line);
            if (line.match(/^<[^/][^>]*[^/]>$/) && !line.startsWith('<!') && !line.startsWith('<?')) indent++;
            return { lines: acc.lines, indent };
        }, { lines: [] as string[], indent: 0 })
        .lines.join('\n');

    return formattedSvg
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/(&lt;\/?[a-zA-Z0-9\-]+)/g, '<span class="text-zinc-300 font-semibold">$1</span>')
      .replace(/([a-zA-Z\-]+)=/g, '<span class="text-zinc-500">$1</span>=')
      .replace(/(&quot;.*?&quot;)/g, '<span class="text-emerald-200">$1</span>');
  }, [svgOutput]);

  if (!imageUrl) return null;

  return (
    <div className="relative flex flex-col h-full w-full bg-zinc-950 overflow-hidden">
      
      {/* --- Floating Toolbar --- */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex items-center p-1.5 rounded-full bg-zinc-900/80 backdrop-blur-2xl border border-white/10 shadow-2xl transition-all">
        <div className="flex items-center bg-black/40 rounded-full p-1 border border-white/5 mr-2">
          <button 
            onClick={() => setViewMode('preview')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold font-sans transition-all duration-300",
              viewMode === 'preview' 
                ? "bg-zinc-100 text-zinc-900 shadow-lg" 
                : "text-zinc-500 hover:text-zinc-200"
            )}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Visual</span>
          </button>
          <button 
            onClick={() => setViewMode('code')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold font-sans transition-all duration-300",
              viewMode === 'code' 
                ? "bg-zinc-100 text-zinc-900 shadow-lg" 
                : "text-zinc-500 hover:text-zinc-200"
            )}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Source</span>
          </button>
        </div>

        <div className="h-5 w-px bg-white/10 mx-2" />

        <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleCopy} 
            disabled={!svgOutput} 
            className="rounded-full w-9 h-9 p-0 hover:bg-white/10 text-zinc-400 hover:text-white"
            title="Copy Code"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </Button>
        
        <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleDownload} 
            disabled={!svgOutput} 
            className="rounded-full w-9 h-9 p-0 hover:bg-white/10 text-zinc-400 hover:text-white ml-1"
            title="Download SVG"
        >
          <Download className="w-4 h-4" />
        </Button>
      </div>

      {/* --- Main Canvas --- */}
      <div 
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        className={cn(
          "flex-1 relative overflow-hidden bg-zinc-950",
          viewMode === 'preview' ? "cursor-grab active:cursor-grabbing" : "cursor-default"
        )}
      >
        {viewMode === 'preview' ? (
          <>
            {/* Background Grid (Subtle Dot) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

            {/* Transformation Wrapper */}
            <div 
                className="w-full h-full flex items-center justify-center will-change-transform"
                style={{
                   transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                   transformOrigin: 'center',
                   transition: isDragging ? 'none' : 'transform 0.1s ease-out'
                }}
            >
               {/* The Content Layer Stack */}
               <div className="relative shadow-2xl ring-1 ring-white/10 bg-black">
                 
                 {/* Layer 0: Invisible sizing image */}
                 <img 
                   ref={imageRef}
                   src={imageUrl} 
                   alt="Source" 
                   draggable={false}
                   className="block w-auto h-auto max-w-[85vw] max-h-[80vh] opacity-0 pointer-events-none"
                 />

                 {/* Layer 1: SVG Result (Bottom, Revealed on Right) */}
                 {/* Added 'checkered' background for transparency visualization */}
                 <div className="absolute inset-0 flex items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-zinc-900/50">
                    {/* Checkerboard pattern for transparency */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#27272a_25%,transparent_25%,transparent_75%,#27272a_75%,#27272a),linear-gradient(45deg,#27272a_25%,transparent_25%,transparent_75%,#27272a_75%,#27272a)] bg-[length:20px_20px] bg-[position:0_0,10px_10px]"></div>
                    
                    {svgOutput ? (
                       <div 
                           className="w-full h-full relative z-10"
                           dangerouslySetInnerHTML={{ 
                               __html: svgOutput.replace(/<svg /, '<svg height="100%" width="100%" preserveAspectRatio="none" ') 
                           }} 
                       />
                    ) : (
                        <div className="flex flex-col items-center justify-center animate-pulse">
                            <Sparkles className="w-12 h-12 text-zinc-600 mb-4" />
                            <span className="text-xs font-mono text-zinc-600">RENDERING...</span>
                        </div>
                    )}
                 </div>

                 {/* Layer 2: Raster Original (Top, Clipped) */}
                 <div 
                    className="absolute inset-0 select-none pointer-events-none bg-black"
                    style={{ 
                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` 
                    }}
                 >
                     <img 
                       src={imageUrl} 
                       alt="Original" 
                       draggable={false}
                       className="w-full h-full object-fill" 
                     />
                     <div className="absolute top-4 left-4 px-2 py-1 bg-black/70 backdrop-blur text-[10px] font-mono text-zinc-300 rounded border border-white/10">
                        RASTER
                     </div>
                 </div>

                 {/* Layer 3: Label for SVG */}
                 <div className="absolute top-4 right-4 px-2 py-1 bg-zinc-900/70 backdrop-blur text-[10px] font-mono text-zinc-300 rounded border border-white/10 pointer-events-none">
                    VECTOR
                 </div>

                 {/* Layer 4: Slider Handle */}
                 <div 
                    className="absolute inset-y-0 -ml-0.5 w-1 z-30 cursor-col-resize group outline-none touch-none"
                    style={{ left: `${sliderPosition}%` }}
                    data-role="slider-handle"
                 >
                     <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-white/50 shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 bg-zinc-900 border border-white/20 shadow-xl rounded-full transform transition-transform duration-200 group-hover:scale-110 flex items-center justify-center">
                        <MoveHorizontal className="w-3 h-3 text-zinc-200" />
                     </div>
                 </div>

               </div>
            </div>

            {/* --- Bottom Controls --- */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1.5 rounded-full bg-zinc-900/90 backdrop-blur-xl border border-white/10 shadow-xl z-40">
                <Button variant="ghost" size="sm" onClick={() => setZoom(z => Math.max(0.1, z - 0.25))} className="rounded-full w-8 h-8 p-0 text-zinc-500 hover:text-white">
                    <ZoomOut className="w-4 h-4" />
                </Button>
                
                <span className="w-12 text-center text-[10px] font-mono font-medium text-zinc-400 select-none">
                    {Math.round(zoom * 100)}%
                </span>

                <Button variant="ghost" size="sm" onClick={() => setZoom(z => Math.min(10, z + 0.25))} className="rounded-full w-8 h-8 p-0 text-zinc-500 hover:text-white">
                    <ZoomIn className="w-4 h-4" />
                </Button>
                
                <div className="h-3 w-px bg-white/10 mx-1" />

                <Button variant="ghost" size="sm" onClick={resetView} className="rounded-full w-8 h-8 p-0 text-zinc-500 hover:text-white" title="Reset View">
                    <Maximize className="w-3.5 h-3.5" />
                </Button>
            </div>
            
            <div className="absolute bottom-6 right-6 hidden lg:flex flex-col gap-2 pointer-events-none opacity-30">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                   <MousePointer2 className="w-3 h-3" /> SCROLL ZOOM
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                   <Hand className="w-3 h-3" /> DRAG PAN
                </div>
            </div>
          </>
        ) : (
          /* --- Code View --- */
          <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center">
              <div className="w-full h-full max-w-5xl mx-auto p-4 md:p-8 pt-24 overflow-hidden flex flex-col">
                  {svgOutput ? (
                      <div className="flex-1 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col relative group ring-1 ring-white/5">
                          
                          {/* Code Header */}
                          <div className="flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-white/5 select-none">
                              <div className="flex gap-2">
                                  <div className="w-3 h-3 rounded-full bg-zinc-800 border border-zinc-700" />
                                  <div className="w-3 h-3 rounded-full bg-zinc-800 border border-zinc-700" />
                              </div>
                              <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                                  output.svg
                              </div>
                          </div>

                          {/* Code Content */}
                          <div className="flex-1 overflow-auto custom-scrollbar p-6 bg-[#0b0b0c]">
                            <pre className="font-mono text-xs md:text-sm leading-6 text-zinc-400 whitespace-pre tab-[2]">
                                <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
                            </pre>
                          </div>
                      </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center gap-6">
                        <div className="relative">
                            <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full" />
                            <div className="relative w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                                <Code2 className="w-8 h-8 text-zinc-400 animate-pulse" />
                            </div>
                        </div>
                        <p className="font-mono text-zinc-600">Generating vector source...</p>
                    </div>
                  )}
              </div>
          </div>
        )}
      </div>
    </div>
  );
};