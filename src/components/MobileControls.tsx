"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "./GameProvider";

/**
 * On-screen controller for touch devices: a directional pad (hold to move)
 * plus FIRE and JUMP buttons. Writes into the shared padDir ref and calls
 * the companion's fire(). Hidden on devices with a fine pointer (desktop).
 */
export default function MobileControls() {
  const { fire, companionOn, characterId, selectOpen } = useGame();
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const set = () => setTouch(mq.matches);
    set();
    mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, []);

  if (!touch || !companionOn || !characterId || selectOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-14 z-[60] flex items-end justify-between px-4 pointer-events-none select-none">
      <DPad />

      <div className="flex flex-col gap-3 pointer-events-auto">
        <ActionButton label="JUMP" accent="cyan" onPress={jumpPress} />
        <ActionButton label="FIRE" accent="magenta" onPress={fire} repeat />
      </div>
    </div>
  );
}

function jumpPress() {
  window.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
}

function DPad() {
  const { padDirRef } = useGame();
  const set = (x: number, y: number) => () => {
    padDirRef.current = { x, y };
  };
  const clear = () => {
    padDirRef.current = { x: 0, y: 0 };
  };

  const btn =
    "w-12 h-12 flex items-center justify-center pixel-box pixel-box-neon text-neon text-lg active:scale-90 active:bg-neon active:text-[#04140c] transition-transform";

  // pointerup anywhere clears movement (covers finger sliding off a button)
  useEffect(() => {
    window.addEventListener("pointerup", clear);
    window.addEventListener("pointercancel", clear);
    return () => {
      window.removeEventListener("pointerup", clear);
      window.removeEventListener("pointercancel", clear);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hold = (x: number, y: number) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      set(x, y)();
    },
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.buttons) set(x, y)();
    },
  });

  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-1.5 pointer-events-auto touch-none">
      <span />
      <button aria-label="Up" className={btn} {...hold(0, -1)}>▲</button>
      <span />
      <button aria-label="Left" className={btn} {...hold(-1, 0)}>◀</button>
      <span className="w-12 h-12 flex items-center justify-center text-warm-500">●</span>
      <button aria-label="Right" className={btn} {...hold(1, 0)}>▶</button>
      <span />
      <button aria-label="Down" className={btn} {...hold(0, 1)}>▼</button>
      <span />
    </div>
  );
}

function ActionButton({
  label,
  accent,
  onPress,
  repeat = false,
}: {
  label: string;
  accent: "cyan" | "magenta";
  onPress: () => void;
  repeat?: boolean;
}) {
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const box = accent === "cyan" ? "pixel-box-cyan text-cyan" : "pixel-box-magenta text-magenta";

  const start = (e: React.PointerEvent) => {
    e.preventDefault();
    onPress();
    if (repeat) {
      timer.current = setInterval(onPress, 200);
    }
  };
  const stop = () => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
  };

  useEffect(() => stop, []);

  return (
    <button
      aria-label={label}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      className={`w-16 h-16 rounded-full pixel-box ${box} font-pixel text-[11px] active:scale-90 transition-transform touch-none`}
    >
      {label}
    </button>
  );
}
