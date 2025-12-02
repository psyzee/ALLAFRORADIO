import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { fullTeam } from "../data/team.js";

const Team = () => {
  return (
    <Section id="team">
      <SectionHeader
        eyebrow="Team"
        title="The crew behind ALL AFRO RADIO"
        description="Producers, hosts, engineers, and curators working together to keep the station live."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {fullTeam.map((member) => (
          <div
            key={member.name}
            className="overflow-hidden rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 shadow-soft flex flex-col gap-0"
          >
            <div className="h-20 w-full bg-[url('https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center" />
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-brand-black to-brand-sand/80 flex items-center justify-center text-brand-sand text-sm font-semibold">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="font-display text-lg text-brand-black dark:text-brand-sand">
                    {member.name}
                  </h3>
                  <p className="text-xs text-brand-black/60 dark:text-brand-sand/70 uppercase tracking-[0.2em]">
                    {member.role}
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-brand-linen px-3 py-2 text-xs dark:bg-brand-white/5">
                <p className="font-semibold uppercase tracking-[0.2em] text-brand-black/70 dark:text-brand-sand/80">
                  {member.show}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Team;
