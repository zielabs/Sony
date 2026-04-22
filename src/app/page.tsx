"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useScroll, motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ScrollCanvas } from "@/components/ScrollCanvas";
import { ScrollytellingOverlays } from "@/components/ScrollytellingOverlays";
import {
  Cpu, Mic, Speaker, ShieldCheck, Check, ShoppingBag, Truck, RotateCcw,
  Shield, X, CheckCircle2, CreditCard, Lock, ChevronRight, Smartphone,
  Building2, Wallet
} from "lucide-react";

/* ── CONSTANTS & HELPERS ── */
const PRICE_IDR = "Rp 6.499.000";
const inputClass = "w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-brand-blue/50 transition-colors";

const PAYMENT_METHODS = [
  { id: "card", label: "Kartu Kredit / Debit", icon: CreditCard, desc: "Visa, Mastercard, AMEX" },
  { id: "qris", label: "QRIS / QR Code", icon: Smartphone, desc: "Scan dengan aplikasi e-wallet apapun" },
  { id: "transfer", label: "Transfer Bank", icon: Building2, desc: "BCA, Mandiri, BNI, BRI" },
  { id: "ewallet", label: "Dompet Digital", icon: Wallet, desc: "GoPay · OVO · Dana · ShopeePay" },
  { id: "paypal", label: "PayPal", icon: CreditCard, desc: "Bayar dengan akun PayPal kamu" },
];

/* ── TECHNOLOGY COMPONENTS ── */
const FeatureCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }} viewport={{ once: true }}
    className="bg-brand-charcoal/50 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm hover:border-brand-blue/30 transition-colors group"
  >
    <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
      <Icon className="w-6 h-6 text-brand-blue" />
    </div>
    <h3 className="text-lg md:text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
    <p className="text-white/60 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const ComponentShowcase = () => (
  <section id="technology" className="relative py-16 md:py-24 overflow-hidden bg-[#050505]">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,80,255,0.06)_0%,_transparent_70%)] pointer-events-none" />
    <div className="container mx-auto px-4 md:px-6">
      <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="flex items-center justify-center space-x-3 mb-10 md:mb-14">
        <div className="h-px w-8 md:w-12 bg-brand-blue/40" />
        <span className="text-[9px] md:text-[10px] font-mono tracking-[0.4em] text-brand-cyan/70 uppercase">Tampilan Komponen · WH-1000XM6</span>
        <div className="h-px w-8 md:w-12 bg-brand-blue/40" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} viewport={{ once: true }}>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-8 text-white/90">Audio Komputasional <br /> Secara Real-time.</h2>
          <div className="space-y-6 md:space-y-8">
            <div className="border-l-2 border-brand-blue pl-6 md:pl-8">
              <h4 className="text-base md:text-lg font-bold mb-2 text-white">DSEE Extreme AI</h4>
              <p className="text-sm text-white/50 leading-relaxed">Meningkatkan kualitas musik secara real-time, memulihkan suara frekuensi tinggi yang hilang akibat kompresi dengan akurasi tak tertandingi.</p>
            </div>
            <div className="border-l-2 border-brand-cyan/30 pl-6 md:pl-8">
              <h4 className="text-base md:text-lg font-bold mb-2 text-white">360 Reality Audio</h4>
              <p className="text-sm text-white/50 leading-relaxed">Soundstage personal yang memetakan bentuk telinga unikmu untuk pengalaman studio yang benar-benar imersif.</p>
            </div>
            <div className="border-l-2 border-white/10 pl-6 md:pl-8">
              <h4 className="text-base md:text-lg font-bold mb-2 text-white">Rakitan Presisi</h4>
              <p className="text-sm text-white/50 leading-relaxed">Setiap komponen — dari graphene driver hingga port USB-C — dirancang untuk ketahanan dan kesempurnaan akustik.</p>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.15 }} viewport={{ once: true }} className="relative">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <Image src="/assets/sequence/technology/component.png" alt="Diagram komponen" width={1330} height={890} className="w-full h-auto object-contain drop-shadow-2xl" priority />
          </motion.div>
          <p className="mt-4 md:mt-6 text-center text-[10px] text-white/20 tracking-[0.4em] uppercase">Diagram teknis — komponen internal</p>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ── BUY COMPONENTS ── */
const QRPlaceholder = () => (
  <div className="flex flex-col items-center py-6 space-y-4">
    <div className="w-36 h-36 md:w-40 md:h-40 rounded-2xl border-2 border-white/10 bg-white p-3">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {[0, 1, 2, 3, 4, 5, 6].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => {
          const v = ((r * 7 + c) * 13 + r + c) % 3 === 0;
          return v ? <rect key={`${r}${c}`} x={c * 14 + 1} y={r * 14 + 1} width={12} height={12} fill="#050505" /> : null;
        }))}
        <rect x="1" y="1" width="38" height="38" fill="none" stroke="#050505" strokeWidth="4" /><rect x="61" y="1" width="38" height="38" fill="none" stroke="#050505" strokeWidth="4" /><rect x="1" y="61" width="38" height="38" fill="none" stroke="#050505" strokeWidth="4" /><rect x="9" y="9" width="22" height="22" fill="#050505" /><rect x="69" y="9" width="22" height="22" fill="#050505" /><rect x="9" y="69" width="22" height="22" fill="#050505" />
      </svg>
    </div>
    <p className="text-xs text-white/40 text-center max-w-[200px] leading-relaxed">Buka aplikasi e-wallet kamu dan scan kode ini untuk membayar <span className="text-white font-bold">{PRICE_IDR}</span></p>
    <div className="flex items-center space-x-2">
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-2 h-2 rounded-full bg-brand-cyan" /><span className="text-[10px] text-white/30 tracking-widest uppercase">Menunggu pembayaran…</span>
    </div>
  </div>
);

const CheckoutModal = ({ open, onClose, color, video }: { open: boolean; onClose: () => void; color: string; video: string }) => {
  const [step, setStep] = useState<"form" | "processing" | "done">("form");
  const [method, setMethod] = useState("card");
  const handlePay = () => { setStep("processing"); setTimeout(() => setStep("done"), 2500); };
  const handleClose = () => { setStep("form"); setMethod("card"); onClose(); };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={step === "form" ? handleClose : undefined} className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]" />
          <motion.div initial={{ opacity: 0, scale: 0.93, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.93, y: 24 }} transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="fixed inset-x-2 sm:inset-0 bottom-0 sm:bottom-auto sm:m-auto w-auto sm:w-full sm:max-w-lg h-fit max-h-[95vh] overflow-y-auto bg-[#0A0A0C] border border-white/8 rounded-t-3xl sm:rounded-3xl z-[70] shadow-2xl">
            <AnimatePresence mode="wait">
              {step === "done" && (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-14 px-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-6"><CheckCircle2 className="w-10 h-10 text-green-400" /></div>
                  <h2 className="text-2xl font-bold mb-3">Pesanan Dikonfirmasi!</h2><p className="text-white/50 text-sm mb-2">WH-1000XM6 warna <span className="text-white/80">{color}</span> kamu sedang dalam perjalanan.</p><button onClick={handleClose} className="px-8 py-3 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold text-sm transition-all">Selesai</button>
                </motion.div>
              )}
              {step === "processing" && (
                <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-14 px-8">
                  <div className="w-12 h-12 rounded-full border-2 border-white/10 border-t-brand-blue animate-spin mb-6" /><p className="text-white/60 text-sm">Memproses pembayaran…</p>
                </motion.div>
              )}
              {step === "form" && (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/5"><div className="flex items-center space-x-2"><Lock className="w-4 h-4 text-brand-cyan" /><span className="text-sm font-bold">Checkout</span></div><button onClick={handleClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center"><X className="w-4 h-4 text-white/60" /></button></div>
                  <div className="px-5 py-5 space-y-5">
                    <div className="flex items-center space-x-4 bg-white/3 rounded-2xl p-4">
                      <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center overflow-hidden shrink-0"><video src={video} className="w-full h-full object-cover" autoPlay loop muted playsInline /></div>
                      <div className="flex-1 min-w-0"><p className="font-bold text-sm">WH-1000XM6</p><p className="text-xs text-white/40 truncate">{color}</p></div><span className="text-sm font-bold shrink-0">{PRICE_IDR}</span>
                    </div>
                    <div><label className="text-[10px] text-white/40 tracking-widest uppercase block mb-2">Email</label><input type="email" placeholder="kamu@email.com" className={inputClass} /></div>
                    <div><label className="text-[10px] text-white/40 tracking-widest uppercase block mb-2">Alamat Pengiriman</label><div className="space-y-2"><input type="text" placeholder="Nama lengkap" className={inputClass} /><input type="text" placeholder="Jalan / No. rumah" className={inputClass} /><div className="grid grid-cols-2 gap-2"><input type="text" placeholder="Kota" className={inputClass} /><input type="text" placeholder="Kode pos" className={inputClass} /></div></div></div>
                    <div><label className="text-[10px] text-white/40 tracking-widest uppercase block mb-3">Metode Pembayaran</label><div className="space-y-2">
                      {PAYMENT_METHODS.map(pm => (
                        <button key={pm.id} onClick={() => setMethod(pm.id)} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl border transition-all text-left ${method === pm.id ? "border-brand-blue bg-brand-blue/5" : "border-white/8 bg-white/3 hover:border-white/15"}`}>
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${method === pm.id ? "bg-brand-blue/20" : "bg-white/5"}`}><pm.icon className="w-4 h-4 text-white/70" /></div>
                          <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-white">{pm.label}</p><p className="text-[11px] text-white/40 truncate">{pm.desc}</p></div>
                          <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${method === pm.id ? "border-brand-blue" : "border-white/20"}`}>{method === pm.id && <div className="w-2 h-2 rounded-full bg-brand-blue" />}</div>
                        </button>
                      ))}
                    </div></div>
                    <AnimatePresence mode="wait">
                      {method === "card" && (<motion.div key="card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-2"><div className="bg-white/5 border border-white/8 rounded-xl px-4 py-3 flex items-center space-x-3"><CreditCard className="w-4 h-4 text-white/30 shrink-0" /><input type="text" placeholder="Nomor kartu" className="flex-1 bg-transparent text-sm text-white placeholder-white/20 focus:outline-none" /></div><div className="grid grid-cols-2 gap-2"><input type="text" placeholder="BL / TH" className={inputClass} /><input type="text" placeholder="CVV" className={inputClass} /></div></motion.div>)}
                      {method === "qris" && (<motion.div key="qris" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><QRPlaceholder /></motion.div>)}
                    </AnimatePresence>
                    <div className="bg-white/3 rounded-2xl p-4 space-y-2 text-sm"><div className="flex justify-between text-white/50"><span>Subtotal</span><span>{PRICE_IDR}</span></div><div className="flex justify-between text-white/50"><span>Ongkos Kirim</span><span className="text-green-400">Gratis</span></div><div className="flex justify-between font-bold text-white border-t border-white/5 pt-2"><span>Total</span><span>{PRICE_IDR}</span></div></div>
                    <button onClick={handlePay} className="w-full py-4 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold tracking-wide transition-all shadow-xl shadow-brand-blue/20 flex items-center justify-center space-x-2 active:scale-[0.98]">
                      <Lock className="w-4 h-4" /><span>{method === "qris" ? "Saya Sudah Scan & Bayar" : method === "transfer" ? "Saya Sudah Transfer" : `Bayar ${PRICE_IDR}`}</span><ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const BagDrawer = ({ open, onClose, color, video, onCheckout }: { open: boolean; onClose: () => void; color: string; video: string; onCheckout: () => void }) => (
  <AnimatePresence>
    {open && (
      <>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]" />
        <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="fixed top-0 right-0 h-full w-full max-w-xs sm:max-w-sm bg-[#0A0A0C] border-l border-white/5 z-[70] flex flex-col">
          <div className="flex items-center justify-between px-5 py-5 border-b border-white/5"><div className="flex items-center space-x-3"><CheckCircle2 className="w-5 h-5 text-green-400" /><span className="text-sm font-bold">Ditambahkan ke Keranjang</span></div><button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center"><X className="w-4 h-4 text-white/60" /></button></div>
          <div className="flex items-center space-x-4 px-5 py-5 border-b border-white/5"><div className="w-20 h-20 rounded-2xl bg-black flex items-center justify-center overflow-hidden shrink-0"><video src={video} className="w-full h-full object-cover" autoPlay loop muted playsInline /></div><div><p className="text-xs text-white/40 tracking-widest uppercase mb-1">Sony</p><p className="font-bold">WH-1000XM6</p><p className="text-sm text-white/50 mt-1">{color} · {PRICE_IDR}</p></div></div>
          <div className="px-5 py-5 space-y-3 border-b border-white/5 text-sm"><div className="flex justify-between text-white/50"><span>Subtotal</span><span>{PRICE_IDR}</span></div><div className="flex justify-between text-white/50"><span>Ongkos Kirim</span><span className="text-green-400">Gratis</span></div><div className="flex justify-between font-bold text-white pt-2 border-t border-white/5"><span>Total</span><span>{PRICE_IDR}</span></div></div>
          <div className="px-5 py-5 space-y-3 mt-auto"><button onClick={() => { onClose(); onCheckout(); }} className="w-full py-4 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold transition-all flex items-center justify-center space-x-2"><ShoppingBag className="w-4 h-4" /><span>Lihat Keranjang &amp; Checkout</span></button><button onClick={onClose} className="w-full py-4 rounded-full border border-white/10 hover:bg-white/5 text-white/70 text-sm font-medium transition-all">Lanjut Belanja</button></div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

/* ── MAIN HOME PAGE ── */
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedColor, setSelectedColor] = useState("Hitam Matte");
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const colors = [
    { name: "Hitam Matte", hex: "#0A0A0A", video: "/assets/buy/buy1.mp4" },
    { name: "Silver", hex: "#D1D1D1", video: "/assets/buy/buy2.mp4" },
    { name: "Midnight", hex: "#1A1F2C", video: "/assets/buy/buy3.mp4" },
  ];

  const activeColorObj = colors.find(c => c.name === selectedColor) || colors[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="relative bg-[#050505]">
      <Navbar />

      {/* ── SECTION 1: OVERVIEW (SCROLLYTELLING) ── */}
      <div id="overview" ref={containerRef} className="relative h-[800vh]">
        <ScrollCanvas frameCount={145} path="/assets/sequence/view" scrollYProgress={scrollYProgress}>
          <ScrollytellingOverlays scrollYProgress={scrollYProgress} />
        </ScrollCanvas>
      </div>

      {/* ── SECTIONS AFTER OVERVIEW ── */}
      <div className="relative z-20 bg-brand-black">
        {/* ── SECTION 2: TECHNOLOGY ── */}
        <section className="pt-20 pb-16 md:pb-24 px-4 md:px-6 border-t border-white/5">
        <div className="container mx-auto">
          <div className="text-center mb-14 md:mb-24 relative">
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-brand-cyan text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase mb-4">Keunggulan Rekayasa</motion.p>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-6 md:mb-8">Masa depan dari <br /><span className="text-gradient">rekayasa suara.</span></h2>
            <p className="text-white/60 max-w-xl mx-auto text-base md:text-lg leading-relaxed px-4">WH-1000XM6 bukan sekadar headphone — ini adalah puncak riset akustik dan kecerdasan komputasional.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <FeatureCard icon={Cpu} title="QNP1 Processor" delay={0.1} description="Prosesor Quantum Noise kami menangani jutaan kalkulasi per detik untuk adaptasi instan." />
            <FeatureCard icon={Speaker} title="Graphene Driver" delay={0.2} description="Driver 40mm ultra-ringan menghadirkan respons transien super cepat dan bass tanpa distorsi." />
            <FeatureCard icon={Mic} title="12-Mic Array" delay={0.3} description="Struktur mikrofon revolusioner yang menangkap suara dari segala arah dengan presisi bedah." />
            <FeatureCard icon={ShieldCheck} title="Bio-Cushions" delay={0.4} description="Dirancang menggunakan data pemetaan tekanan untuk segel akustik sempurna dan kenyamanan seharian." />
          </div>
        </div>
      </section>

      <ComponentShowcase />

      {/* ── SECTION 3: BUY ── */}
      <section id="buy" className="py-24 md:py-32 border-t border-white/5">
        <BagDrawer open={bagOpen} onClose={() => setBagOpen(false)} color={selectedColor} video={activeColorObj.video} onCheckout={() => setCheckoutOpen(true)} />
        <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} color={selectedColor} video={activeColorObj.video} />

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-start">
            {/* Video Section */}
            <div className="relative lg:sticky lg:top-32">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}
                className="relative aspect-square rounded-[32px] md:rounded-[40px] bg-black border border-white/5 overflow-hidden">
                <video key={selectedColor} src={activeColorObj.video} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center pointer-events-none"><span className="text-[10px] text-white/30 tracking-[0.5em] uppercase">{selectedColor}</span></div>
              </motion.div>
            </div>

            {/* Info Section */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
              <p className="text-brand-blue text-xs md:text-sm font-bold tracking-widest uppercase mb-3">Tersedia Sekarang</p>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter mb-3">WH-1000XM6</h1>
              <p className="text-xl md:text-2xl font-light text-white/60 mb-8 md:mb-12">{PRICE_IDR}</p>
              <div className="space-y-8 md:space-y-12">
                <div>
                  <h3 className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-white/40 mb-4 md:mb-6">Pilih Warna</h3>
                  <div className="flex flex-wrap gap-3 md:gap-4">
                    {colors.map(c => <div key={c.name} onClick={() => setSelectedColor(c.name)} className={`flex flex-col items-center space-y-2 p-4 md:p-6 rounded-3xl border-2 transition-all cursor-pointer ${selectedColor === c.name ? "border-brand-blue bg-brand-blue/5" : "border-white/5 hover:border-white/10"}`}><div className="w-10 h-10 md:w-12 md:h-12 rounded-full shadow-2xl border border-white/10" style={{ backgroundColor: c.hex }} /><span className={`text-[10px] md:text-xs font-bold tracking-widest uppercase ${selectedColor === c.name ? "text-white" : "text-white/40"}`}>{c.name}</span></div>)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 md:gap-8 py-8 md:py-12 border-y border-white/5">
                  <div className="flex items-start space-x-3"><Truck className="w-5 h-5 text-brand-blue mt-0.5 shrink-0" /><div><h4 className="text-sm font-bold">Gratis Ongkir</h4><p className="text-xs text-white/40 mt-1">Estimasi 2-3 hari kerja</p></div></div>
                  <div className="flex items-start space-x-3"><RotateCcw className="w-5 h-5 text-brand-blue mt-0.5 shrink-0" /><div><h4 className="text-sm font-bold">30 Hari Retur</h4><p className="text-xs text-white/40 mt-1">Garansi tanpa ribet</p></div></div>
                </div>
                <div className="space-y-3">
                  <button onClick={() => setBagOpen(true)} className="w-full py-5 md:py-6 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold tracking-wide transition-all shadow-xl shadow-brand-blue/20 flex items-center justify-center space-x-2 active:scale-[0.98]"><ShoppingBag className="w-5 h-5" /><span>Tambah ke Keranjang</span></button>
                  <button onClick={() => setCheckoutOpen(true)} className="w-full py-5 md:py-6 rounded-full border border-white/10 hover:bg-white/5 text-white font-bold tracking-wide transition-all active:scale-[0.98]">Checkout Cepat</button>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 pt-4"><div className="flex items-center space-x-2 text-[10px] text-white/30 uppercase tracking-[0.2em]"><Shield className="w-3 h-3" /><span>Garansi 2 Tahun</span></div><div className="flex items-center space-x-2 text-[10px] text-white/30 uppercase tracking-[0.2em]"><Check className="w-3 h-3" /><span>Produk Resmi</span></div></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ── FOOTER ── */}
      <footer className="relative z-20 bg-brand-black border-t border-white/5">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-blue/40 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-12 mb-12 md:mb-16">
            <div className="sm:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-white font-black text-xl tracking-tight">Sony</span>
                <span className="text-white/20 text-xs tracking-[0.3em] uppercase mt-1">WH-1000XM6</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">Noise cancelling terdepan bertemu kecerdasan audio komputasional. Keheningan, disempurnakan.</p>
              <div className="flex items-center space-x-2">
                <input type="email" placeholder="Masukkan email kamu" className="flex-1 bg-white/5 border border-white/8 rounded-full px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-blue/50 transition-colors min-w-0" />
                <button className="px-4 py-2.5 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-bold tracking-wide transition-all whitespace-nowrap">Berlangganan</button>
              </div>
            </div>
            {Object.entries({
              Produk: ["Overview", "Teknologi", "Spesifikasi", "Aksesori", "Bandingkan"],
              Dukungan: ["Daftarkan Produk", "Panduan Pengguna", "Update Software", "Garansi", "Hubungi Kami"],
              Perusahaan: ["Tentang Sony", "Keberlanjutan", "Karir", "Ruang Pers", "Investor"]
            }).map(([title, items]) => (
              <div key={title}>
                <h4 className="text-[10px] text-white/30 font-bold tracking-[0.3em] uppercase mb-5">{title}</h4>
                <ul className="space-y-3">
                  {items.map(l => (
                    <li key={l}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="h-px bg-white/5 mb-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-[11px] text-white/20">© 2025 Sony Electronics Inc. Hak cipta dilindungi undang-undang.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {["Kebijakan Privasi", "Syarat Layanan", "Aksesibilitas", "Pengaturan Cookie"].map(l => (
                <a key={l} href="#" className="text-[11px] text-white/30 hover:text-white/70 transition-colors">{l}</a>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              {["VISA", "MC", "AMEX", "PayPal", "QRIS"].map(p => (
                <div key={p} className="px-2 py-1 rounded bg-white/5 border border-white/8 text-[9px] font-bold text-white/30 tracking-wider">{p}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  </main>
  );
}
