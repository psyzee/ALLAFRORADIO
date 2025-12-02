import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { events } from "../data/events.js";

const Events = () => {
  return (
    <Section id="events">
      <SectionHeader
        eyebrow="Events"
        title="Upcoming events & activations"
        description="Stay close to the culture through our live and virtual events."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {events.map((e) => (
          <div
            key={e.title}
            className="overflow-hidden flex flex-col justify-between rounded-3xl bg-brand-black text-brand-sand shadow-soft"
          >
            <div className="h-20 w-full bg-[url('https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center" />
            <div className="p-5">
              <p className="text-[10px] uppercase tracking-[0.25em] text-brand-sand/70">
                {e.date} · {e.location}
              </p>
              <h3 className="mt-2 font-display text-lg">{e.title}</h3>
              <p className="mt-2 text-sm text-brand-sand/80">
                {e.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Events;
