"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

interface ScrollCanvasProps {
  frameCount: number;
  path: string;
}

export const ScrollCanvas: React.FC<ScrollCanvasProps> = ({ frameCount, path }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Scroll logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0 to 1) to frame index (0 to 144)
  // We want to go forward then backward: 
  // 0 -> 0.5 scroll => frames 1 -> 145
  // 0.5 -> 1.0 scroll => frames 145 -> 1
  const frameIndex = useTransform(scrollYProgress, [0, 0.5, 1], [1, frameCount, 1]);

  useEffect(() => {
    const loadImages = async () => {
      const imgArray: HTMLImageElement[] = [];
      const promises = [];

      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = `${path}/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
        imgArray[i] = img; // Offset by 1 to match frame index
        promises.push(new Promise((resolve) => (img.onload = resolve)));
      }

      await Promise.all(promises);
      setImages(imgArray);
      setIsLoaded(true);
    };

    loadImages();
  }, [frameCount, path]);

  useEffect(() => {
    const render = () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context || !isLoaded) return;

      const currentFrame = Math.round(frameIndex.get());
      const img = images[currentFrame];

      if (img) {
        // Clear canvas
        context.clearRect(0, 0, canvas.width, canvas.height);

        // Calculate aspect ratio fit
        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = img.width / img.height;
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
    };

    // Listen to changes in frameIndex
    const unsubscribe = frameIndex.on("change", () => {
      requestAnimationFrame(render);
    });

    // Initial render
    render();

    // Handle resize
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth * window.devicePixelRatio;
        canvas.height = window.innerHeight * window.devicePixelRatio;
        render();
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [isLoaded, images, frameIndex]);

  return (
    <div ref={containerRef} className="h-[600vh] relative w-full">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* Subtle radial gradient background */}
        <div className="absolute inset-0 bg-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,80,255,0.05)_0%,_rgba(5,5,5,0)_70%)]" />
        
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain"
          style={{ 
            width: "100%", 
            height: "100%",
            display: isLoaded ? "block" : "none"
          }}
        />
        
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white/20 text-xs tracking-widest uppercase"
            >
              Initializing Engineering Data...
            </motion.div>
          </div>
        )}
      </div>
      
      {/* Scroll Overlays (handled in parent or here) */}
    </div>
  );
};
