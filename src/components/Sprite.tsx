"use client";

/**
 * Renders a character from a string `map` as SMOOTH 2D vector art (SVG).
 * Each non-'.' cell becomes a slightly-overlapping rounded rect so adjacent
 * cells merge into smooth blobby shapes — crisp at any size, never pixelated.
 */

type SpriteProps = {
  map: string[];
  palette: Record<string, string>;
  pixel?: number;
  className?: string;
  flip?: boolean;
};

export default function Sprite({
  map,
  palette,
  pixel = 6,
  className = "",
  flip = false,
}: SpriteProps) {
  let cols = 0;
  map.forEach((row) => (cols = Math.max(cols, row.length)));
  const w = cols * pixel;
  const h = map.length * pixel;
  const overlap = pixel * 0.18; // grow cells slightly so they fuse smoothly
  const radius = pixel * 0.42;

  const cells: { x: number; y: number; fill: string; key: string }[] = [];
  map.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const fill = palette[ch];
      if (!fill) return;
      cells.push({ x, y, fill, key: `${x}-${y}` });
    });
  });

  return (
    <svg
      className={className}
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}
      aria-hidden="true"
      shapeRendering="geometricPrecision"
    >
      <g style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.45))" }}>
        {cells.map((c) => (
          <rect
            key={c.key}
            x={c.x * pixel - overlap}
            y={c.y * pixel - overlap}
            width={pixel + overlap * 2}
            height={pixel + overlap * 2}
            rx={radius}
            ry={radius}
            fill={c.fill}
          />
        ))}
      </g>
    </svg>
  );
}

/* ── Reusable sprite data ── */

// Little adventurer mascot (green hood, big eyes)
export const HERO_SPRITE: string[] = [
  ".....GG.....",
  "....GGGG....",
  "...GGGGGG...",
  "...GwwwwG...",
  "...wSSSSw...",
  "...SBSSBS...",
  "...SSSSSS...",
  "...SmmmS...".padEnd(11, "."),
  "..BBBBBBBB..",
  "..BBBBBBBB..",
  "..BWBBBBWB..",
  "..BW.BB.WB..",
  "...K..K.....",
  "...KK.KK....",
];

export const HERO_PALETTE: Record<string, string> = {
  G: "#39ff9e", // hood
  w: "#2bbf78", // hood shade
  S: "#ffd9b3", // skin
  B: "#36e2ff", // body/tunic
  W: "#1ba6c4", // tunic shade
  m: "#ff3ea5", // mouth/scarf
  K: "#0e0a22", // boots
};

// Coin sprite
export const COIN_SPRITE = [
  "..GGGG..",
  ".GYYYYG.",
  "GYYWWYYG",
  "GYWWWWYG",
  "GYWWWWYG",
  "GYYWWYYG",
  ".GYYYYG.",
  "..GGGG..",
];
export const COIN_PALETTE: Record<string, string> = {
  G: "#d9a400",
  Y: "#ffd23f",
  W: "#fff3c0",
};
