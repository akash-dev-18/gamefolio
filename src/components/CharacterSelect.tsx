"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Sprite from "./Sprite";
import {
  CHARACTERS,
  CHARACTER_COLORS,
  buildPalette,
  type CharacterId,
} from "@/lib/characters";
import { useGame } from "./GameProvider";

const STAT_KEYS: { k: "atk" | "def" | "spd" | "mag"; label: string }[] = [
  { k: "atk", label: "ATK" },
  { k: "def", label: "DEF" },
  { k: "spd", label: "SPD" },
  { k: "mag", label: "MAG" },
];

export default function CharacterSelect() {
  const { selectOpen, characterId, color, setCharacter, closeSelect } = useGame();
  const [idx, setIdx] = useState(0);
  const [col, setCol] = useState(CHARACTER_COLORS[0]);

  // Sync local editing state when the panel opens.
  useEffect(() => {
    if (!selectOpen) return;
    const raf = requestAnimationFrame(() => {
      const start = characterId
        ? Math.max(0, CHARACTERS.findIndex((c) => c.id === characterId))
        : 0;
      setIdx(start);
      setCol(color || CHARACTERS[start].defaultColor);
    });
    return () => cancelAnimationFrame(raf);
  }, [selectOpen, characterId, color]);

  const current = CHARACTERS[idx];

  const move = (d: number) => {
    setIdx((p) => {
      const n = (p + d + CHARACTERS.length) % CHARACTERS.length;
      setCol(CHARACTERS[n].defaultColor);
      return n;
    });
  };

  const confirm = () => setCharacter(current.id as CharacterId, col);

  // Keyboard controls.
  useEffect(() => {
    if (!selectOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") move(-1);
      else if (e.key === "ArrowRight" || e.key === "d") move(1);
      else if (e.key === "Enter") confirm();
      else if (e.key === "Escape" && characterId) closeSelect();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectOpen, idx, col, characterId]);

  return (
    <AnimatePresence>
      {selectOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-night-900/92 backdrop-blur-sm"
        >
          {/* subtle scanlines on the modal */}
          <div className="absolute inset-0 crt-lines opacity-30 pointer-events-none" />

          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: "linear" }}
            className="relative pixel-box pixel-box-neon w-full max-w-3xl p-6 sm:p-8"
          >
            <div className="text-center mb-6">
              <h2 className="font-pixel text-sm sm:text-lg text-arcade">
                SELECT YOUR CHARACTER
              </h2>
              <p className="font-pixel text-[8px] text-warm-300 mt-3">
                ◀ / ▶ or A / D to switch · ENTER to confirm
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              {/* Preview */}
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => move(-1)}
                    className="font-pixel text-neon text-lg hover:scale-125 transition-transform"
                    aria-label="Previous character"
                  >
                    ◀
                  </button>
                  <div className="w-32 h-36 flex items-center justify-center pixel-box bg-night-900/70 p-2">
                    <motion.div
                      key={current.id + col}
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2, ease: "linear" }}
                      className="animate-bob"
                    >
                      <Sprite
                        map={current.map}
                        palette={buildPalette(current, col)}
                        pixel={7}
                      />
                    </motion.div>
                  </div>
                  <button
                    onClick={() => move(1)}
                    className="font-pixel text-neon text-lg hover:scale-125 transition-transform"
                    aria-label="Next character"
                  >
                    ▶
                  </button>
                </div>

                {/* dots */}
                <div className="flex gap-1.5 mt-4">
                  {CHARACTERS.map((c, i) => (
                    <span
                      key={c.id}
                      className={`w-2 h-2 ${i === idx ? "bg-neon" : "bg-night-500"}`}
                    />
                  ))}
                </div>
              </div>

              {/* Info + customise */}
              <div>
                <div className="font-pixel text-xs text-glow-neon">{current.name}</div>
                <div className="text-base text-cyan mt-1">{current.klass}</div>
                <p className="text-base text-warm-200 mt-3 leading-relaxed min-h-[3.5rem]">
                  {current.blurb}
                </p>

                {/* attack badge */}
                <div className="mt-2 inline-flex items-center gap-2 px-2 py-1 rounded-md border border-night-500 bg-night-900/60">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: current.attack.color, boxShadow: `0 0 8px ${current.attack.color}` }}
                  />
                  <span className="text-xs font-bold text-warm-100">
                    ⚔ {current.attack.label}
                  </span>
                </div>

                {/* stats */}
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                  {STAT_KEYS.map((s) => (
                    <div key={s.k} className="flex items-center gap-2">
                      <span className="font-pixel text-[8px] text-warm-300 w-7">
                        {s.label}
                      </span>
                      <span className="flex gap-[2px]">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <span
                            key={i}
                            className="w-1.5 h-3"
                            style={{
                              background:
                                i < current.stats[s.k] ? col : "#20254a",
                            }}
                          />
                        ))}
                      </span>
                    </div>
                  ))}
                </div>

                {/* colour picker */}
                <div className="mt-5">
                  <div className="font-pixel text-[8px] text-warm-300 mb-2">
                    PAINT (CUSTOM COLOR)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CHARACTER_COLORS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCol(c)}
                        aria-label={`Color ${c}`}
                        className={`w-7 h-7 border-2 ${
                          col === c ? "border-white scale-110" : "border-night-900"
                        } transition-transform`}
                        style={{ background: c, boxShadow: `0 0 8px ${c}88` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button onClick={confirm} className="pixel-btn text-[10px] animate-press-pulse">
                ▶ START AS {current.name}
              </button>
              {characterId && (
                <button onClick={closeSelect} className="pixel-btn pixel-btn-ghost text-[9px]">
                  CANCEL
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
