import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

const galleryItems = Array.from({ length: 9 }).map((_, idx) => ({
  id: idx + 1,
  label: `Moment 0${idx + 1}`,
}));

const Gallery = () => {
  return (
    <Section id="gallery">
      <SectionHeader
        eyebrow="Gallery"
        title="Visual snapshots of the sound"
        description="A mix of studio life, community events, and behind-the-scenes angles."
      />
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {galleryItems.map((item) => (
          <div
            key={item.id}
            className="relative h-40 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-black via-brand-black to-brand-black/90 shadow-soft"
          >
            <div className="absolute inset-0 opacity-70 mix-blend-screen bg-[radial-gradient(circle_at_10%_0,#FFE6BC,transparent_60%),radial-gradient(circle_at_90%_100%,#F7F1EA,transparent_55%)]" />
            <div className="relative z-10 flex h-full flex-col justify-between p-4 text-brand-sand">
              <div className="text-xs uppercase tracking-[0.2em] text-brand-sand/70">
                {item.label}
              </div>
              <div>
                <p className="font-display text-lg">Studio & live vibes</p>
                <p className="mt-1 text-xs text-brand-sand/80">
                  Replace with real photos as they’re captured.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Gallery;
