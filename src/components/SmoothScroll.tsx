"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect } from "react";

function ExposeLenis() {
  const lenis = useLenis();
  useEffect(() => {
    (window as unknown as { lenis?: unknown }).lenis = lenis;
  }, [lenis]);
  return null;
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        duration: 1.15,
        lerp: 0.09,
        smoothWheel: !reduced,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      }}
    >
      <ExposeLenis />
      {children}
    </ReactLenis>
  );
}
