"use client";

import { motion, useReducedMotion } from "motion/react";
import Sprite, { HERO_SPRITE, HERO_PALETTE } from "./Sprite";
import TypeWriter from "./TypeWriter";
import { useGame } from "./GameProvider";
import { getCharacter, buildPalette } from "@/lib/characters";
import { PROFILE } from "@/lib/portfolio";

export default function Hero() {
  const reduced = useReducedMotion();
  const { characterId, color, openSelect } = useGame();

  const char = characterId ? getCharacter(characterId) : null;
  const spriteMap = char ? char.map : HERO_SPRITE;
  const spritePalette = char ? buildPalette(char, color) : HERO_PALETTE;

  return (
    <section id="top" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-5">
      {/* Title */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "linear" }}
        className="text-center"
      >
        <p className="font-pixel text-[10px] sm:text-xs text-cyan mb-5 tracking-widest">
          ★ INSERT COIN ★
        </p>
        <h1 className="font-pixel leading-[1.3] text-3xl sm:text-5xl md:text-6xl">
          <span className="block text-arcade drop-shadow-[3px_3px_0_#000]">AKASH KUMAR</span>
          <span className="block mt-3 text-base sm:text-2xl text-glow-neon drop-shadow-[3px_3px_0_#000]">
            THE BACKEND ENGINEER QUEST
          </span>
        </h1>
      </motion.div>

      {/* Hero sprite on a pixel platform */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: "linear" }}
        className="mt-10 flex flex-col items-center"
      >
        <div className="animate-bob">
          <Sprite map={spriteMap} palette={spritePalette} pixel={7} />
        </div>
        {/* platform */}
        <div className="mt-2 w-40 h-3 bg-neon-dim shadow-[0_0_14px_#39ff9e]" />
        <div className="w-44 h-4 bg-night-700 border-x-4 border-night-900" />
        {char && (
          <button
            onClick={openSelect}
            className="mt-4 font-pixel text-[8px] text-warm-300 hover:text-glow-neon transition-colors"
          >
            ▸ PLAYING AS {char.name} · CHANGE
          </button>
        )}
      </motion.div>

      {/* Subtitle typewriter */}
      <div className="mt-10 max-w-xl text-center min-h-[3.5rem]">
        <TypeWriter
          text="> Backend Engineer building production apps in Spring Boot & FastAPI. System design, async architecture & secure APIs."
          className="text-xl sm:text-2xl text-warm-100"
          speed={18}
          startDelay={700}
        />
      </div>

      {/* PRESS START + menu */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-4"
      >
        <a href="#work" className="pixel-btn text-[10px] sm:text-xs animate-press-pulse">
          ▶ PRESS START
        </a>
        <a
          href={PROFILE.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn pixel-btn-gold text-[10px] sm:text-xs"
        >
          ⭳ RESUME
        </a>
        <a href="#contact" className="pixel-btn pixel-btn-ghost text-[10px] sm:text-xs">
          ✉ CONTACT
        </a>
      </motion.div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="font-pixel text-[8px] text-warm-300 animate-blink">▼ SCROLL ▼</p>
        <p className="font-pixel text-[7px] text-warm-400 mt-2">
          MOVE: WASD / ARROWS · FIRE: CLICK / F · WALK TO EDGE TO SCROLL · TERMINAL: ~
        </p>
      </motion.div>
    </section>
  );
}
