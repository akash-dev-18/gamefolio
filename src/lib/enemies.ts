/* ── Enemy sprite maps (drawn with the same Sprite renderer) ── */

export type EnemyKind = "dragon" | "dino" | "bat";

export interface EnemyDef {
  kind: EnemyKind;
  hp: number;
  points: number;
  /** base horizontal speed px/frame */
  speed: number;
  map: string[];
  palette: Record<string, string>;
}

/* A = body accent (per-spawn color), a = shade, K = outline/eye, W = white, F = fire/teeth */

const DRAGON: string[] = [
  "..........AA....",
  ".......AAAAAAA..",
  "F....AAAAAAAAAA.",
  "FF.AAAAAAAAAWKA.",
  "FFFAAAAAAAAAAAA.",
  "FF.AAAAAAAAAAAA.",
  "F..aAAAAAAAAAa..",
  "....AA.AAA.AA...",
  "...AA...A...AA..",
  "..AA........AA..",
];

const DINO: string[] = [
  "..........AAAA..",
  ".........AAAAAA.",
  "....A....AAWKAA.",
  "...AAA...AAAAAA.",
  "...AAAAAAAAAAA..",
  "...AAAAAAAAAA...",
  "....AAAAAAAA....",
  "....AA.AAA.A....",
  "....AA...AA.....",
  "...AA....AA.....",
];

const BAT: string[] = [
  "A.A....A.A",
  "AAA.AA.AAA",
  ".AAAAAAAA.",
  "AAAWKKWAAA",
  ".AAAAAAAA.",
  "...A..A...",
];

export const ENEMIES: Record<EnemyKind, EnemyDef> = {
  dragon: {
    kind: "dragon",
    hp: 3,
    points: 50,
    speed: 1.5,
    map: DRAGON,
    palette: { A: "#ff4d4d", a: "#a82020", K: "#0e0a22", W: "#fff3c0", F: "#ffd23f" },
  },
  dino: {
    kind: "dino",
    hp: 4,
    points: 70,
    speed: 1.1,
    map: DINO,
    palette: { A: "#7a8b2f", a: "#4d5a1a", K: "#0e0a22", W: "#fff3c0" },
  },
  bat: {
    kind: "bat",
    hp: 1,
    points: 25,
    speed: 2.4,
    map: BAT,
    palette: { A: "#b15cff", a: "#6a2fa8", K: "#0e0a22", W: "#fff3c0" },
  },
};

/** Which enemies haunt each section id. */
export const ZONE_ENEMIES: Record<string, EnemyKind[]> = {
  about: ["bat", "dragon"],
  work: ["dragon", "bat", "dino"],
  showcase: ["bat", "dragon"],
  skills: ["dino", "bat"],
  contact: ["dragon", "dino", "bat"],
};
