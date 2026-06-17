"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useGame, ZONES, scrollToZone } from "./GameProvider";
import Sprite from "./Sprite";
import { getCharacter, buildPalette } from "@/lib/characters";

function Clock() {
  const [time, setTime] = useState("--:--");
  const [date, setDate] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(
        `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
      );
      setDate(
        d.toLocaleDateString(undefined, { weekday: "short", day: "2-digit", month: "short" })
      );
    };
    tick();
    const id = setInterval(tick, 1000 * 15);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-end leading-tight">
      <span className="tabular-nums text-neon text-sm font-bold">{time}</span>
      <span className="text-[10px] text-warm-300">{date}</span>
    </div>
  );
}

const dockBtn =
  "flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border transition-all duration-200";

export default function Taskbar() {
  const {
    characterId,
    color,
    openSelect,
    companionOn,
    toggleCompanion,
    soundOn,
    toggleSound,
  } = useGame();
  const [menuOpen, setMenuOpen] = useState(false);

  const char = characterId ? getCharacter(characterId) : null;

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-14 left-2 z-[64] pixel-box pixel-box-neon w-60 p-2 origin-bottom-left"
          >
            <div className="font-pixel text-[11px] text-warm-300 px-2 py-1.5 border-b border-night-600 mb-1">
              ▣ NAVIGATE
            </div>
            {ZONES.map((z, i) => (
              <motion.button
                key={z.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 * i }}
                onClick={() => {
                  scrollToZone(z.id);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center justify-between text-left px-2 py-2 rounded-md text-base text-warm-100 hover:bg-neon hover:text-[#04140c] transition-colors"
              >
                <span>▸ {z.label}</span>
                <span className="text-[10px] opacity-60">{z.hint}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 right-0 z-[63] h-11 bg-night-900/85 border-t border-night-600 flex items-center justify-between px-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`${dockBtn} ${
              menuOpen ? "border-neon text-glow-neon bg-neon/10" : "border-night-500 text-warm-100"
            } hover:border-neon`}
          >
            ▣ <span className="hidden sm:inline">START</span>
          </button>

          <button
            onClick={openSelect}
            title="Change character"
            className={`${dockBtn} border-night-500 text-warm-100 hover:border-magenta hover:text-glow-magenta hover:bg-magenta/10`}
          >
            ☻ <span className="hidden sm:inline">CHAR</span>
          </button>

          <button
            onClick={toggleSound}
            title="Toggle sound"
            className={`${dockBtn} ${
              soundOn ? "border-cyan text-glow-cyan bg-cyan/10" : "border-night-500 text-warm-400"
            }`}
          >
            {soundOn ? "🔊" : "🔇"} <span className="hidden sm:inline">SFX</span>
          </button>

          <button
            onClick={toggleCompanion}
            title="Toggle companion"
            className={`${dockBtn} ${
              companionOn ? "border-neon text-glow-neon bg-neon/10" : "border-night-500 text-warm-400"
            }`}
          >
            ♟ <span className="hidden sm:inline">{companionOn ? "ON" : "OFF"}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          {char && (
            <button
              onClick={openSelect}
              className="hidden sm:flex items-center gap-2 px-2 py-1 rounded-lg border border-night-600 hover:border-neon transition-colors"
            >
              <span className="w-6 h-6 flex items-center justify-center overflow-visible">
                <Sprite map={char.map} palette={buildPalette(char, color)} pixel={2} />
              </span>
              <span className="text-xs font-bold text-warm-100">{char.name}</span>
            </button>
          )}
          <Clock />
        </div>
      </div>
    </>
  );
}
