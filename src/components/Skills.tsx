"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionHeader from "./SectionHeader";
import { CERTS, type Cert } from "@/lib/portfolio";

const ring: Record<Cert["color"], string> = {
  neon: "pixel-box-neon",
  cyan: "pixel-box-cyan",
  gold: "pixel-box-gold",
  magenta: "pixel-box-magenta",
};
const glowText: Record<Cert["color"], string> = {
  neon: "text-glow-neon",
  cyan: "text-glow-cyan",
  gold: "text-glow-gold",
  magenta: "text-glow-magenta",
};

function CertCard({ cert, index }: { cert: Cert; index: number }) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <motion.a
      href={cert.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.03 }}
      className={`group pixel-box ${ring[cert.color]} p-4 flex flex-col`}
    >
      {/* badge / image */}
      <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-night-900 border border-night-600 flex items-center justify-center">
        {imgOk ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cert.image}
            alt={`${cert.name} certificate`}
            className="w-full h-full object-cover"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-3">
            <span className={`font-pixel text-2xl ${glowText[cert.color]}`}>✦</span>
            <span className="mt-2 font-pixel text-[9px] text-warm-200">{cert.issuer}</span>
            <span className="text-[10px] text-warm-400 mt-1">certified</span>
          </div>
        )}
        <span className="absolute top-2 right-2 font-pixel text-[7px] px-1.5 py-0.5 rounded bg-night-900/80 text-warm-200">
          #{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className={`mt-3 font-pixel text-[11px] leading-snug ${glowText[cert.color]}`}>
        {cert.name}
      </h3>
      <div className="text-sm text-warm-300 mt-1">{cert.issuer}</div>
      <p className="text-sm text-warm-200 mt-2 leading-relaxed flex-1">{cert.blurb}</p>

      <div className="mt-3 pt-2 border-t border-night-600 text-xs font-bold text-warm-300 group-hover:text-neon transition-colors">
        ▶ VIEW CREDENTIAL ↗
      </div>
    </motion.a>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeader title="ACHIEVEMENTS" subtitle="CERTIFICATIONS UNLOCKED — CLICK TO VERIFY" accent="neon" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTS.map((c, i) => (
            <CertCard key={c.name} cert={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
