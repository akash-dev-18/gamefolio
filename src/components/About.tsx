"use client";

import Sprite, { HERO_SPRITE, HERO_PALETTE } from "./Sprite";
import PixelPanel from "./PixelPanel";
import StatBar from "./StatBar";
import TypeWriter from "./TypeWriter";
import Counter from "./Counter";
import SectionHeader from "./SectionHeader";
import { PROFILE } from "@/lib/portfolio";

const coreStats: { label: string; value: number; accent: "neon" | "cyan" | "magenta" | "gold" }[] = [
  { label: "BACKEND", value: 95, accent: "neon" },
  { label: "SYSTEMS", value: 88, accent: "cyan" },
  { label: "SECURITY", value: 85, accent: "magenta" },
  { label: "DEVOPS", value: 87, accent: "gold" },
];

const meta = [
  { k: "CLASS", v: "Backend Engineer" },
  { k: "GUILD", v: "Club Excel · Pres" },
  { k: "ELEMENT", v: "Java / Rust" },
  { k: "BASE", v: "Odisha, IN" },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeader title="CHARACTER" subtitle="PLAYER PROFILE" accent="cyan" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Avatar card */}
          <PixelPanel accent="cyan" title="AVATAR" className="lg:col-span-2">
            <div className="flex flex-col items-center">
              <div className="animate-bob-fast my-2">
                <Sprite map={HERO_SPRITE} palette={HERO_PALETTE} pixel={9} />
              </div>
              <div className="mt-4 font-pixel text-xs text-glow-neon">AKASH KUMAR</div>
              <div className="text-sm text-warm-300 mt-1">{PROFILE.education}</div>
              <div className="mt-4 w-full space-y-2 text-base">
                {meta.map((m) => (
                  <div key={m.k} className="flex justify-between border-b border-night-600 pb-1">
                    <span className="font-pixel text-[8px] text-warm-300">{m.k}</span>
                    <span className="text-cyan">{m.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </PixelPanel>

          {/* Stats + bio */}
          <div className="lg:col-span-3 space-y-6">
            <PixelPanel accent="neon" title="STATS.SYS">
              <div className="space-y-4">
                {coreStats.map((s, i) => (
                  <div key={s.label}>
                    <div className="flex justify-between mb-1.5 font-pixel text-[9px]">
                      <span className="text-warm-100">{s.label}</span>
                      <span className="text-neon">
                        <Counter to={s.value} />/100
                      </span>
                    </div>
                    <StatBar value={s.value} accent={s.accent} delay={i * 120} />
                  </div>
                ))}
              </div>
            </PixelPanel>

            <PixelPanel accent="gold" title="QUEST LOG">
              <p className="text-lg leading-relaxed text-warm-100">
                <TypeWriter
                  text="> Backend Engineer with hands-on experience shipping production apps in Spring Boot & FastAPI. Designed and shipped KeepAlive — a SaaS uptime monitor — from scratch. Strong foundation in system design, async architecture, and secure API development."
                  speed={12}
                  cursor={false}
                />
              </p>
            </PixelPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
