"use client";

import { motion, useReducedMotion } from "motion/react";

type Accent = "neon" | "magenta" | "cyan" | "gold";

const boxClass: Record<Accent, string> = {
  neon: "pixel-box pixel-box-neon",
  magenta: "pixel-box pixel-box-magenta",
  cyan: "pixel-box pixel-box-cyan",
  gold: "pixel-box pixel-box-gold",
};
const barClass: Record<Accent, string> = {
  neon: "bg-neon text-[#04140c]",
  magenta: "bg-magenta text-[#170414]",
  cyan: "bg-cyan text-[#04141a]",
  gold: "bg-gold text-[#1a1400]",
};

export default function PixelPanel({
  title,
  accent = "neon",
  className = "",
  children,
}: {
  title?: string;
  accent?: Accent;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "linear" }}
      className={`${boxClass[accent]} ${className}`}
    >
      {title && (
        <div
          className={`font-pixel text-[10px] sm:text-xs px-3 py-2 flex items-center gap-2 ${barClass[accent]}`}
        >
          <span className="flex gap-1">
            <span className="w-2 h-2 bg-black/40" />
            <span className="w-2 h-2 bg-black/40" />
          </span>
          {title}
        </div>
      )}
      <div className="p-5 sm:p-6">{children}</div>
    </motion.div>
  );
}
