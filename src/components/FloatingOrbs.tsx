"use client";

/** Ambient drifting glow orbs — pure CSS 2D animation, very cheap. */
const orbs = [
  { c: "#39ff9e", s: 340, top: "12%", left: "8%", d: "0s", dur: "11s" },
  { c: "#36e2ff", s: 280, top: "55%", left: "78%", d: "1.5s", dur: "13s" },
  { c: "#b15cff", s: 320, top: "78%", left: "20%", d: "3s", dur: "15s" },
  { c: "#ff3ea5", s: 240, top: "30%", left: "60%", d: "2s", dur: "12s" },
];

export default function FloatingOrbs() {
  return (
    <div className="fixed inset-0 -z-[5] overflow-hidden pointer-events-none" aria-hidden="true">
      {orbs.map((o, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-drift"
          style={{
            width: o.s,
            height: o.s,
            top: o.top,
            left: o.left,
            background: `radial-gradient(circle, ${o.c}22, transparent 70%)`,
            filter: "blur(30px)",
            animationDelay: o.d,
            animationDuration: o.dur,
          }}
        />
      ))}
    </div>
  );
}
