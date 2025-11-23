import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';

export const useVectorize = () => {
  const { imageUrl, options, setIsProcessing, setSvgOutput } = useAppStore();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!imageUrl) return;

    // Debounce to prevent freezing UI on every slider move
    if (timerRef.current) clearTimeout(timerRef.current);

    setIsProcessing(true);

    timerRef.current = setTimeout(() => {
      // Ensure ImageTracer is available
      if (typeof window.ImageTracer === 'undefined') {
        console.error("ImageTracerJS not loaded");
        setIsProcessing(false);
        return;
      }

      try {
        window.ImageTracer.imageToSVG(
          imageUrl,
          (svgstr) => {
            let finalSvg = svgstr;

            // --- Background Removal Logic ---
            // ImageTracer returns paths with fill="rgb(r,g,b)".
            // We want to remove paths that are white or very close to white if ignoreWhite is true.
            if (options.ignoreWhite) {
                // Regex to find fill="rgb(255,255,255)" or similar light colors
                // Matches rgb(240-255, 240-255, 240-255) roughly
                finalSvg = finalSvg.replace(
                    /<path[^>]*fill="rgb\((24[0-9]|25[0-5]),(24[0-9]|25[0-5]),(24[0-9]|25[0-5])\)"[^>]*\/>/g, 
                    ''
                );
                
                // Also handle rgba(..., 1) format if present, though usually rgb
                finalSvg = finalSvg.replace(
                     /<path[^>]*fill="rgba\((24[0-9]|25[0-5]),(24[0-9]|25[0-5]),(24[0-9]|25[0-5]),1\)"[^>]*\/>/g, 
                     ''
                );
            }

            setSvgOutput(finalSvg);
            setIsProcessing(false);
          },
          options
        );
      } catch (e) {
        console.error("Conversion failed", e);
        setIsProcessing(false);
      }
    }, 500); // 500ms debounce

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [imageUrl, options, setIsProcessing, setSvgOutput]);
};