"use client";

import { useState } from "react";
import PixelPanel from "./PixelPanel";
import Sprite, { HERO_SPRITE, HERO_PALETTE } from "./Sprite";
import SectionHeader from "./SectionHeader";
import { PROFILE } from "@/lib/portfolio";

const links = [
  { href: `mailto:${PROFILE.email}`, label: "E-MAIL", value: PROFILE.email },
  { href: PROFILE.github, label: "GITHUB", value: PROFILE.githubLabel, ext: true },
  { href: PROFILE.linkedin, label: "LINKEDIN", value: PROFILE.linkedinLabel, ext: true },
  { href: PROFILE.resume, label: "RESUME", value: "AkashResume.pdf", ext: true },
];

// ── Client-side rate limit ──
const RL_KEY = "pf.sendLog";
const COOLDOWN_MS = 30_000; // min gap between sends
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_IN_WINDOW = 3; // max sends per hour

function readSendLog(): number[] {
  try {
    const raw = localStorage.getItem(RL_KEY);
    const arr = raw ? (JSON.parse(raw) as number[]) : [];
    const cutoff = Date.now() - WINDOW_MS;
    return arr.filter((t) => t > cutoff);
  } catch {
    return [];
  }
}

/** Returns 0 if allowed, else seconds the user must wait. */
function rateLimitWait(): number {
  const log = readSendLog();
  const now = Date.now();
  if (log.length >= MAX_IN_WINDOW) {
    const oldest = Math.min(...log);
    return Math.ceil((oldest + WINDOW_MS - now) / 1000);
  }
  if (log.length) {
    const last = Math.max(...log);
    const since = now - last;
    if (since < COOLDOWN_MS) return Math.ceil((COOLDOWN_MS - since) / 1000);
  }
  return 0;
}

function recordSend() {
  try {
    const log = readSendLog();
    log.push(Date.now());
    localStorage.setItem(RL_KEY, JSON.stringify(log));
  } catch {
    /* ignore */
  }
}

function formatWait(secs: number): string {
  if (secs >= 60) {
    const m = Math.ceil(secs / 60);
    return `${m} MIN`;
  }
  return `${secs}s`;
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "limited">("idle");
  const [waitMsg, setWaitMsg] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Rate-limit guard (client-side, localStorage-backed).
    const wait = rateLimitWait();
    if (wait > 0) {
      setWaitMsg(
        readSendLog().length >= MAX_IN_WINDOW
          ? `TOO MANY MESSAGES — TRY AGAIN IN ${formatWait(wait)}`
          : `SLOW DOWN — WAIT ${formatWait(wait)} BEFORE RESENDING`
      );
      setStatus("limited");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    // No key configured → fall back to opening the visitor's mail client.
    if (!accessKey) {
      const subject = encodeURIComponent(`Portfolio quest from ${form.name || "a traveler"}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      recordSend();
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New portfolio message from ${form.name || "a visitor"}`,
          from_name: "Portfolio Contact Form",
          // `email` + `replyto` set the reply-to so you can just hit Reply.
          email: form.email,
          replyto: form.email,
          // Explicit, guaranteed-visible body with the sender's details.
          message:
            `Name: ${form.name}\n` +
            `Email: ${form.email}\n\n` +
            `Message:\n${form.message}`,
          // Keep individual fields too (shown in the Web3Forms dashboard).
          "Visitor Name": form.name,
          "Visitor Email": form.email,
        }),
      });
      const data = await res.json();
      if (data.success) {
        recordSend();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const sent = status === "sent";
  const sending = status === "sending";

  const inputClass =
    "w-full px-3 py-2.5 bg-night-900 border-2 border-night-500 text-cyan text-lg focus:outline-none focus:border-neon focus:shadow-[0_0_10px_#39ff9e55] transition-all placeholder:text-warm-500";

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeader title="SAVE GAME" subtitle="SEND A SIGNAL TO THE PLAYER" accent="gold" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* left: party invite */}
          <PixelPanel accent="gold" title="PARTY INVITE">
            <div className="flex items-start gap-4">
              <div className="animate-bob-fast shrink-0">
                <Sprite map={HERO_SPRITE} palette={HERO_PALETTE} pixel={6} />
              </div>
              <p className="text-lg text-warm-100 leading-relaxed">
                Got a quest in mind? Let&apos;s team up and build something
                <span className="text-glow-gold"> legendary</span>. Every great
                collaboration starts with a single message.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between border-2 border-night-500 hover:border-gold bg-night-900/60 px-3 py-2 transition-colors"
                >
                  <span className="font-pixel text-[9px] text-warm-300 group-hover:text-gold">
                    {l.label}
                  </span>
                  <span className="text-cyan text-base">{l.value}</span>
                </a>
              ))}
            </div>
          </PixelPanel>

          {/* right: terminal form */}
          <PixelPanel accent="neon" title="MESSAGE.TERMINAL">
            {sent ? (
              <div className="py-10 text-center">
                <div className="font-pixel text-sm text-glow-neon animate-press-pulse">
                  ✓ GAME SAVED
                </div>
                <p className="mt-4 text-lg text-warm-200">
                  Signal transmitted. I&apos;ll respond at the next checkpoint.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 pixel-btn pixel-btn-ghost text-[9px]"
                >
                  ◀ BACK
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block font-pixel text-[8px] text-warm-300 mb-1.5">
                    PLAYER NAME
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    placeholder="enter name..."
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-pixel text-[8px] text-warm-300 mb-1.5">
                    RETURN ADDRESS
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-pixel text-[8px] text-warm-300 mb-1.5">
                    MESSAGE
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                    placeholder="describe your quest..."
                  />
                </div>
                {status === "error" && (
                  <p className="font-pixel text-[8px] text-danger">
                    ✗ TRANSMISSION FAILED — TRY AGAIN OR EMAIL DIRECTLY
                  </p>
                )}
                {status === "limited" && (
                  <p className="font-pixel text-[8px] text-gold">⏳ {waitMsg}</p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full pixel-btn justify-center text-[10px] disabled:opacity-60"
                >
                  {sending ? "▸ SENDING..." : "▶ SAVE & SEND"}
                </button>
              </form>
            )}
          </PixelPanel>
        </div>
      </div>
    </section>
  );
}
