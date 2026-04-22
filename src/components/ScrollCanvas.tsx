"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { useTransform, motion } from "framer-motion";

interface ScrollCanvasProps {
  frameCount: number;
  path: string;
  scrollYProgress: any;
  children?: React.ReactNode;
}

export const ScrollCanvas: React.FC<ScrollCanvasProps> = ({ frameCount, path, scrollYProgress, children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  // Map scroll progress (0 to 1) to frame index (1 to 145)
  // 0 -> 0.5 scroll => frames 1 -> 145
  // 0.5 -> 1.0 scroll => frames 145 -> 1
  const frameIndex = useTransform(scrollYProgress, [0, 0.5, 1], [1, frameCount, 1]);

  useEffect(() => {
    let mounted = true;
    const loadImages = async () => {
      const imgArray: HTMLImageElement[] = [];
      let loadedCount = 0;

      const loadImage = (i: number) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            loadedCount++;
            setProgress(Math.round((loadedCount / frameCount) * 100));
            resolve(img);
          };
          img.onerror = () => {
            console.error("Failed to load:", img.src);
            resolve(null);
          };
          img.src = `${path}/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
          imgArray[i] = img;
        });
      };

      const promises = [];
      for (let i = 1; i <= frameCount; i++) {
        promises.push(loadImage(i));
      }

      await Promise.all(promises);
      if (mounted) {
        setImages(imgArray);
        setIsLoaded(true);
      }
    };

    loadImages();
    return () => { mounted = false; };
  }, [frameCount, path]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isLoaded) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const currentFrame = Math.round(frameIndex.get());
    const img = images[currentFrame];

    if (img && img.complete && img.naturalWidth !== 0) {
      context.clearRect(0, 0, canvas.width, canvas.height);

      const canvasAspect = canvas.width / canvas.height;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasAspect > imgAspect) {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgAspect;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgAspect;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
  }, [isLoaded, images, frameIndex]);

  // Subscribe to frame changes
  useEffect(() => {
    if (!isLoaded) return;
    const unsubscribe = frameIndex.on("change", render);
    render(); // Initial render
    return () => unsubscribe();
  }, [isLoaded, render, frameIndex]);

  // Handle canvas resize — sets physical pixel size separately from CSS display size
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        // Keep CSS display size at viewport dimensions
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        render();
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [render]);

  return (
    <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-0 bg-[#050505]">
      <div className="absolute inset-0 bg-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,80,255,0.08)_0%,_rgba(5,5,5,0)_70%)]" />
        
        <canvas
          ref={canvasRef}
          className="w-full h-full block relative z-0"
          style={{ 
            opacity: isLoaded ? 1 : 0,
            transition: "opacity 1s ease-in-out"
          }}
        />
        
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 z-10 bg-[#050505]">
            <div className="flex flex-col items-center space-y-2">
              <motion.div 
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-white/20 text-[10px] tracking-[0.4em] uppercase font-light"
              >
                Engineering WH-1000XM6
              </motion.div>
              <div className="text-[10px] text-brand-blue/60 font-mono tracking-widest">
                {progress}%
              </div>
            </div>
            <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-brand-blue"
                initial={{ x: "-100%" }}
                animate={{ x: `${progress - 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}
        
        {children}
      </div>
  );
};
