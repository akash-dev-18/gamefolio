"use client";

import { motion, useReducedMotion } from "motion/react";

type Accent = "neon" | "cyan" | "magenta" | "gold";

const glow: Record<Accent, string> = {
  neon: "text-glow-neon",
  cyan: "text-glow-cyan",
  magenta: "text-glow-magenta",
  gold: "text-glow-gold",
};
const bar: Record<Accent, string> = {
  neon: "from-neon",
  cyan: "from-cyan",
  magenta: "from-magenta",
  gold: "from-gold",
};

/** Animated section title + path-style subtitle. */
export default function SectionHeader({
  title,
  subtitle,
  accent = "neon",
}: {
  title: string;
  subtitle: string;
  accent?: Accent;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="mb-9">
      <motion.h2
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20, rotateX: -40 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`font-pixel text-2xl sm:text-4xl ${glow[accent]}`}
        style={{ transformPerspective: 600 }}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-3 h-[2px] w-28 origin-left bg-gradient-to-r ${bar[accent]} to-transparent`}
      />
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-3 text-sm text-warm-300 tracking-wide"
      >
        ▸ {subtitle}
      </motion.p>
    </div>
  );
}
