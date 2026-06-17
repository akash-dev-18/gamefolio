"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/** Types out text character-by-character once scrolled into view. */
export default function TypeWriter({
  text,
  className = "",
  speed = 26,
  startDelay = 0,
  cursor = true,
}: {
  text: string;
  className?: string;
  speed?: number;
  startDelay?: number;
  cursor?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setCount(text.length);
      return;
    }
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const startId = setTimeout(function tick() {
      i += 1;
      setCount(i);
      if (i < text.length) id = setTimeout(tick, speed);
    }, startDelay);
    return () => {
      clearTimeout(startId);
      clearTimeout(id);
    };
  }, [inView, text, speed, startDelay, reduced]);

  const done = count >= text.length;

  return (
    <span ref={ref} className={className}>
      {text.slice(0, count)}
      {cursor && (
        <span
          className={`inline-block w-[0.5em] -mb-[0.1em] ${
            done ? "animate-blink" : ""
          }`}
        >
          ▌
        </span>
      )}
    </span>
  );
}
