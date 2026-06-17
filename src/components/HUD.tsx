"use client";

import { useEffect, useState } from "react";
import Sprite, { COIN_SPRITE, COIN_PALETTE } from "./Sprite";
import { useGame } from "./GameProvider";

/** Fixed retro HUD: coins counter (rises with scroll), level, blinking REC. */
export default function HUD() {
  const { score } = useGame();
  const [coins, setCoins] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      setPct(p);
      setCoins(Math.round(p * 999));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const level = Math.min(9, Math.floor(pct * 8) + 1);

  return (
    <div className="fixed top-9 right-3 z-[58] text-xs font-bold flex items-center gap-2 select-none pointer-events-none">
      <div className="flex items-center gap-2 pixel-box pixel-box-gold px-2.5 py-1.5">
        <span className="preserve-3d">
          <Sprite map={COIN_SPRITE} palette={COIN_PALETTE} pixel={2} className="animate-coin-spin" />
        </span>
        <span className="text-gold tabular-nums">{String(coins).padStart(3, "0")}</span>
      </div>
      <div className="pixel-box pixel-box-cyan px-2.5 py-1.5 text-cyan">
        LV.{level}
      </div>
      <div className="pixel-box pixel-box-neon px-2.5 py-1.5 text-neon">
        ⚔ {String(score).padStart(4, "0")}
      </div>
      <div className="hidden sm:flex items-center gap-1.5 pixel-box pixel-box-magenta px-2.5 py-1.5">
        <span className="w-2 h-2 bg-danger animate-blink rounded-full" />
        <span className="text-magenta">REC</span>
      </div>
    </div>
  );
}
