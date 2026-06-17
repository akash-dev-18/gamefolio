"use client";

/** Fixed CRT scanline + vignette + flicker overlay drawn above everything. */
export default function CRTOverlay() {
  return (
    <div className="fixed inset-0 z-[55] pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 crt-lines opacity-25 animate-flicker" />
      <div className="absolute inset-0 crt-vignette" />
      {/* slow scan beam */}
      <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/[0.04] to-transparent animate-scan-down" />
    </div>
  );
}
