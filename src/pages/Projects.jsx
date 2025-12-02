import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { projects } from "../data/projects.js";

const Projects = () => {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Projects"
        title="Initiatives we’re building"
        description="Beyond daily broadcasts, these projects help us document, preserve, and celebrate African music."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <div
            key={p.title}
            className="overflow-hidden flex flex-col gap-0 rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 shadow-soft"
          >
            <div className="h-20 w-full bg-gradient-to-br from-brand-black via-brand-sand/80 to-brand-black/80 relative">
              <div className="absolute inset-0 opacity-60 mix-blend-screen bg-[radial-gradient(circle_at_10%_0,#FFE6BC,transparent_55%),radial-gradient(circle_at_90%_100%,#F7F1EA,transparent_55%)]" />
            </div>
            <div className="p-5 flex flex-col gap-3">
              <p className="text-[10px] uppercase tracking-[0.25em] text-brand-black/60 dark:text-brand-sand/70">
                {p.category}
              </p>
              <h3 className="font-display text-lg text-brand-black dark:text-brand-sand">
                {p.title}
              </h3>
              <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
                {p.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
