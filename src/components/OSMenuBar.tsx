"use client";

import { useEffect, useState } from "react";
import { useGame, scrollToZone } from "./GameProvider";

/** Top desktop menu bar (macOS-style) for a real OS feel. */
export default function OSMenuBar() {
  const { openSelect, toggleCompanion, companionOn, soundOn, toggleSound } = useGame();
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000 * 20);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[61] h-7 bg-night-900/80 backdrop-blur-md border-b border-night-700 flex items-center justify-between px-3 text-[12px] select-none">
      <div className="flex items-center gap-4">
        <button
          onClick={() => scrollToZone("top")}
          className="font-bold text-neon hover:text-glow-neon transition-colors"
        >
           AKASH.OS
        </button>
        <button onClick={openSelect} className="hidden sm:inline text-warm-200 hover:text-cyan transition-colors">
          Character
        </button>
        <button onClick={toggleCompanion} className="hidden sm:inline text-warm-200 hover:text-cyan transition-colors">
          Companion {companionOn ? "✓" : "✗"}
        </button>
        <button onClick={toggleSound} className="text-warm-200 hover:text-cyan transition-colors">
          {soundOn ? "🔊 SFX" : "🔇 SFX"}
        </button>
      </div>
      <div className="flex items-center gap-3 text-warm-200">
        <span className="hidden sm:inline">◉ online</span>
        <span className="hidden sm:inline">▣ 100%</span>
        <span className="tabular-nums text-neon">{time}</span>
      </div>
    </div>
  );
}
