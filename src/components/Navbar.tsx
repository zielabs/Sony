"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Menu, X } from "lucide-react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#overview",   label: "Overview" },
    { href: "#technology", label: "Teknologi" },
    { href: "#buy",        label: "Beli" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false);
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass h-14" : "bg-transparent h-16"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="#overview" onClick={(e) => handleNavClick(e, "#overview")} className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tight text-white/90">Sony</span>
            <span className="text-[10px] font-light tracking-[0.2em] text-white/40 pt-1 uppercase hidden sm:block">WH-1000XM6</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)} className="text-xs font-medium text-white/60 hover:text-white transition-colors tracking-wide cursor-pointer">
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center space-x-3">
            <a href="#buy" onClick={(e) => handleNavClick(e, "#buy")} className="hidden sm:flex relative group overflow-hidden px-4 py-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan p-[1px]">
              <div className="absolute inset-0 bg-brand-blue group-hover:opacity-0 transition-opacity" />
              <div className="relative px-3 py-0.5 rounded-full bg-brand-black flex items-center space-x-1">
                <span className="text-[11px] font-semibold tracking-wide text-white">Beli Sekarang</span>
                <ChevronRight className="w-3 h-3 text-white" />
              </div>
            </a>

            <button onClick={() => setMenuOpen(o => !o)} className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
              {menuOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-64 bg-[#0A0A0C] border-l border-white/5 z-50 flex flex-col pt-20 px-6 md:hidden">
              <nav className="space-y-2">
                {links.map(l => (
                  <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)}
                    className="block py-3 text-base font-medium text-white/70 hover:text-white border-b border-white/5 transition-colors">
                    {l.label}
                  </a>
                ))}
              </nav>
              <div className="mt-8">
                <a href="#buy" onClick={(e) => handleNavClick(e, "#buy")}
                  className="w-full py-3 rounded-full bg-brand-blue text-white text-sm font-bold text-center block">
                  Beli Sekarang
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
