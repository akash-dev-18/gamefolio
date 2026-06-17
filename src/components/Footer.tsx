"use client";

import { PROFILE } from "@/lib/portfolio";

const socials = [
  { href: PROFILE.github, label: "GITHUB" },
  { href: PROFILE.linkedin, label: "LINKEDIN" },
  { href: PROFILE.resume, label: "RESUME" },
  { href: `mailto:${PROFILE.email}`, label: "EMAIL" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 py-14 border-t-4 border-night-700 bg-night-900/70">
      <div className="mx-auto max-w-5xl px-5 lg:px-8 text-center">
        <div className="font-pixel text-sm sm:text-base text-arcade">THANKS FOR PLAYING</div>
        <p className="mt-4 font-pixel text-[8px] text-warm-300 leading-loose">
          A GAME BY AKASH KUMAR · BUILT WITH NEXT.JS
          <br />
          © {new Date().getFullYear()} · ALL RIGHTS RESERVED
        </p>

        <div className="mt-7 flex items-center justify-center gap-3 flex-wrap">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-[8px] px-3 py-2 border-2 border-night-500 text-warm-200 hover:border-neon hover:text-glow-neon transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>

        <p className="mt-8 font-pixel text-[8px] text-warm-400 animate-blink">
          ▸ INSERT COIN TO CONTINUE
        </p>
      </div>
    </footer>
  );
}
