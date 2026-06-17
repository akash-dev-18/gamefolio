/* ── Tiny WebAudio synth: retro SFX with zero asset files. ──
 * Lazily creates an AudioContext on first user gesture. All sounds are
 * generated from oscillators + noise so nothing needs to be downloaded.
 */
import type { AttackKind } from "./characters";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.18;
    master.connect(ctx.destination);
  }
  return ctx;
}

export function setSoundEnabled(v: boolean) {
  enabled = v;
}
export function isSoundEnabled() {
  return enabled;
}

/** Must be called from a user gesture to unlock audio on mobile/Safari. */
export function unlockAudio() {
  const c = ac();
  if (c && c.state === "suspended") c.resume();
}

function tone(
  freq: number,
  dur: number,
  type: OscillatorType,
  opts: { sweepTo?: number; vol?: number; delay?: number } = {}
) {
  const c = ac();
  if (!c || !master || !enabled) return;
  const t0 = c.currentTime + (opts.delay ?? 0);
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (opts.sweepTo) osc.frequency.exponentialRampToValueAtTime(Math.max(1, opts.sweepTo), t0 + dur);
  const vol = opts.vol ?? 0.6;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise(dur: number, vol = 0.5, hp = 800) {
  const c = ac();
  if (!c || !master || !enabled) return;
  const t0 = c.currentTime;
  const frames = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, frames, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
  const src = c.createBufferSource();
  src.buffer = buf;
  const filter = c.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = hp;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(master);
  src.start(t0);
  src.stop(t0 + dur);
}

/** Per-weapon firing sound. */
export function playShoot(kind: AttackKind) {
  switch (kind) {
    case "laser":
      tone(1200, 0.16, "sawtooth", { sweepTo: 320, vol: 0.5 });
      break;
    case "fire":
      noise(0.22, 0.45, 500);
      tone(180, 0.2, "sawtooth", { sweepTo: 80, vol: 0.4 });
      break;
    case "orb":
      tone(520, 0.18, "sine", { sweepTo: 900, vol: 0.5 });
      tone(780, 0.18, "sine", { sweepTo: 1300, vol: 0.25, delay: 0.02 });
      break;
    case "shuriken":
      tone(2000, 0.07, "square", { sweepTo: 1400, vol: 0.35 });
      break;
    case "bubble":
      tone(400, 0.14, "sine", { sweepTo: 1100, vol: 0.5 });
      break;
    default: // bullet
      tone(900, 0.1, "square", { sweepTo: 300, vol: 0.45 });
  }
}

/** Enemy hit / explosion. */
export function playExplosion() {
  noise(0.35, 0.7, 200);
  tone(120, 0.3, "sawtooth", { sweepTo: 40, vol: 0.5 });
}

/** Enemy spawn growl/roar. */
export function playRoar() {
  tone(90, 0.5, "sawtooth", { sweepTo: 50, vol: 0.5 });
  tone(140, 0.45, "square", { sweepTo: 70, vol: 0.25, delay: 0.03 });
}

/** Small UI blip. */
export function playBlip() {
  tone(660, 0.06, "square", { vol: 0.3 });
}

/** Coin / reward. */
export function playCoin() {
  tone(988, 0.07, "square", { vol: 0.4 });
  tone(1319, 0.12, "square", { vol: 0.4, delay: 0.07 });
}
