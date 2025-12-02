import React, { useState } from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

const faqs = [
  {
    q: "How can I listen to ALL AFRO RADIO?",
    a: "You can stream directly from our website on desktop or mobile. In future iterations, you can add mobile apps and smart speaker integrations here."
  },
  {
    q: "How do I submit music?",
    a: "Email high-quality WAV or MP3 files, plus artist and track details, to music@allafroradio.com. Our curation team reviews all submissions."
  },
  {
    q: "Do you accept advertising and sponsorships?",
    a: "Yes. We work with brands that align with our values and audience. Contact partnerships@allafroradio.com for our media kit."
  }
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faqs">
      <SectionHeader
        eyebrow="FAQs"
        title="Frequently asked questions"
        description="A quick guide to how the station works."
      />
      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <button
              key={item.q}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-4 shadow-soft text-left"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-base text-brand-black dark:text-brand-sand">
                  {item.q}
                </h3>
                <span className="text-xl text-brand-black/60 dark:text-brand-sand/70">
                  {isOpen ? "−" : "+"}
                </span>
              </div>
              {isOpen && (
                <p className="mt-2 text-sm text-brand-black/75 dark:text-brand-sand/80">
                  {item.a}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </Section>
  );
};

export default FAQs;
