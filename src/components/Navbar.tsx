"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";

const navLinks = [
  { label: "CHAR", href: "#about" },
  { label: "QUESTS", href: "#work" },
  { label: "SKILLS", href: "#skills" },
  { label: "SAVE", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "linear" }}
      className={`fixed top-7 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-night-900/70 border-b border-night-700 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <a href="#" className="font-pixel text-[11px] text-glow-neon hover:text-glow-cyan transition-colors">
            AKASH.EXE
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group font-pixel text-[9px] text-warm-200 hover:text-neon transition-colors"
              >
                <span className="text-neon opacity-0 group-hover:opacity-100">▶</span> {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden font-pixel text-[9px] text-neon border-2 border-neon px-2 py-1.5"
            aria-label="Toggle menu"
          >
            {open ? "X" : "≡"}
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-200 ${open ? "max-h-72" : "max-h-0"}`}>
        <div className="px-4 pb-4 flex flex-col gap-3 bg-night-900/95 border-b-4 border-night-700">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-pixel text-[10px] text-warm-200 hover:text-neon py-1.5"
            >
              ▶ {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
