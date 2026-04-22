"use client";

import React from "react";
import { motion, useTransform, MotionValue } from "framer-motion";

/* ─────────────────────────────────────
   Shared helper
──────────────────────────────────────*/
function buildRange(s: number, e: number): [number, number, number, number] {
  const buf = 0.025;
  const a = Math.max(0, s - buf);
  const d = Math.min(1, e + buf);
  const b = Math.max(a + 0.001, s);
  const c = Math.min(d - 0.001, e);
  return [a, b, c, d];
}

/* ─────────────────────────────────────
   OverlaySection – fades per scroll pos
──────────────────────────────────────*/
interface SectionProps {
  start: number;
  end: number;
  alignment: "left" | "right" | "center";
  children: React.ReactNode;
  scrollYProgress: MotionValue<number>;
}

const OverlaySection: React.FC<SectionProps> = ({
  start, end, alignment, children, scrollYProgress,
}) => {
  const r = buildRange(start, end);
  const opacity = useTransform(scrollYProgress, r, [0, 1, 1, 0]);
  const y       = useTransform(scrollYProgress, r, [24, 0, 0, -24]);

  const align = {
    left:   "items-start text-left pl-[6%] md:pl-[10%]",
    right:  "items-end   text-right pr-[6%] md:pr-[10%]",
    center: "items-center text-center",
  }[alignment];

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center z-10 px-4 pointer-events-none ${align}`}
    >
      <div className="max-w-xs sm:max-w-md md:max-w-xl pointer-events-auto">
        {children}
      </div>
    </motion.div>
  );
};

/* ─────────────────────────────────────
   HUD progress bar + log text
  Each log line is its own component so
  hooks are always called unconditionally.
──────────────────────────────────────*/
const HudLine0 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.00, 0.02, 0.08, 0.10], [0,1,1,0]);
  const y  = useTransform(p, [0.00, 0.10], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">SYSTEM_IDLE · MENUNGGU_PEMINDAIAN</motion.p>;
};
const HudLine1 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.10, 0.12, 0.18, 0.20], [0,1,1,0]);
  const y  = useTransform(p, [0.10, 0.20], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">MEMULAI_SEKUEN_PEMBONGKARAN</motion.p>;
};
const HudLine2 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.20, 0.22, 0.28, 0.30], [0,1,1,0]);
  const y  = useTransform(p, [0.20, 0.30], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">DRIVER_GRAPHENE_40MM · TERDETEKSI</motion.p>;
};
const HudLine3 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.30, 0.32, 0.38, 0.40], [0,1,1,0]);
  const y  = useTransform(p, [0.30, 0.40], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">INTEGRITAS_SEAL_AKUSTIK · 100%</motion.p>;
};
const HudLine4 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.40, 0.42, 0.48, 0.50], [0,1,1,0]);
  const y  = useTransform(p, [0.40, 0.50], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">NOISE_CANCELLING_ADAPTIF · AKTIF</motion.p>;
};
const HudLine5 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.50, 0.52, 0.58, 0.60], [0,1,1,0]);
  const y  = useTransform(p, [0.50, 0.60], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">CHIP_QNP1_QUANTUM · TERHUBUNG</motion.p>;
};
const HudLine6 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.60, 0.62, 0.68, 0.70], [0,1,1,0]);
  const y  = useTransform(p, [0.60, 0.70], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">RESTORASI_AI_DSEE_EXTREME · ON</motion.p>;
};
const HudLine7 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.70, 0.72, 0.78, 0.80], [0,1,1,0]);
  const y  = useTransform(p, [0.70, 0.80], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">SINKRONISASI_360_REALITY_AUDIO</motion.p>;
};
const HudLine8 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.80, 0.82, 0.88, 0.90], [0,1,1,0]);
  const y  = useTransform(p, [0.80, 0.90], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">SEKUEN_PERAKITAN_AKHIR · 98%</motion.p>;
};
const HudLine9 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.90, 0.92, 0.98, 1.00], [0,1,1,0]);
  const y  = useTransform(p, [0.90, 1.00], [8,-8]);
  return <motion.p style={{opacity:op,y}} className="absolute inset-0 text-[9px] font-mono text-white/60 tracking-widest whitespace-nowrap">SISTEM_ONLINE · WH-1000XM6_SIAP</motion.p>;
};

const HudLog = ({ p }: { p: MotionValue<number> }) => (
  <div className="fixed bottom-20 left-5 md:left-8 z-50 pointer-events-none select-none">
    <div className="flex items-start gap-2.5">
      <div className="w-0.5 h-12 bg-white/10 rounded-full overflow-hidden mt-1">
        <motion.div className="w-full bg-brand-blue" style={{ scaleY: p, transformOrigin: "top" }} />
      </div>
      <div className="space-y-1">
        <p className="text-[9px] font-mono text-brand-cyan/50 tracking-[0.25em] uppercase">Sistem Log v6.0</p>
        <div className="relative h-4 overflow-hidden">
          <HudLine0 p={p}/><HudLine1 p={p}/><HudLine2 p={p}/><HudLine3 p={p}/><HudLine4 p={p}/>
          <HudLine5 p={p}/><HudLine6 p={p}/><HudLine7 p={p}/><HudLine8 p={p}/><HudLine9 p={p}/>
        </div>
        <div className="flex items-center gap-1.5">
          <motion.div animate={{ opacity:[0.2,1,0.2] }} transition={{ duration:1.6, repeat:Infinity }} className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
          <p className="text-[8px] font-mono text-white/20">DATA_STREAM_ACTIVE</p>
        </div>
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────
   Insight Bar – bottom strip
  Each insight is its own component.
──────────────────────────────────────*/
const Ins0 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.00, 0.05, 0.09, 0.10], [0,1,1,0]);
  const x  = useTransform(p, [0.00, 0.10], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">Sony WH-1000XM6 menetapkan standar baru dalam teknologi audio nirkabel premium.</motion.p>;
};
const Ins1 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.10, 0.15, 0.19, 0.20], [0,1,1,0]);
  const x  = useTransform(p, [0.10, 0.20], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">Setiap kurva casing dirancang secara ergonomis untuk distribusi tekanan yang merata di kepala.</motion.p>;
};
const Ins2 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.20, 0.25, 0.29, 0.30], [0,1,1,0]);
  const x  = useTransform(p, [0.20, 0.30], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">Material Graphene ultra-ringan pada driver menghadirkan respons frekuensi yang sangat akurat.</motion.p>;
};
const Ins3 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.30, 0.35, 0.39, 0.40], [0,1,1,0]);
  const x  = useTransform(p, [0.30, 0.40], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">Struktur kedap suara yang disempurnakan menciptakan isolasi pasif yang luar biasa dari kebisingan.</motion.p>;
};
const Ins4 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.40, 0.45, 0.49, 0.50], [0,1,1,0]);
  const x  = useTransform(p, [0.40, 0.50], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">12 mikrofon internal memantau tekanan akustik 700× per detik untuk Adaptive NC yang sempurna.</motion.p>;
};
const Ins5 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.50, 0.55, 0.59, 0.60], [0,1,1,0]);
  const x  = useTransform(p, [0.50, 0.60], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">Prosesor Quantum QNP1 menghadirkan daya komputasi 2× dari generasi WH-1000XM5 sebelumnya.</motion.p>;
};
const Ins6 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.60, 0.65, 0.69, 0.70], [0,1,1,0]);
  const x  = useTransform(p, [0.60, 0.70], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">DSEE Extreme™ AI memulihkan detail frekuensi tinggi yang hilang akibat kompresi streaming.</motion.p>;
};
const Ins7 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.70, 0.75, 0.79, 0.80], [0,1,1,0]);
  const x  = useTransform(p, [0.70, 0.80], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">LDAC memungkinkan streaming audio 3× lebih kaya data dibandingkan Bluetooth konvensional.</motion.p>;
};
const Ins8 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.80, 0.85, 0.89, 0.90], [0,1,1,0]);
  const x  = useTransform(p, [0.80, 0.90], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">Baterai 40 jam dan pengisian cepat — cukup 3 menit untuk 3 jam pemutaran penuh.</motion.p>;
};
const Ins9 = ({ p }: { p: MotionValue<number> }) => {
  const op = useTransform(p, [0.90, 0.93, 0.98, 1.00], [0,1,1,0]);
  const x  = useTransform(p, [0.90, 1.00], [16,-16]);
  return <motion.p style={{opacity:op,x}} className="absolute inset-0 text-[11px] md:text-sm text-white/60 font-medium italic truncate">Desain lipat premium dengan bobot 250g — sempurna untuk perjalanan jauh tanpa kompromi.</motion.p>;
};

const InsightBar = ({ p }: { p: MotionValue<number> }) => (
  <div className="fixed bottom-0 left-0 right-0 h-14 md:h-16 bg-black/50 backdrop-blur-lg border-t border-white/[0.06] z-50 pointer-events-none select-none">
    <div className="h-full container mx-auto px-5 md:px-8 flex items-center gap-5">
      <div className="shrink-0 flex flex-col gap-0.5">
        <span className="text-[9px] font-bold text-brand-blue tracking-[0.3em] uppercase">Insight</span>
        <div className="h-0.5 w-full bg-brand-blue rounded-full" />
      </div>
      <div className="hidden sm:block w-px h-5 bg-white/10" />
      <div className="relative flex-1 h-5 overflow-hidden">
        <Ins0 p={p}/><Ins1 p={p}/><Ins2 p={p}/><Ins3 p={p}/><Ins4 p={p}/>
        <Ins5 p={p}/><Ins6 p={p}/><Ins7 p={p}/><Ins8 p={p}/><Ins9 p={p}/>
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────
   Main Export
──────────────────────────────────────*/
export const ScrollytellingOverlays = ({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) => {
  const p = scrollYProgress;
  return (
    <div className="absolute inset-0 z-10">

      {/* 1 · HERO — 0 to 9% */}
      <OverlaySection start={0} end={0.09} alignment="center" scrollYProgress={p}>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-gradient">
          Sony WH-1000XM6
        </h1>
        <p className="text-base sm:text-xl md:text-2xl text-white/80 font-medium tracking-tight mb-4">
          Keheningan, disempurnakan.
        </p>
        <p className="text-xs sm:text-sm text-white/40 max-w-sm mx-auto leading-relaxed">
          Noise cancelling terdepan, dirancang ulang untuk dunia yang tak pernah berhenti bergerak.
        </p>
      </OverlaySection>

      {/* 2 · ENGINEERING — 14 to 33% */}
      <OverlaySection start={0.14} end={0.33} alignment="left" scrollYProgress={p}>
        <p className="text-[10px] text-brand-cyan font-mono tracking-[0.35em] uppercase mb-3">Presisi Rekayasa</p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 text-white/90">
          Dirancang dengan<br className="hidden sm:block" /> presisi tinggi.
        </h2>
        <div className="space-y-4 max-w-sm">
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Driver Graphene 40mm, ruang akustik tertutup, dan aliran udara yang dioptimalkan menghadirkan kejernihan suara setara studio rekaman.
          </p>
          <p className="text-xs text-white/35 leading-relaxed">
            Setiap komponen disetel untuk keseimbangan sempurna — tenaga, detail, dan kenyamanan jam demi jam.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] text-white/40 tracking-widest uppercase">Driver Graphene 40mm</span>
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] text-white/40 tracking-widest uppercase">Bio-Cushions Pro</span>
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] text-white/40 tracking-widest uppercase">USB-C Fast Charge</span>
          </div>
        </div>
      </OverlaySection>

      {/* 3 · NOISE CANCELLING — 38 to 53% */}
      <OverlaySection start={0.38} end={0.53} alignment="right" scrollYProgress={p}>
        <p className="text-[10px] text-brand-blue font-mono tracking-[0.35em] uppercase mb-3">Adaptive NC</p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 text-white/90">
          Keheningan,<br className="hidden sm:block" /> tanpa batas.
        </h2>
        <div className="space-y-4 max-w-sm ml-auto">
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Teknologi Adaptive Noise Cancelling generasi terbaru yang menyesuaikan diri dengan lingkungan sekitarmu secara real-time.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/[0.07]">
              <p className="text-[10px] text-brand-cyan mb-1 tracking-wide">Array Mikrofon</p>
              <p className="text-sm font-bold text-white">12-Mic System</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/[0.07]">
              <p className="text-[10px] text-brand-cyan mb-1 tracking-wide">Sensor Tekanan</p>
              <p className="text-sm font-bold text-white">700× / detik</p>
            </div>
          </div>
        </div>
      </OverlaySection>

      {/* 4 · COMPUTATIONAL AUDIO — 58 to 72% */}
      <OverlaySection start={0.58} end={0.72} alignment="left" scrollYProgress={p}>
        <p className="text-[10px] text-brand-cyan font-mono tracking-[0.35em] uppercase mb-3">Audio AI</p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 text-white/90">
          Kecerdasan<br className="hidden sm:block" /> Audio Komputasional.
        </h2>
        <div className="space-y-4 max-w-sm">
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Prosesor QNP1 memproses jutaan kalkulasi per detik untuk mengoptimalkan suara secara instan di setiap kondisi.
          </p>
          <div className="p-4 rounded-2xl bg-brand-blue/10 border border-brand-blue/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
              <p className="text-xs font-bold text-white tracking-wide">DSEE Extreme™ AI</p>
            </div>
            <p className="text-[10px] text-white/50 leading-relaxed">
              Memulihkan detail frekuensi tinggi yang hilang dari kompresi audio secara real-time menggunakan Edge-AI.
            </p>
          </div>
        </div>
      </OverlaySection>

      {/* 5 · IMMERSIVE SOUND — 77 to 90% */}
      <OverlaySection start={0.77} end={0.90} alignment="right" scrollYProgress={p}>
        <p className="text-[10px] text-brand-blue font-mono tracking-[0.35em] uppercase mb-3">360 Reality Audio</p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 text-white/90">
          Suara imersif,<br className="hidden sm:block" /> nyata seperti hidup.
        </h2>
        <div className="space-y-4 max-w-sm ml-auto">
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Driver berperforma tinggi membuka setiap lapisan detail, kedalaman, dan tekstur yang tersembunyi di dalam musikmu.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/[0.07]">
              <p className="text-[10px] text-brand-cyan mb-1 tracking-wide">Konektivitas</p>
              <p className="text-sm font-bold text-white">LDAC Hi-Res</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/[0.07]">
              <p className="text-[10px] text-brand-cyan mb-1 tracking-wide">Baterai</p>
              <p className="text-sm font-bold text-white">40 Jam</p>
            </div>
          </div>
          <p className="text-[11px] text-white/30 italic leading-relaxed">
            "Seperti berada di baris depan konser privat milikmu sendiri."
          </p>
        </div>
      </OverlaySection>

      {/* 6 · CTA — 95 to 100% */}
      <OverlaySection start={0.95} end={1.0} alignment="center" scrollYProgress={p}>
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-5 text-white/95">
          Dengar segalanya.<br />Rasakan keheningan.
        </h2>
        <p className="text-sm sm:text-lg text-white/50 mb-8 max-w-md mx-auto leading-relaxed">
          Sony WH-1000XM6. Dirancang untuk fokus absolut, dibuat untuk kenyamanan tanpa batas.
        </p>
        <div className="flex flex-col items-center gap-4">
          <a href="#buy" className="inline-block px-10 py-4 rounded-full bg-white text-black font-bold text-sm tracking-wide hover:bg-white/90 transition-colors shadow-2xl">
            Pre-order Sekarang
          </a>
          <span className="text-[9px] text-white/20 tracking-[0.5em] uppercase">Produk Resmi · Sony Indonesia</span>
        </div>
      </OverlaySection>

      {/* Fixed persistent UI */}
      <HudLog p={p} />
      <InsightBar p={p} />
    </div>
  );
};
