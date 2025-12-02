import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

const Contact = () => {
  return (
    <Section id="contacts">
      <SectionHeader
        eyebrow="Contact"
        title="Get in touch with ALL AFRO RADIO"
        description="For music submissions, partnerships, advertising, press, and general enquiries."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <form className="rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-6 shadow-soft space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-black/70 dark:text-brand-sand/70">
                Name
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-2xl border border-brand-black/10 bg-brand-linen/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/60 dark:bg-brand-white/5 dark:border-brand-white/10"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-black/70 dark:text-brand-sand/70">
                Email
              </label>
              <input
                type="email"
                className="mt-1 w-full rounded-2xl border border-brand-black/10 bg-brand-linen/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/60 dark:bg-brand-white/5 dark:border-brand-white/10"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-black/70 dark:text-brand-sand/70">
              Subject
            </label>
            <input
              type="text"
              className="mt-1 w-full rounded-2xl border border-brand-black/10 bg-brand-linen/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/60 dark:bg-brand-white/5 dark:border-brand-white/10"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-black/70 dark:text-brand-sand/70">
              Message
            </label>
            <textarea
              rows={4}
              className="mt-1 w-full rounded-2xl border border-brand-black/10 bg-brand-linen/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/60 dark:bg-brand-white/5 dark:border-brand-white/10"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-brand-black px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-sand dark:bg-brand-white dark:text-brand-black"
          >
            Send message
          </button>
        </form>
        <div className="space-y-5">
          <div className="rounded-3xl bg-brand-black text-brand-sand p-5 shadow-soft">
            <h3 className="font-display text-lg mb-2">
              Station contacts
            </h3>
            <p className="text-sm text-brand-sand/80">
              Email: hello@allafroradio.com
              <br />
              Music submissions: music@allafroradio.com
              <br />
              Partnerships: partnerships@allafroradio.com
            </p>
          </div>
          <div className="rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-5 shadow-soft">
            <h3 className="font-display text-lg mb-2 text-brand-black dark:text-brand-sand">
              Where we broadcast from
            </h3>
            <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
              ALL AFRO RADIO is a cloud-first station with contributors across
              several African cities and the diaspora.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
