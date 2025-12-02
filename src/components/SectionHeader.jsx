import React from "react";

const SectionHeader = ({ eyebrow, title, description, align = "left" }) => {
  const alignClass =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-2 mb-6 ${alignClass}`}>
      {eyebrow && (
        <div className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-black/60 dark:text-brand-sand/70">
          {eyebrow}
        </div>
      )}
      <h2 className="text-2xl md:text-3xl font-display tracking-tight text-brand-black dark:text-brand-sand">
        {title}
      </h2>
      {description && (
        <p className="text-sm md:text-base text-brand-black/70 dark:text-brand-sand/80 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
