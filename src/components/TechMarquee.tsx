"use client";

import { useEffect, useRef } from "react";

const techStack = [
  "REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "PYTHON",
  "POSTGRESQL", "TAILWIND", "DOCKER", "GIT", "REDIS",
  "GRAPHQL", "REST", "AWS", "FIGMA", "LINUX",
  "MONGODB", "GO", "WEBSOCKET", "CI/CD", "TESTING",
];

export default function TechMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animId: number;
    let position = 0;
    const speed = 0.6;

    const animate = () => {
      position -= speed;
      const halfWidth = container.scrollWidth / 2;
      if (Math.abs(position) >= halfWidth) position = 0;
      container.style.transform = `translateX(${Math.round(position)}px)`;
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="relative py-5 overflow-hidden border-y-4 border-night-700 bg-night-900/70">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

      <div
        ref={containerRef}
        className="flex items-center gap-4 whitespace-nowrap will-change-transform font-pixel text-[10px]"
      >
        {[...techStack, ...techStack].map((tech, i) => (
          <div key={i} className="flex items-center gap-4 text-warm-200">
            <span className="text-neon">◆</span>
            <span className="hover:text-glow-neon transition-colors">{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
