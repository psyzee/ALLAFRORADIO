import React from "react";
import Section from "../components/Section.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { blogPosts } from "../data/posts.js";

const Blog = () => {
  return (
    <Section id="blogs">
      <SectionHeader
        eyebrow="Blog"
        title="Articles, guides & playlists"
        description="Written extensions of the sounds you hear on ALL AFRO RADIO."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.title}
            className="flex flex-col justify-between rounded-3xl bg-brand-white/80 dark:bg-brand-black/70 shadow-soft overflow-hidden"
          >
            <div className="h-24 w-full bg-[url('https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center" />
            <div className="p-5 flex flex-col justify-between flex-1">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-brand-black/60 dark:text-brand-sand/70 mb-1">
                  {post.category} · {post.readingTime}
                </p>
                <h3 className="font-display text-lg text-brand-black dark:text-brand-sand">
                  {post.title}
                </h3>
              </div>
              <p className="mt-3 text-xs text-brand-black/60 dark:text-brand-sand/70">
                In a real CMS-driven version, this will link to a full article
                page with audio embeds and playlists.
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Blog;
