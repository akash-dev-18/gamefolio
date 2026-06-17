"use client";

import { useEffect, useRef, useState } from "react";

/** A chunky pixel crosshair that replaces the system cursor. */
export default function MouseSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let tx = -100;
    let ty = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    const loop = () => {
      el.style.transform = `translate(${tx - 12}px, ${ty - 12}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 z-[120] pointer-events-none hidden md:block"
      aria-hidden="true"
      style={{ willChange: "transform" }}
    >
      <div
        className={`relative w-6 h-6 transition-transform duration-75 ${
          down ? "scale-75" : "scale-100"
        }`}
      >
        {/* crosshair arms */}
        <span className="absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-2 bg-neon" />
        <span className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[3px] h-2 bg-neon" />
        <span className="absolute top-1/2 left-0 -translate-y-1/2 h-[3px] w-2 bg-neon" />
        <span className="absolute top-1/2 right-0 -translate-y-1/2 h-[3px] w-2 bg-neon" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[4px] h-[4px] bg-neon shadow-[0_0_6px_#39ff9e]" />
      </div>
    </div>
  );
}
