import React, { useCallback, useState } from 'react';
import { Upload, AlertCircle, Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

export const DropZone: React.FC = () => {
  const setFile = useAppStore((state) => state.setFile);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndSetFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Invalid file type. Please upload an image.');
      return;
    }
    setError(null);
    setFile(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  }, [setFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-20 p-8">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "relative group cursor-pointer flex flex-col items-center justify-center w-full h-80 rounded-2xl border-2 border-dashed transition-all duration-300 ease-out overflow-hidden",
          isDragging 
            ? "border-zinc-100 bg-zinc-900 scale-[1.02] shadow-2xl" 
            : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-600 hover:bg-zinc-900/50",
          error && "border-red-500/50 bg-red-500/5"
        )}
      >
        {/* Animated gradient background on hover */}
        <div className={cn(
            "absolute inset-0 bg-gradient-to-br from-zinc-800/10 via-zinc-700/10 to-zinc-600/10 opacity-0 transition-opacity duration-500",
            (isDragging || !error) && "group-hover:opacity-100"
        )} />

        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          accept="image/*"
          onChange={handleFileChange}
        />
        
        <div className="flex flex-col items-center space-y-4 text-center z-10 p-6 pointer-events-none">
          <div className={cn(
            "p-5 rounded-full transition-all duration-300 border",
            isDragging 
                ? "bg-zinc-100 text-zinc-900 border-transparent shadow-xl" 
                : "bg-zinc-950 border-zinc-800 text-zinc-500 group-hover:text-zinc-300 group-hover:border-zinc-600"
          )}>
            {error ? <AlertCircle className="w-12 h-12 text-red-400" /> : <Upload className="w-12 h-12" />}
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold tracking-tight text-zinc-100 font-sans">
              {error ? "Upload Failed" : "Drop Image Here"}
            </h3>
            <p className="text-sm text-zinc-500 font-sans max-w-xs mx-auto">
              {error ? error : "Support for JPG, PNG, and WebP formats"}
            </p>
          </div>

          {/* Decorator */}
          {!error && (
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 mt-4 backdrop-blur-sm">
                  <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="text-xs text-zinc-400">AI-Powered Tracing</span>
              </div>
          )}
        </div>
      </div>
    </div>
  );
};