"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

type Accent = "neon" | "magenta" | "cyan" | "gold";

interface ProjectCard3DProps {
  title: string;
  description: string;
  tags: string[];
  year: string;
  accent: Accent;
  reward: string;
  difficulty: number;
  index: number;
  github?: string;
  live?: string;
}

const box: Record<Accent, string> = {
  neon: "pixel-box pixel-box-neon",
  magenta: "pixel-box pixel-box-magenta",
  cyan: "pixel-box pixel-box-cyan",
  gold: "pixel-box pixel-box-gold",
};
const txt: Record<Accent, string> = {
  neon: "text-glow-neon",
  magenta: "text-glow-magenta",
  cyan: "text-glow-cyan",
  gold: "text-glow-gold",
};
const chip: Record<Accent, string> = {
  neon: "border-neon/60 text-neon",
  magenta: "border-magenta/60 text-magenta",
  cyan: "border-cyan/60 text-cyan",
  gold: "border-gold/60 text-gold",
};
const glow: Record<Accent, string> = {
  neon: "rgba(57,255,158,0.18)",
  magenta: "rgba(255,62,165,0.18)",
  cyan: "rgba(54,226,255,0.18)",
  gold: "rgba(255,210,63,0.18)",
};

export default function ProjectCard3D({
  title,
  description,
  tags,
  year,
  accent,
  reward,
  difficulty,
  index,
  github,
  live,
}: ProjectCard3DProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [9, -9]), {
    stiffness: 200,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), {
    stiffness: 200,
    damping: 18,
  });
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, ${glow[accent]}, transparent 60%)`;

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 36, rotateX: -8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      whileHover={reduced ? undefined : { y: -8, scale: 1.02 }}
      className={`group ${box[accent]} p-5 relative preserve-3d`}
    >
      {/* moving sheen */}
      {!reduced && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: sheen }}
        />
      )}

      <div style={reduced ? undefined : { transform: "translateZ(40px)" }}>
        {/* header */}
        <div className="flex items-center justify-between mb-3 text-xs font-bold tracking-wide">
          <span className="text-warm-300">QUEST #{String(index + 1).padStart(2, "0")}</span>
          <span className="text-warm-300">{year}</span>
        </div>

        <h3 className={`font-pixel text-base sm:text-lg ${txt[accent]} leading-snug`}>
          {title}
        </h3>

        {/* difficulty stars */}
        <div className="mt-3 flex items-center gap-1 text-base">
          <span className="text-xs font-bold text-warm-300 mr-1">DIFF</span>
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3 + i * 0.06, type: "spring", stiffness: 300 }}
              className={i < difficulty ? "text-gold" : "text-night-500"}
            >
              ★
            </motion.span>
          ))}
        </div>

        <p className="mt-3 text-base leading-relaxed text-warm-200">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2 py-0.5 rounded-md border ${chip[accent]} bg-night-900/60`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-night-600 flex items-center justify-between">
          <span className="text-sm font-bold text-gold animate-twinkle">{reward}</span>
          <div className="flex items-center gap-3">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs font-bold text-warm-300 hover:text-neon transition-colors"
              >
                ⌥ CODE
              </a>
            )}
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs font-bold text-cyan hover:text-glow-cyan transition-colors"
              >
                ▶ LIVE
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
