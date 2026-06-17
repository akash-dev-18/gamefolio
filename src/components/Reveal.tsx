"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

type Dir = "up" | "down" | "left" | "right" | "scale";

const make = (dir: Dir): Variants => {
  const dist = 40;
  const from: Record<string, number> = { opacity: 0 };
  if (dir === "up") from.y = dist;
  if (dir === "down") from.y = -dist;
  if (dir === "left") from.x = dist;
  if (dir === "right") from.x = -dist;
  if (dir === "scale") from.scale = 0.85;
  return {
    hidden: from,
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };
};

/** Smooth scroll-in reveal wrapper. */
export default function Reveal({
  children,
  dir = "up",
  delay = 0,
  className = "",
  amount = 0.3,
}: {
  children: React.ReactNode;
  dir?: Dir;
  delay?: number;
  className?: string;
  amount?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={make(dir)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
