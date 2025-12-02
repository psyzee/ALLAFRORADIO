import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { weeklySchedule, DAYS } from "../data/programs.js";
import ProgramCard from "../components/ProgramCard.jsx";

const Programs = () => {
  return (
    <Section id="programs">
      <SectionHeader
        eyebrow="Programs"
        title="Weekly program schedule"
        description="Explore the full schedule from Monday to Sunday. Each program runs for two hours, curated for specific moods and moments."
      />
      <div className="space-y-8">
        {DAYS.map((day) => (
          <div key={day} className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-black/70 dark:text-brand-sand/70">
              {day}
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {weeklySchedule[day].map((prog) => (
                <ProgramCard key={prog.id} program={prog} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Programs;
