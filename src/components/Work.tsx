"use client";

import ProjectCard3D from "./ProjectCard3D";
import SectionHeader from "./SectionHeader";
import { PROJECTS } from "@/lib/portfolio";

export default function Work() {
  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeader
          title="QUEST LOG"
          subtitle={`SHIPPED PROJECTS — ${PROJECTS.length}/${PROJECTS.length} CLEARED`}
          accent="neon"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective">
          {PROJECTS.map((p, i) => (
            <ProjectCard3D key={i} index={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
