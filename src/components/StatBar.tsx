"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";

type Accent = "neon" | "magenta" | "cyan" | "gold";

const fill: Record<Accent, string> = {
  neon: "bg-neon shadow-[0_0_8px_#39ff9e]",
  magenta: "bg-magenta shadow-[0_0_8px_#ff3ea5]",
  cyan: "bg-cyan shadow-[0_0_8px_#36e2ff]",
  gold: "bg-gold shadow-[0_0_8px_#ffd23f]",
};

/** Segmented pixel stat bar (e.g. skill level). `value` is 0-100. */
export default function StatBar({
  value,
  segments = 20,
  accent = "neon",
  delay = 0,
}: {
  value: number;
  segments?: number;
  accent?: Accent;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const lit = Math.round((value / 100) * segments);

  return (
    <div ref={ref} className="flex gap-[3px] w-full">
      {Array.from({ length: segments }).map((_, i) => {
        const on = inView && i < lit;
        return (
          <div
            key={i}
            className={`h-3 flex-1 border border-night-900 transition-colors ${
              on ? fill[accent] : "bg-night-700"
            }`}
            style={{
              transitionDuration: "120ms",
              transitionDelay: reduced ? "0ms" : `${delay + i * 35}ms`,
            }}
          />
        );
      })}
    </div>
  );
}
