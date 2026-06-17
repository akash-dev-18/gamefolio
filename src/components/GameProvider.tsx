"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { CharacterId } from "@/lib/characters";
import { setSoundEnabled, unlockAudio } from "@/lib/sound";

export interface Zone {
  id: string;
  label: string;
  hint: string;
}

/** Navigable sections, in page order. */
export const ZONES: Zone[] = [
  { id: "top", label: "TITLE", hint: "the start screen" },
  { id: "about", label: "CHARACTER", hint: "player profile + stats" },
  { id: "work", label: "QUESTS", hint: "shipped projects" },
  { id: "showcase", label: "SKILLS", hint: "tech arsenal" },
  { id: "skills", label: "CERTS", hint: "achievements" },
  { id: "contact", label: "SAVE", hint: "send a message" },
];

/** Shared input axis driven by both keyboard and the on-screen pad. */
export interface InputState {
  dir: { x: number; y: number };
  fire: () => void;
}

/** A live projectile in viewport coordinates (for enemy collision). */
export interface LiveShot {
  id: number;
  x: number;
  y: number;
  dir: 1 | -1;
}

interface GameState {
  ready: boolean;
  characterId: CharacterId | null;
  color: string;
  selectOpen: boolean;
  companionOn: boolean;
  soundOn: boolean;
  score: number;
  addScore: (n: number) => void;
  setCharacter: (id: CharacterId, color: string) => void;
  openSelect: () => void;
  closeSelect: () => void;
  toggleCompanion: () => void;
  toggleSound: () => void;
  /** mobile/pad → companion movement axis (mutable ref) */
  padDirRef: React.MutableRefObject<{ x: number; y: number }>;
  /** request the companion to fire; set by Companion, called by pad */
  fireRef: React.MutableRefObject<(() => void) | null>;
  fire: () => void;
  /** live projectiles in viewport coords, written by Companion each frame */
  shotsRef: React.MutableRefObject<LiveShot[]>;
}

const GameContext = createContext<GameState | null>(null);

const LS_CHAR = "pf.character";
const LS_COLOR = "pf.color";
const LS_SOUND = "pf.sound";

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [characterId, setCharacterId] = useState<CharacterId | null>(null);
  const [color, setColor] = useState("#39ff9e");
  const [selectOpen, setSelectOpen] = useState(false);
  const [companionOn, setCompanionOn] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [score, setScore] = useState(0);

  const padDirRef = useRef({ x: 0, y: 0 });
  const fireRef = useRef<(() => void) | null>(null);
  const shotsRef = useRef<LiveShot[]>([]);

  const addScore = useCallback((n: number) => setScore((s) => s + n), []);

  // Hydrate from localStorage after mount (deferred to avoid sync setState in effect).
  useEffect(() => {
    let raf = 0;
    raf = requestAnimationFrame(() => {
      try {
        const c = localStorage.getItem(LS_CHAR) as CharacterId | null;
        const col = localStorage.getItem(LS_COLOR);
        const snd = localStorage.getItem(LS_SOUND);
        if (c) setCharacterId(c);
        if (col) setColor(col);
        if (snd === "off") {
          setSoundOn(false);
          setSoundEnabled(false);
        }
        if (!c) setSelectOpen(true); // first visit → show select
      } catch {
        setSelectOpen(true);
      }
      setReady(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Unlock audio on the first user gesture (required by browsers).
  useEffect(() => {
    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  const setCharacter = useCallback((id: CharacterId, col: string) => {
    setCharacterId(id);
    setColor(col);
    try {
      localStorage.setItem(LS_CHAR, id);
      localStorage.setItem(LS_COLOR, col);
    } catch {
      /* ignore */
    }
    setSelectOpen(false);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn((v) => {
      const next = !v;
      setSoundEnabled(next);
      try {
        localStorage.setItem(LS_SOUND, next ? "on" : "off");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value: GameState = {
    ready,
    characterId,
    color,
    selectOpen,
    companionOn,
    soundOn,
    score,
    addScore,
    setCharacter,
    openSelect: () => setSelectOpen(true),
    closeSelect: () => setSelectOpen(false),
    toggleCompanion: () => setCompanionOn((v) => !v),
    toggleSound,
    padDirRef,
    fireRef,
    fire: () => fireRef.current?.(),
    shotsRef,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}

/** Smooth-scroll to a zone via Lenis if available, else native. */
export function scrollToZone(id: string) {
  const target =
    id === "top"
      ? 0
      : (document.getElementById(id)?.getBoundingClientRect().top ?? 0) +
        window.scrollY -
        70;
  const lenis = (
    window as unknown as { lenis?: { scrollTo: (t: number | HTMLElement) => void } }
  ).lenis;
  if (lenis) lenis.scrollTo(target);
  else window.scrollTo({ top: target, behavior: "smooth" });
}
