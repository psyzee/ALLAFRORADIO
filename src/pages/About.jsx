import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

const About = () => {
  return (
    <Section id="about-us">
      <SectionHeader
        eyebrow="About us"
        title="The story behind ALL AFRO RADIO"
        description="An online radio station designed to amplify African sounds, voices, and stories for a global audience."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
            ALL AFRO RADIO was created for people who crave authentic African
            soundscapes — from bustling Lagos nights to soulful Cape Town
            mornings. We’re more than a station: we’re a cultural bridge.
          </p>
          <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
            We work closely with DJs, producers, and curators who live and
            breathe African music. No generic playlists, no low-effort loops —
            just intentional programming.
          </p>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-5 shadow-soft">
            <h3 className="font-display text-lg mb-2 text-brand-black dark:text-brand-sand">
              What makes us different
            </h3>
            <ul className="space-y-2 text-sm text-brand-black/75 dark:text-brand-sand/80 list-disc pl-4">
              <li>Pan-African focus with global reach</li>
              <li>Human-curated shows and playlists</li>
              <li>Support for emerging artists & independent labels</li>
              <li>Community-driven collaborations and events</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-brand-black text-brand-sand p-5 shadow-soft">
            <h3 className="font-display text-lg mb-2">
              Our values
            </h3>
            <p className="text-sm text-brand-sand/80">
              Culture first. Artist-centered. Community powered. Tech-enabled.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
