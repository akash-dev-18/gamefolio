/* ── Character roster for the pixel portfolio ──
 * Each character is a 12-14 row sprite map. The `A` cell = main accent color
 * (recolorable), `a` = a darker shade of it (auto-derived), other cells use
 * fixed palette colors. buildPalette() merges the accent in.
 */

export type CharacterId =
  | "ranger"
  | "knight"
  | "mage"
  | "robot"
  | "ninja"
  | "slime";

export type AttackKind =
  | "bullet"
  | "laser"
  | "orb"
  | "fire"
  | "shuriken"
  | "bubble";

export interface AttackDef {
  kind: AttackKind;
  color: string;
  label: string;
}

export interface CharacterDef {
  id: CharacterId;
  name: string;
  klass: string;
  blurb: string;
  defaultColor: string;
  stats: { atk: number; def: number; spd: number; mag: number };
  map: string[];
  /** fixed (non-accent) palette entries */
  base: Record<string, string>;
  attack: AttackDef;
}

/** Darken a #rrggbb hex by a factor (0-1). */
export function shade(hex: string, factor = 0.62): string {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16
  );
  const r = Math.round(((n >> 16) & 255) * factor);
  const g = Math.round(((n >> 8) & 255) * factor);
  const b = Math.round((n & 255) * factor);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** Build the final palette for a character given a chosen accent color. */
export function buildPalette(
  c: CharacterDef,
  color: string
): Record<string, string> {
  return { ...c.base, A: color, a: shade(color) };
}

const SKIN = "#ffd9b3";
const SKIN_D = "#e0b48c";
const EYE = "#0e0a22";
const DARK = "#0e0a22";

export const CHARACTERS: CharacterDef[] = [
  {
    id: "ranger",
    name: "RANGER",
    klass: "Full-Stack Scout",
    blurb: "Agile, quick on their feet. Reads any codebase like a map.",
    defaultColor: "#39ff9e",
    stats: { atk: 7, def: 6, spd: 9, mag: 6 },
    base: { S: SKIN, s: SKIN_D, E: EYE, K: DARK, m: "#ff3ea5" },
    attack: { kind: "bullet", color: "#39ff9e", label: "ARROW SHOT" },
    map: [
      ".....AA.....",
      "....AAAA....",
      "...AAAAAA...",
      "...AaaaaA...",
      "...sSSSSs...",
      "...SESSES...",
      "...SSSSSS...",
      "...SmmmS....",
      "..AAAAAAAA..",
      "..AAAAAAAA..",
      "..AaAAAAaA..",
      "..Aa.AA.aA..",
      "...K...K....",
      "...KK..KK...",
    ],
  },
  {
    id: "knight",
    name: "KNIGHT",
    klass: "Backend Defender",
    blurb: "Heavy armor, rock-solid APIs. Nothing breaks on their watch.",
    defaultColor: "#36e2ff",
    stats: { atk: 8, def: 10, spd: 4, mag: 3 },
    base: { S: SKIN, E: EYE, K: DARK, P: "#c0c8d8", p: "#7f8aa0" },
    attack: { kind: "laser", color: "#36e2ff", label: "PLASMA BEAM" },
    map: [
      "...PPPPPP...",
      "..PPPPPPPP..",
      "..PSSEESSP..",
      "..PSSSSSSP..",
      "...PPPPPP...",
      "..AAAAAAAA..",
      ".AAAaaaaAAA.",
      ".AAAAAAAAAA.",
      ".PAAAAAAAAP.",
      ".PPAAAAAAPP.",
      "..AAA..AAA..",
      "..AAA..AAA..",
      "..KKK..KKK..",
      ".KKKK..KKKK.",
    ],
  },
  {
    id: "mage",
    name: "MAGE",
    klass: "Algorithm Sorcerer",
    blurb: "Casts recursion and regex. Summons solutions from the void.",
    defaultColor: "#b15cff",
    stats: { atk: 5, def: 4, spd: 6, mag: 10 },
    base: { S: SKIN, s: SKIN_D, E: EYE, K: DARK, Y: "#ffd23f" },
    attack: { kind: "orb", color: "#b15cff", label: "ARCANE ORB" },
    map: [
      "....AYA.....",
      "....AAAA....",
      "...AAYAAA...",
      "....AAAA....",
      "...SSEESS...",
      "...SSSSSS...",
      "...sSSSSs...",
      "..AAAAAAAA..",
      ".AAAaYYaAAA.",
      ".AAAAYYAAAA.",
      ".AAAaaaaAAA.",
      "..AAAAAAAA..",
      "...A....A...",
      "..KK....KK..",
    ],
  },
  {
    id: "robot",
    name: "ROBOT",
    klass: "DevOps Android",
    blurb: "Automates everything. Pipelines green, uptime eternal.",
    defaultColor: "#ffd23f",
    stats: { atk: 7, def: 8, spd: 7, mag: 5 },
    base: { E: "#ff3ea5", K: DARK, M: "#c0c8d8", m: "#7f8aa0", G: "#39ff9e" },
    attack: { kind: "fire", color: "#ff7b3e", label: "FLAME BURST" },
    map: [
      ".....M......",
      ".....M......",
      "...AAAAAA...",
      "..AAEAAEAA..",
      "..AAAAAAAA..",
      "..AAGGGGAA..",
      "...MMMMMM...",
      "..AAAAAAAA..",
      ".MAAAAAAAAM.",
      ".MAAaaaaAAM.",
      "..AAAAAAAA..",
      "..MM....MM..",
      "..MM....MM..",
      ".MMM....MMM.",
    ],
  },
  {
    id: "ninja",
    name: "NINJA",
    klass: "Security Shinobi",
    blurb: "Moves unseen through the stack. Patches exploits in shadow.",
    defaultColor: "#ff3ea5",
    stats: { atk: 9, def: 5, spd: 10, mag: 6 },
    base: { S: SKIN, E: "#ffffff", K: DARK },
    attack: { kind: "shuriken", color: "#ff3ea5", label: "SHURIKEN" },
    map: [
      "...KKKKKK...",
      "..KKKKKKKK..",
      "..KSSEESSK..",
      "..KKKKKKKK..",
      "...AAAAAA...",
      "..AAAAAAAA..",
      ".AAAaaaaAAA.",
      ".AKAAAAAAKA.",
      ".AAAAAAAAAA.",
      "..AAAAAAAA..",
      "..AAA..AAA..",
      "..KKK..KKK..",
      "..KK....KK..",
      ".KKK....KKK.",
    ],
  },
  {
    id: "slime",
    name: "SLIME",
    klass: "Junior Familiar",
    blurb: "Small but eager. Levels up fast. Surprisingly good at CSS.",
    defaultColor: "#39ff9e",
    stats: { atk: 4, def: 5, spd: 6, mag: 7 },
    base: { E: EYE, W: "#ffffff", K: DARK },
    attack: { kind: "bubble", color: "#7dff5c", label: "ACID BUBBLE" },
    map: [
      "............",
      "............",
      "....AAAA....",
      "...AAAAAA...",
      "..AAAAAAAA..",
      ".AAAAAAAAAA.",
      ".AWEAAAAWEA.",
      ".AAAAAAAAAA.",
      ".AAAaaaaAAA.",
      ".AAAAAAAAAA.",
      "AAAAAAAAAAAA",
      "AaAaAaAaAaAa",
      "............",
      "............",
    ],
  },
];

export const CHARACTER_COLORS = [
  "#39ff9e",
  "#36e2ff",
  "#b15cff",
  "#ffd23f",
  "#ff3ea5",
  "#ff7b3e",
  "#7dff5c",
  "#ffffff",
];

export function getCharacter(id: CharacterId): CharacterDef {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
}
