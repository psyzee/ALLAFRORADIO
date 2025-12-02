import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";

const navItems = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/programs", label: "Programs", icon: "📻" },
  { to: "/about-us", label: "About Us", icon: "ℹ️" },
  { to: "/projects", label: "Projects", icon: "🎛️" },
  { to: "/events", label: "Events", icon: "📅" },
  { to: "/team", label: "Team", icon: "👥" },
  { to: "/gallery", label: "Gallery", icon: "🖼️" },
  { to: "/contacts", label: "Contacts", icon: "✉️" },
  { to: "/faqs", label: "FAQs", icon: "❓" },
  { to: "/blogs", label: "Blogs", icon: "📝" },
];

const Navbar = ({ isDark, toggleTheme }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-black/5 bg-brand-linen/80 dark:bg-brand-black/80 backdrop-blur-md">
      <div className="w-[95vw] mx-auto flex items-center justify-between px-[5px] py-3 md:py-4">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative font-medium tracking-wide transition group ${
                  isActive
                    ? "text-brand-black dark:text-brand-sand"
                    : "text-brand-black/70 dark:text-brand-sand/70 hover:text-brand-black dark:hover:text-brand-sand"
                }`
              }
            >
              <span className="inline-flex items-center gap-1">
              <span className="text-[14px]">{item.icon}</span>
              <span>{item.label}</span>
            </span>
              <span className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-0 bg-brand-black dark:bg-brand-sand transition-all duration-200 group-hover:w-full" />
            </NavLink>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-brand-black/10 bg-brand-white/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-black/80 dark:bg-brand-black dark:text-brand-sand dark:border-brand-white/10"
          >
            {isDark ? (
              <span className="inline-flex items-center gap-1"><span>☀️</span><span>Light</span></span>
            ) : (
              <span className="inline-flex items-center gap-1"><span>🌙</span><span>Dark</span></span>
            )}
          </button>
          <a
            href="#listen-live"
            className="rounded-full bg-brand-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand shadow-soft hover:translate-y-[1px] hover:shadow-md transition dark:bg-brand-white dark:text-brand-black"
          >
            Listen Live
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
