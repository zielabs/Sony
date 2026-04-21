"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface OverlayProps {
  scrollRange: [number, number];
  alignment: "left" | "right" | "center";
  children: React.ReactNode;
}

const OverlaySection: React.FC<OverlayProps> = ({ scrollRange, alignment, children }) => {
  const { scrollYProgress } = useScroll();
  
  // Calculate visibility based on scroll range
  const opacity = useTransform(
    scrollYProgress,
    [scrollRange[0] - 0.05, scrollRange[0], scrollRange[1], scrollRange[1] + 0.05],
    [0, 1, 1, 0]
  );
  
  const y = useTransform(
    scrollYProgress,
    [scrollRange[0] - 0.05, scrollRange[0], scrollRange[1], scrollRange[1] + 0.05],
    [20, 0, 0, -20]
  );

  const alignmentClasses = {
    left: "items-start text-left ml-[10%]",
    right: "items-end text-right mr-[10%]",
    center: "items-center text-center",
  };

  return (
    <motion.div
      style={{ opacity, y }}
      className={`fixed inset-0 flex flex-col justify-center pointer-events-none z-10 px-6 ${alignmentClasses[alignment]}`}
    >
      <div className="max-w-xl pointer-events-auto">
        {children}
      </div>
    </motion.div>
  );
};

export const ScrollytellingOverlays = () => {
  return (
    <>
      {/* HERO / INTRO (0–15% scroll) */}
      <OverlaySection scrollRange={[0, 0.1]} alignment="center">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-gradient">
          Sony WH-1000XM6
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-medium tracking-tight mb-6">
          Silence, perfected.
        </p>
        <p className="text-sm md:text-base text-white/40 max-w-md mx-auto leading-relaxed">
          Flagship wireless noise cancelling, re-engineered for a world that never stops.
        </p>
      </OverlaySection>

      {/* ENGINEERING REVEAL (15–40% scroll) */}
      <OverlaySection scrollRange={[0.15, 0.35]} alignment="left">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white/90">
          Precision-engineered <br /> for silence.
        </h2>
        <div className="space-y-4 max-w-md">
          <p className="text-lg text-white/60 leading-relaxed">
            Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
          </p>
          <p className="text-sm text-white/40 leading-relaxed">
            Every component is tuned for balance, power, and comfort—hour after hour.
          </p>
        </div>
      </OverlaySection>

      {/* NOISE CANCELLING (40–65% scroll) */}
      <OverlaySection scrollRange={[0.4, 0.6]} alignment="right">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white/90">
          Adaptive noise <br /> cancelling, redefined.
        </h2>
        <ul className="space-y-6 max-w-md">
          <li className="flex flex-col items-end">
            <span className="text-lg text-white/80 font-medium">Multi-microphone array</span>
            <span className="text-sm text-white/40">Listens in every direction to eliminate ambient sound.</span>
          </li>
          <li className="flex flex-col items-end">
            <span className="text-lg text-white/80 font-medium">Real-time AI analysis</span>
            <span className="text-sm text-white/40">Continuously adapts to your environment for peak isolation.</span>
          </li>
        </ul>
      </OverlaySection>

      {/* SOUND & UPSCALING (65–85% scroll) */}
      <OverlaySection scrollRange={[0.65, 0.85]} alignment="left">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white/90">
          Immersive, <br /> lifelike sound.
        </h2>
        <div className="space-y-4 max-w-md">
          <p className="text-lg text-white/60 leading-relaxed">
            High-performance drivers unlock detail, depth, and texture in every track.
          </p>
          <p className="text-sm text-white/40 leading-relaxed">
            AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
          </p>
        </div>
      </OverlaySection>

      {/* REASSEMBLY & CTA (85–100% scroll) */}
      <OverlaySection scrollRange={[0.9, 1.0]} alignment="center">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white/95">
          Hear everything. <br /> Feel nothing else.
        </h2>
        <p className="text-xl text-white/60 mb-10 max-w-lg mx-auto">
          WH-1000XM6. Designed for focus, crafted for comfort.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button className="px-8 py-4 rounded-full bg-white text-black font-bold text-sm tracking-wide hover:bg-white/90 transition-colors shadow-2xl">
            Pre-order Now
          </button>
          <button className="px-8 py-4 rounded-full border border-white/20 text-white font-medium text-sm tracking-wide hover:bg-white/5 transition-colors">
            See Full Specs
          </button>
        </div>
      </OverlaySection>
    </>
  );
};
