import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import ProgramCard from "../components/ProgramCard.jsx";
import { getProgramContext } from "../utils/programUtils.js";
import { weeklySchedule, DAYS } from "../data/programs.js";
import { featuredTeam } from "../data/team.js";
import { blogPosts } from "../data/posts.js";

const Home = () => {
  const context = getProgramContext();
  const previous = { ...context.previous, status: "previous" };
  const current = { ...context.current, status: "current" };
  const next = { ...context.next, status: "next" };


  const slides = [
    {
      id: 0,
      image:
        "https://images.pexels.com/photos/4668361/pexels-photo-4668361.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tag: "Live now",
      title: "The heartbeat of African music",
      subtitle: "Streaming Afro sounds from across the continent, 24/7.",
    },
    {
      id: 1,
      image:
        "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tag: "Curated shows",
      title: "From sunrise shows to late-night sessions",
      subtitle: "Curated programming for every mood, city, and timezone.",
    },
    {
      id: 2,
      image:
        "https://images.pexels.com/photos/167491/pexels-photo-167491.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tag: "Global listeners",
      title: "Africa to the world",
      subtitle: "Connecting diaspora and home through shared soundscapes.",
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const firstDay = DAYS[0];
  const samplePrograms = weeklySchedule[firstDay].slice(0, 3);

  return (
    <>
      
      {/* Full-screen slideshow hero */}
      <section
        id="hero"
        className="relative w-screen left-[calc(50%-50vw)] min-h-[100vh] overflow-hidden bg-brand-black text-brand-sand"
      >
        {/* Background slides */}
        <div className="absolute inset-0 -z-20">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out bg-cover bg-center bg-no-repeat ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 mx-auto max-w-7xl px-[5px] py-24 md:py-32 flex flex-col md:flex-row md:items-center gap-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-sand/20 border border-brand-sand/40 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-sand px-4 py-1.5 mb-5">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span>{slides[activeSlide].tag}</span>
              <span className="hidden sm:inline">· ALL AFRO RADIO</span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-[3.3rem] leading-tight tracking-tight">
              {slides[activeSlide].title}
            </h1>
            <p className="mt-4 max-w-xl text-sm md:text-base text-brand-sand/80">
              {slides[activeSlide].subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                id="listen-live"
                href="#now-playing"
                className="rounded-full bg-brand-sand px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-black shadow-soft hover:translate-y-[1px] transition"
              >
                <span className="inline-flex items-center gap-2">
                  <span>🔴</span>
                  <span>Listen Live</span>
                </span>
              </a>
              <a
                href="#home-programs"
                className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand/80 underline-offset-4 hover:underline"
              >
                View today&apos;s programs
              </a>
            </div>
            <div className="mt-8 grid gap-3 text-[11px] text-brand-sand/70 md:flex md:flex-wrap md:gap-6">
              <span>Afrobeats · Amapiano · Highlife · Soukous · Afro-soul</span>
              <span>Broadcast HQ: Online · Available worldwide</span>
            </div>
          </div>

          {/* Now-playing summary card reused visually in hero */}
          <div className="w-full max-w-sm rounded-3xl bg-brand-white/10 border border-brand-sand/30 p-4 shadow-soft backdrop-blur-md flex flex-col gap-4">
            <h2 className="text-sm font-display tracking-[0.25em] uppercase text-brand-sand/80 mb-2">
              On the air today
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-2xl bg-brand-black/40 px-3 py-2">
                <span className="font-semibold uppercase tracking-[0.2em]">
                  Previous
                </span>
                <span className="text-brand-sand/80">
                  {previous.title} · {previous.start}–{previous.end}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-brand-sand px-3 py-3 text-brand-black">
                <span className="font-semibold uppercase tracking-[0.2em]">
                  Now Playing
                </span>
                <span>
                  {current.title} · {current.start}–{current.end}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-brand-black/40 px-3 py-2">
                <span className="font-semibold uppercase tracking-[0.2em]">
                  Up Next
                </span>
                <span className="text-brand-sand/80">
                  {next.title} · {next.start}–{next.end}
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs text-brand-sand/80">
              You’re tuned in to{" "}
              <span className="font-semibold">{current.host}</span> with{" "}
              <span className="font-semibold">{current.title}</span>. Stay for
              the switch to <span className="font-semibold">{next.title}</span>.
            </p>
          </div>
        </div>

        {/* Slide indicator dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setActiveSlide(index)}
              className={`h-2 w-6 rounded-full transition-all ${
                index === activeSlide
                  ? "bg-brand-sand"
                  : "bg-brand-sand/40 hover:bg-brand-sand/60"
              }`}
            />
          ))}
        </div>
      </section>


      <Section id="now-playing">
        <SectionHeader
          eyebrow="Live schedule"
          title="Previous, current & next show"
          description="Catch up on what just played, enjoy what’s live, and see what’s coming up on ALL AFRO RADIO."
        />
        <div className="grid gap-5 md:grid-cols-3">
          <ProgramCard program={previous} />
          <ProgramCard program={current} variant="highlight" />
          <ProgramCard program={next} />
        </div>
      </Section>

      <Section id="home-programs">
        <SectionHeader
          eyebrow="Programs"
          title="Curated shows across the week"
          description="From sunrise to late night, every slot is carefully designed around moods, cities, and sounds from across Africa."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {samplePrograms.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>
        <div className="mt-6">
          <Link
            to="/programs"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
          >
            View full weekly schedule
          </Link>
        </div>
      </Section>

      <Section id="home-about">
        <SectionHeader
          eyebrow="About us"
          title="A station built for African music lovers"
          description="ALL AFRO RADIO is an online-first station dedicated to amplifying African artists, DJs, and cultural tastemakers for a global audience."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-6 shadow-soft">
            <h3 className="font-display text-xl mb-2 text-brand-black dark:text-brand-sand">
              Our mission
            </h3>
            <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
              We exist to make African soundscapes accessible, discoverable, and
              unforgettable. We champion both rising talents and legendary
              voices, connecting them with listeners worldwide.
            </p>
          </div>
          <div className="rounded-3xl bg-brand-black text-brand-sand p-6 shadow-soft">
            <h3 className="font-display text-xl mb-2">
              Our sound
            </h3>
            <p className="text-sm text-brand-sand/80">
              Every playlist and show is programmed by people who live and love
              the culture — not algorithms alone. From deep archival digs to
              fresh drops, we keep it authentically Afro.
            </p>
          </div>
        </div>
        <div className="mt-6">
          <Link
            to="/about-us"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
          >
            Learn more about ALL AFRO RADIO
          </Link>
        </div>
      </Section>

      <Section id="home-projects">
        <SectionHeader
          eyebrow="Projects"
          title="Beyond radio: projects & collaborations"
          description="From live sessions to community initiatives, our projects extend the ALL AFRO experience off-air."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "ALL AFRO SESSIONS",
              text: "Intimate live recordings with emerging African artists."
            },
            {
              title: "COMMUNITY LISTENING NIGHTS",
              text: "Pop-up listening events across African cities."
            },
            {
              title: "PODCAST SERIES",
              text: "Conversations with producers, DJs, and culture shapers."
            }
          ].map((proj) => (
            <div
              key={proj.title}
              className="rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-5 shadow-soft"
            >
              <h3 className="font-display text-lg mb-1 text-brand-black dark:text-brand-sand">
                {proj.title}
              </h3>
              <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
                {proj.text}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            to="/projects"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
          >
            View all projects
          </Link>
        </div>
      </Section>

      <Section id="home-events">
        <SectionHeader
          eyebrow="Events"
          title="Upcoming events & takeovers"
          description="Live mixes, city takeovers, and virtual parties connecting listeners everywhere."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-3xl bg-gradient-to-br from-brand-black via-brand-black to-brand-black/80 text-brand-sand p-5 shadow-soft"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-brand-sand/70 mb-1">
                Coming soon
              </p>
              <h3 className="font-display text-lg">
                City Wave 0{i} · Live DJ set
              </h3>
              <p className="mt-2 text-sm text-brand-sand/80">
                A curated night of Afro-house, amapiano, and soulful edits with
                guest DJs.
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            to="/events"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
          >
            Explore our events calendar
          </Link>
        </div>
      </Section>

      <Section id="home-team">
        <SectionHeader
          eyebrow="Team"
          title="The voices behind the mic"
          description="Meet a few of the hosts shaping the sound of ALL AFRO RADIO."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {featuredTeam.map((member) => (
            <div
              key={member.name}
              className="rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-5 shadow-soft flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-brand-black to-brand-sand/70 flex items-center justify-center text-brand-sand text-sm font-semibold">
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
                <div className="font-semibold uppercase tracking-[0.2em] text-brand-black/70 dark:text-brand-sand/80">
                  {member.program}
                </div>
                <div className="text-brand-black/60 dark:text-brand-sand/70 mt-1">
                  {member.time}
                </div>
              </div>
              <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            to="/team"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
          >
            Meet the full team
          </Link>
        </div>
      </Section>

      <Section id="home-gallery">
        <SectionHeader
          eyebrow="Gallery"
          title="Scenes from the ALL AFRO universe"
          description="Studio shots, live events, and moments from our community — a visual story of the sound."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="relative h-40 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-black via-brand-black to-brand-black/90 shadow-soft"
            >
              <div className="absolute inset-0 opacity-60 mix-blend-screen bg-[radial-gradient(circle_at_20%_0,#FFE6BC,transparent_60%),radial-gradient(circle_at_80%_100%,#F7F1EA,transparent_55%)]" />
              <div className="relative z-10 flex h-full flex-col justify-between p-4 text-brand-sand">
                <div className="text-xs uppercase tracking-[0.2em] text-brand-sand/70">
                  Studio {item}
                </div>
                <div>
                  <h3 className="font-display text-lg">
                    In-session moments
                  </h3>
                  <p className="mt-1 text-xs text-brand-sand/80">
                    Capturing our DJs, guests, and live performances.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            to="/gallery"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
          >
            View full gallery
          </Link>
        </div>
      </Section>


      <Section id="home-knowledge">
        <div className="grid gap-6 md:grid-cols-[1.3fr_0.9fr] items-start">
          {/* Left: contact + FAQ */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 p-5 shadow-soft">
              <h3 className="font-display text-xl mb-2 text-brand-black dark:text-brand-sand">
                Need to reach the station?
              </h3>
              <p className="text-sm text-brand-black/75 dark:text-brand-sand/80">
                Whether you’re an artist, label, brand, or listener — we’d love
                to hear from you.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <Link
                  to="/contacts"
                  className="rounded-full bg-brand-black px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-sand dark:bg-brand-white dark:text-brand-black"
                >
                  Contact us
                </Link>
                <Link
                  to="/faqs"
                  className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
                >
                  FAQs
                </Link>
              </div>
            </div>
            <div className="rounded-3xl bg-brand-black text-brand-sand p-5 shadow-soft">
              <h3 className="font-display text-xl mb-1">
                Submit your music
              </h3>
              <p className="text-sm text-brand-sand/80">
                Artists & labels can send clean, high-quality tracks for
                consideration on ALL AFRO RADIO.
              </p>
              <p className="mt-3 text-xs text-brand-sand/70">
                Email: music@allafroradio.com
              </p>
            </div>
          </div>

          {/* Right: blog sidebar */}
          <aside className="space-y-4 md:sticky md:top-24">
            <SectionHeader
              eyebrow="Blog"
              title="Stories, playlists & features"
              description="Deep dives into genres, artist spotlights, and curated playlists for every mood."
              align="left"
            />
            <div className="space-y-4">
              {blogPosts.slice(0, 3).map((post) => (
                <div
                  key={post.title}
                  className="overflow-hidden rounded-3xl bg-brand-white/90 dark:bg-brand-black/80 shadow-soft"
                >
                  <div className="h-16 w-full bg-gradient-to-br from-brand-black via-brand-sand/80 to-brand-black/80 relative">
                    <div className="absolute inset-0 opacity-60 mix-blend-screen bg-[radial-gradient(circle_at_10%_0,#FFE6BC,transparent_55%),radial-gradient(circle_at_90%_100%,#F7F1EA,transparent_55%)]" />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brand-black/60 dark:text-brand-sand/70 mb-1">
                      {post.category}
                    </p>
                    <h3 className="font-display text-sm text-brand-black dark:text-brand-sand">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-brand-black/50 dark:text-brand-sand/70">
                      {post.readingTime}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <Link
                to="/blogs"
                className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/80 underline-offset-4 hover:underline dark:text-brand-sand/80"
              >
                Read all articles
              </Link>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
};

export default Home;
