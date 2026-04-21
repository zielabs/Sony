"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass h-12" : "bg-transparent h-16"
      }`}
    >
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight text-white/90">
            Sony
          </span>
          <span className="text-xs font-light tracking-[0.2em] text-white/40 pt-1 uppercase">
            WH-1000XM6
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8">
          {["Overview", "Technology", "Noise Cancelling", "Specs"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-xs font-medium text-white/60 hover:text-white transition-colors tracking-wide"
            >
              {link}
            </a>
          ))}
          <a
            href="#buy"
            className="text-xs font-medium text-white/60 hover:text-white transition-colors tracking-wide"
          >
            Buy
          </a>
        </div>

        {/* CTA */}
        <div className="flex items-center">
          <button className="relative group overflow-hidden px-4 py-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan p-[1px]">
            <div className="absolute inset-0 bg-brand-blue group-hover:opacity-0 transition-opacity" />
            <div className="relative px-3 py-0.5 rounded-full bg-brand-black flex items-center space-x-1">
              <span className="text-[11px] font-semibold tracking-wide text-white">
                Experience WH-1000XM6
              </span>
              <ChevronRight className="w-3 h-3 text-white" />
            </div>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};
