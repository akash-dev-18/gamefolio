"use client";

import { useEffect, useRef, useState } from "react";
import Sprite from "./Sprite";
import { useGame, ZONES } from "./GameProvider";
import { ENEMIES, ZONE_ENEMIES, type EnemyKind } from "@/lib/enemies";
import { playExplosion } from "@/lib/sound";

interface Enemy {
  id: number;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseY: number;
  hp: number;
  flip: boolean;
  born: number;
  hitFlash: number;
}

interface Burst {
  id: number;
  x: number;
  y: number;
  color: string;
  born: number;
}

const PIXEL = 4;

export default function Enemies() {
  const { companionOn, characterId, shotsRef, addScore, selectOpen } = useGame();
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const idRef = useRef(0);
  const burstId = useRef(0);
  const activeZone = useRef<string>("");
  const lastSpawn = useRef(0);

  const enabled = companionOn && !!characterId && !selectOpen;

  // Track which zone is centered → controls which enemies spawn.
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      let best = "";
      for (const z of ZONES) {
        if (z.id === "top") continue;
        const el = document.getElementById(z.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= mid) best = z.id;
      }
      activeZone.current = best;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);

  // Main game loop: spawn, move, collide, expire.
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;

    const loop = () => {
      const now = performance.now();
      const W = window.innerWidth;
      const H = window.innerHeight;

      // Spawn
      setEnemies((prev) => {
        let list = prev;
        const pool = ZONE_ENEMIES[activeZone.current];
        if (pool && pool.length && list.length < 6 && now - lastSpawn.current > 1100) {
          lastSpawn.current = now;
          const n = idRef.current;
          const kind = pool[n % pool.length];
          const def = ENEMIES[kind];
          const fromLeft = n % 2 === 0;
          // spread vertical lanes across the viewport
          const lane = n % 5;
          const baseY = 110 + lane * ((H - 320) / 5) + ((n * 37) % 40);
          const e: Enemy = {
            id: idRef.current++,
            kind,
            x: fromLeft ? -120 : W + 120,
            y: baseY,
            vx: (fromLeft ? 1 : -1) * def.speed * (0.85 + ((n % 4) * 0.18)),
            vy: 0,
            baseY,
            hp: def.hp,
            flip: !fromLeft,
            born: now,
            hitFlash: 0,
          };
          list = [...list, e];
        }

        // Move + bob + collide
        const shots = shotsRef.current;
        const survivors: Enemy[] = [];
        for (const e of list) {
          const def = ENEMIES[e.kind];
          const w = (e.kind === "bat" ? 10 : 16) * PIXEL;
          const hgt = def.map.length * PIXEL;
          let nx = e.x + e.vx;
          const ny = e.baseY + Math.sin((now - e.born) / 400) * 18;
          let hp = e.hp;
          let flash = Math.max(0, e.hitFlash - 1);

          // collide with projectiles
          for (const s of shots) {
            if (s.x + 14 > nx && s.x < nx + w && s.y + 10 > ny && s.y < ny + hgt) {
              hp -= 1;
              flash = 6;
              // nudge
              nx += s.dir * 6;
            }
          }

          if (hp <= 0) {
            // dead → burst + sound + score
            setBursts((b) => [
              ...b.slice(-8),
              { id: burstId.current++, x: nx + w / 2, y: ny + hgt / 2, color: def.palette.A, born: now },
            ]);
            playExplosion();
            addScore(def.points);
            continue;
          }

          // off-screen despawn
          if (nx < -200 || nx > W + 200 || now - e.born > 16000) continue;

          survivors.push({ ...e, x: nx, y: ny, hp, hitFlash: flash });
        }
        return survivors;
      });

      // expire bursts
      setBursts((b) => b.filter((x) => now - x.born < 500));

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      setEnemies([]);
      setBursts([]);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 z-[50] pointer-events-none overflow-hidden" aria-hidden="true">
      {enemies.map((e) => {
        const def = ENEMIES[e.kind];
        return (
          <div
            key={e.id}
            className="absolute will-change-transform"
            style={{
              transform: `translate(${Math.round(e.x)}px, ${Math.round(e.y)}px)`,
              filter: e.hitFlash > 0 ? "brightness(2.2) saturate(0.3)" : "none",
            }}
          >
            <div className="animate-bob-fast">
              <Sprite map={def.map} palette={def.palette} pixel={PIXEL} flip={e.flip} />
            </div>
            {/* hp pips */}
            <div className="flex gap-0.5 mt-0.5 justify-center">
              {Array.from({ length: def.hp }).map((_, i) => (
                <span
                  key={i}
                  className="w-1.5 h-1"
                  style={{ background: i < e.hp ? "#ff4d4d" : "#2d2a5e" }}
                />
              ))}
            </div>
          </div>
        );
      })}

      {/* explosion bursts */}
      {bursts.map((b) => (
        <Burst key={b.id} burst={b} />
      ))}
    </div>
  );
}

function Burst({ burst }: { burst: Burst }) {
  return (
    <div
      className="absolute"
      style={{ left: burst.x, top: burst.y, transform: "translate(-50%, -50%)" }}
    >
      {Array.from({ length: 8 }).map((_, i) => {
        const ang = (i / 8) * Math.PI * 2;
        return (
          <span
            key={i}
            className="absolute w-2 h-2 rounded-full animate-burst"
            style={{
              background: burst.color,
              boxShadow: `0 0 8px ${burst.color}`,
              ["--bx" as string]: `${Math.cos(ang) * 38}px`,
              ["--by" as string]: `${Math.sin(ang) * 38}px`,
            }}
          />
        );
      })}
      <span
        className="absolute w-6 h-6 rounded-full -translate-x-1/2 -translate-y-1/2 animate-burst-core"
        style={{ background: "#fff", boxShadow: `0 0 18px ${burst.color}` }}
      />
    </div>
  );
}
