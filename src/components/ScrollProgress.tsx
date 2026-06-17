"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[59] h-2 bg-night-900 border-b-2 border-night-700">
      <motion.div
        className="h-full origin-left bg-neon shadow-[0_0_8px_#39ff9e]"
        style={{ scaleX }}
      />
    </div>
  );
}
