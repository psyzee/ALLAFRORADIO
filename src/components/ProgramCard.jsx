import React from "react";

const ProgramCard = ({ program, variant = "default" }) => {
  if (!program) return null;

  const badgeMap = {
    previous: "Previous",
    current: "Now Live",
    next: "Up Next",
  };

  const colorBand =
    program.status === "current"
      ? "from-brand-black via-brand-black to-brand-sand/80"
      : program.status === "next"
      ? "from-brand-sand via-brand-sand/80 to-brand-black/80"
      : "from-brand-linen via-brand-sand/70 to-brand-black/70";

  return (
    <div
      className={`overflow-hidden rounded-3xl border border-brand-black/5 bg-brand-white/80 dark:bg-brand-black/70 dark:border-brand-white/10 shadow-soft backdrop-blur-sm ${
        variant === "highlight" ? "md:p-0" : ""
      }`}
    >
      {/* Image / color band */}
      <div
        className={`h-20 w-full bg-gradient-to-br ${colorBand} relative`}
      >
        <div className="absolute inset-0 opacity-60 mix-blend-screen bg-[radial-gradient(circle_at_10%_0,#FFE6BC,transparent_55%),radial-gradient(circle_at_90%_100%,#F7F1EA,transparent_55%)]" />
        <div className="relative z-10 flex h-full items-end justify-between px-4 pb-3">
          <div className="flex items-center gap-2 text-xs text-brand-sand">
            <span className="text-lg">🎧</span>
            <div className="flex flex-col">
              <span className="uppercase tracking-[0.25em] text-[10px]">
                {program.day}
              </span>
              <span className="font-display text-sm">
                {program.start} – {program.end}
              </span>
            </div>
          </div>
          {program.status && (
            <span className="rounded-full bg-brand-black/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-sand">
              {badgeMap[program.status] || program.status}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`${variant === "highlight" ? "p-5 md:p-6" : "p-4"}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-display tracking-tight text-brand-black dark:text-brand-sand">
              {program.title}
            </h3>
            <p className="mt-3 text-sm text-brand-black/70 dark:text-brand-sand/80">
              {program.description}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 text-right">
            <span className="rounded-full bg-brand-black px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-sand dark:bg-brand-white dark:text-brand-black">
              {program.host}
            </span>
            <span className="text-[11px] text-brand-black/60 dark:text-brand-sand/70">
              Host
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;
