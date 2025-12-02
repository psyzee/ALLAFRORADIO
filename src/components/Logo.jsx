import React from "react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-10 w-10 rounded-2xl bg-brand-black flex items-center justify-center">
        <div className="h-6 w-6 rounded-full border border-brand-sand flex items-center justify-center">
          <div className="h-2 w-2 rounded-full bg-brand-sand" />
        </div>
        <div className="absolute -right-1 h-6 w-6 rounded-full border border-brand-sand/40" />
        <div className="absolute -right-3 h-9 w-9 rounded-full border border-brand-sand/25" />
      </div>
      <div className="leading-tight">
        <div className="text-xs tracking-[0.25em] uppercase text-brand-black/70 dark:text-brand-sand/70">
          All Afro
        </div>
        <div className="text-lg font-display tracking-tight text-brand-black dark:text-brand-sand">
          Radio
        </div>
      </div>
    </div>
  );
};

export default Logo;
