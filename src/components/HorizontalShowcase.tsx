"use client";

import { motion, useReducedMotion } from "motion/react";
import SectionHeader from "./SectionHeader";
import { SKILL_CARTS } from "@/lib/portfolio";

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const reduced = useReducedMotion();
  return (
    <div>
      <div className="mb-1">
        <span className="text-base text-warm-100">{name}</span>
      </div>
      <div className="h-2.5 rounded-full bg-night-700 overflow-hidden border border-night-900">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 8px ${color}aa` }}
          initial={reduced ? { width: `${level}%` } : { width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function HorizontalShowcase() {
  return (
    <section id="showcase" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeader title="SKILLS" subtitle="TECH ARSENAL — TOOLS OF THE TRADE" accent="gold" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CARTS.map((cart, i) => (
            <motion.div
              key={cart.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="pixel-box p-5 flex flex-col"
              style={{ borderColor: cart.color, boxShadow: `0 0 22px -8px ${cart.color}aa` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="font-pixel text-2xl"
                  style={{ color: cart.color, textShadow: `0 0 10px ${cart.color}` }}
                >
                  {cart.icon}
                </span>
                <div>
                  <h3 className="font-pixel text-sm" style={{ color: cart.color }}>
                    {cart.title}
                  </h3>
                  <div className="text-sm text-warm-300">{cart.subtitle}</div>
                </div>
              </div>

              <div className="space-y-3 flex-1">
                {cart.skills.map((s, j) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} color={cart.color} delay={i * 0.05 + j * 0.08} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
