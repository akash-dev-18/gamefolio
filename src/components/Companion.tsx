"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Sprite from "./Sprite";
import { getCharacter, buildPalette, type AttackKind } from "@/lib/characters";
import { useGame, ZONES, scrollToZone } from "./GameProvider";
import { playShoot } from "@/lib/sound";

const MOVE_KEYS: Record<string, [number, number]> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  w: [0, -1],
  s: [0, 1],
  a: [-1, 0],
  d: [1, 0],
};

const FIRE_KEYS = new Set(["f", "F", "Enter"]);

interface Shot {
  id: number;
  x: number;
  y: number;
  dir: 1 | -1;
  kind: AttackKind;
  color: string;
  born: number;
}

function isTyping() {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || (el as HTMLElement).isContentEditable;
}

export default function Companion() {
  const { characterId, color, companionOn, selectOpen, padDirRef, fireRef, shotsRef } =
    useGame();
  const wrapRef = useRef<HTMLDivElement>(null);

  const [facing, setFacing] = useState<1 | -1>(1);
  const [walking, setWalking] = useState(false);
  const [jumping, setJumping] = useState(false);
  const [recoil, setRecoil] = useState(false);
  const [zoneLabel, setZoneLabel] = useState(ZONES[0].label);
  const [hint, setHint] = useState(ZONES[0].hint);
  const [moved, setMoved] = useState(false);
  const [shots, setShots] = useState<Shot[]>([]);

  // Position / physics held in refs for the rAF loop.
  const pos = useRef({ x: 120, y: 0 });
  const keys = useRef<Set<string>>(new Set());
  const drag = useRef<{ on: boolean; dx: number; dy: number }>({ on: false, dx: 0, dy: 0 });
  const jumpUntil = useRef(0);
  const facingRef = useRef<1 | -1>(1);
  const shotId = useRef(0);
  const lastFire = useRef(0);

  // Latest character (for fire handler stability)
  const charRef = useRef(characterId);
  useEffect(() => {
    charRef.current = characterId;
  }, [characterId]);

  // init position bottom-left-ish once
  useEffect(() => {
    pos.current = { x: 100, y: window.innerHeight - 240 };
  }, []);

  // Fire a projectile from the character's muzzle.
  const fire = useCallback(() => {
    const now = performance.now();
    if (now - lastFire.current < 180) return; // fire-rate cap
    lastFire.current = now;
    const cid = charRef.current;
    if (!cid) return;
    const c = getCharacter(cid);
    const w = wrapRef.current?.offsetWidth ?? 60;
    const dir = facingRef.current;
    const muzzleX = pos.current.x + (dir === 1 ? w - 8 : 8);
    const muzzleY = pos.current.y + 46;
    const id = shotId.current++;
    setShots((prev) => [
      ...prev.slice(-14),
      { id, x: muzzleX, y: muzzleY, dir, kind: c.attack.kind, color: c.attack.color, born: now },
    ]);
    playShoot(c.attack.kind);
    setRecoil(true);
    setTimeout(() => setRecoil(false), 140);
  }, []);

  // Expose fire to the pad/context.
  useEffect(() => {
    fireRef.current = fire;
    return () => {
      if (fireRef.current === fire) fireRef.current = null;
    };
  }, [fireRef, fire]);

  // Keyboard input
  useEffect(() => {
    if (!companionOn) return;
    const onDown = (e: KeyboardEvent) => {
      if (selectOpen || isTyping()) return;
      if (e.key in MOVE_KEYS) {
        keys.current.add(e.key);
        setMoved(true);
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key))
          e.preventDefault();
      }
      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        jumpUntil.current = performance.now() + 420;
        setJumping(true);
      }
      if (FIRE_KEYS.has(e.key)) {
        e.preventDefault();
        fire();
      }
    };
    const onUp = (e: KeyboardEvent) => keys.current.delete(e.key);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [companionOn, selectOpen, fire]);

  // Movement + animation loop
  useEffect(() => {
    if (!companionOn) return;
    let raf = 0;
    const SPEED = 5.5;
    const loop = () => {
      let dx = 0;
      let dy = 0;
      keys.current.forEach((k) => {
        const v = MOVE_KEYS[k];
        if (v) {
          dx += v[0];
          dy += v[1];
        }
      });
      // merge on-screen pad axis
      dx += padDirRef.current.x;
      dy += padDirRef.current.y;

      if (!drag.current.on) {
        if (dx !== 0 || dy !== 0) {
          const len = Math.hypot(dx, dy) || 1;
          pos.current.x += (dx / len) * SPEED;
          pos.current.y += (dy / len) * SPEED;
          if (dx !== 0) {
            const f = dx > 0 ? 1 : -1;
            facingRef.current = f;
            setFacing(f);
          }
          setWalking(true);
          if (!moved) setMoved(true);
        } else {
          setWalking(false);
        }
      }

      const w = wrapRef.current?.offsetWidth ?? 80;
      const h = wrapRef.current?.offsetHeight ?? 100;
      pos.current.x = Math.max(0, Math.min(window.innerWidth - w, pos.current.x));
      pos.current.y = Math.max(64, Math.min(window.innerHeight - h, pos.current.y));

      // Edge-driven page scroll: push character against bottom/top to scroll.
      if (!drag.current.on && dy !== 0) {
        const bottomEdge = window.innerHeight - h - 56; // taskbar margin
        const topEdge = 80;
        const lenis = (
          window as unknown as { lenis?: { scrollTo: (t: number, o?: object) => void } }
        ).lenis;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        if (dy > 0 && pos.current.y >= bottomEdge && window.scrollY < maxScroll) {
          const target = Math.min(maxScroll, window.scrollY + 14);
          if (lenis) lenis.scrollTo(target, { immediate: true });
          else window.scrollTo(0, target);
        } else if (dy < 0 && pos.current.y <= topEdge && window.scrollY > 0) {
          const target = Math.max(0, window.scrollY - 14);
          if (lenis) lenis.scrollTo(target, { immediate: true });
          else window.scrollTo(0, target);
        }
      }

      if (jumpUntil.current && performance.now() > jumpUntil.current) {
        jumpUntil.current = 0;
        setJumping(false);
      }

      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate(${Math.round(pos.current.x)}px, ${Math.round(
          pos.current.y
        )}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [companionOn, moved, padDirRef]);

  // Projectile motion loop (separate, lightweight)
  useEffect(() => {
    if (!companionOn) return;
    let raf = 0;
    const step = () => {
      const now = performance.now();
      setShots((prev) => {
        const next = prev
          .map((s) => ({ ...s, x: s.x + s.dir * 13 }))
          .filter(
            (s) => now - s.born < 1400 && s.x > -40 && s.x < window.innerWidth + 40
          );
        // publish live positions for enemy collision
        shotsRef.current = next.map((s) => ({ id: s.id, x: s.x, y: s.y, dir: s.dir }));
        return next;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [companionOn, shotsRef]);

  // Drag support
  useEffect(() => {
    if (!companionOn) return;
    const onMove = (e: PointerEvent) => {
      if (!drag.current.on) return;
      pos.current.x = e.clientX - drag.current.dx;
      pos.current.y = e.clientY - drag.current.dy;
      setWalking(true);
      setMoved(true);
    };
    const onUp = () => {
      drag.current.on = false;
      setWalking(false);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [companionOn]);

  // Track which zone is in view → guide speech
  useEffect(() => {
    if (!companionOn) return;
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      let best = ZONES[0];
      for (const z of ZONES) {
        if (z.id === "top") continue;
        const el = document.getElementById(z.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= mid) best = z;
      }
      setZoneLabel(best.label);
      setHint(best.hint);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [companionOn]);

  if (!companionOn || !characterId) return null;

  const char = getCharacter(characterId);
  const palette = buildPalette(char, color);

  const curIdx = ZONES.findIndex((z) => z.label === zoneLabel);
  const next = ZONES[Math.min(ZONES.length - 1, curIdx + 1)];
  const atEnd = curIdx >= ZONES.length - 1;

  const startDrag = (e: React.PointerEvent) => {
    drag.current = {
      on: true,
      dx: e.clientX - pos.current.x,
      dy: e.clientY - pos.current.y,
    };
    setMoved(true);
  };

  return (
    <>
      {/* Projectiles (rendered in viewport space) */}
      <div className="fixed inset-0 z-[51] pointer-events-none overflow-hidden" aria-hidden="true">
        {shots.map((s) => (
          <Projectile key={s.id} shot={s} />
        ))}
      </div>

      <div
        ref={wrapRef}
        className="fixed top-0 left-0 z-[52] select-none"
        style={{ willChange: "transform" }}
      >
        <div className="relative flex flex-col items-center">
          {/* speech bubble */}
          <div className="mb-2 max-w-[210px] pixel-box bg-night-800/95 px-3 py-2 text-center">
            <div className="text-xs font-bold text-neon leading-relaxed">
              {!moved ? (
                <>MOVE: WASD / ARROWS<br />FIRE: CLICK / F</>
              ) : atEnd ? (
                <>YOU MADE IT!<br />SEND A MESSAGE ▼</>
              ) : (
                <>YOU&apos;RE AT {zoneLabel}.<br />THIS WAY ▼</>
              )}
            </div>
            {moved && !atEnd && (
              <button
                onClick={() => scrollToZone(next.id)}
                className="mt-2 text-xs font-bold text-gold hover:text-glow-gold"
              >
                ▶ GO TO {next.label}
              </button>
            )}
            <div className="text-[11px] text-warm-300 mt-1">{hint}</div>
          </div>

          {/* character — click to shoot, drag to move */}
          <div
            onPointerDown={startDrag}
            onClick={() => fire()}
            className={`cursor-grab active:cursor-grabbing ${
              jumping ? "" : walking ? "animate-walk" : "animate-bob"
            }`}
            style={{
              transform: jumping
                ? "translateY(-18px)"
                : recoil
                ? `translateX(${facing * -4}px)`
                : undefined,
              transition: "transform 0.12s ease-out",
            }}
          >
            <div className="relative">
              <Sprite map={char.map} palette={palette} pixel={5} flip={facing === -1} />
              {/* muzzle flash */}
              {recoil && (
                <span
                  className="absolute top-[46px] w-3 h-3 rounded-full"
                  style={{
                    left: facing === 1 ? "100%" : "-12px",
                    background: char.attack.color,
                    boxShadow: `0 0 12px ${char.attack.color}`,
                  }}
                />
              )}
            </div>
          </div>
          {/* shadow */}
          <div className="w-10 h-1.5 bg-black/40 rounded-full blur-[1px] mt-1" />
        </div>
      </div>
    </>
  );
}

/* ── Per-character projectile visuals ── */
function Projectile({ shot }: { shot: Shot }) {
  const { x, y, dir, kind, color } = shot;
  const common: React.CSSProperties = {
    position: "absolute",
    left: x,
    top: y,
    color,
  };

  if (kind === "laser") {
    return (
      <span
        style={{
          ...common,
          width: 34,
          height: 4,
          background: `linear-gradient(${dir === 1 ? "90deg" : "270deg"}, transparent, ${color})`,
          boxShadow: `0 0 10px ${color}`,
          borderRadius: 2,
        }}
      />
    );
  }
  if (kind === "fire") {
    return (
      <span
        className="animate-glow-pulse"
        style={{
          ...common,
          width: 16,
          height: 12,
          background: `radial-gradient(circle at ${dir === 1 ? "30%" : "70%"} 50%, #fff3, ${color} 45%, #ff3ea5 90%)`,
          borderRadius: "50%",
          filter: "blur(0.4px)",
          boxShadow: `0 0 14px ${color}`,
        }}
      />
    );
  }
  if (kind === "orb") {
    return (
      <span
        style={{
          ...common,
          width: 14,
          height: 14,
          background: `radial-gradient(circle, #fff, ${color} 60%, transparent)`,
          borderRadius: "50%",
          boxShadow: `0 0 14px ${color}`,
        }}
      />
    );
  }
  if (kind === "shuriken") {
    return (
      <span
        className="animate-spin"
        style={{
          ...common,
          width: 12,
          height: 12,
          background: color,
          clipPath:
            "polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%)",
          boxShadow: `0 0 8px ${color}`,
        }}
      />
    );
  }
  if (kind === "bubble") {
    return (
      <span
        style={{
          ...common,
          width: 13,
          height: 13,
          background: `radial-gradient(circle at 35% 35%, #fff8, ${color}88 60%, ${color}44)`,
          border: `1.5px solid ${color}`,
          borderRadius: "50%",
          boxShadow: `0 0 10px ${color}88`,
        }}
      />
    );
  }
  // bullet (default)
  return (
    <span
      style={{
        ...common,
        width: 12,
        height: 5,
        background: color,
        borderRadius: 3,
        boxShadow: `0 0 10px ${color}, ${dir === 1 ? "-10px" : "10px"} 0 6px -2px ${color}66`,
      }}
    />
  );
}
