import React from "react";

const shimmer =
  "relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/40 dark:before:via-white/10 before:to-transparent";

const PageSkeleton = () => {
  return (
    <div className="mx-auto max-w-7xl px-[5px] py-10 md:py-16">
      <style>
        {`@keyframes shimmer {
            100% {
              transform: translateX(100%);
            }
          }`}
      </style>
      <div className="space-y-6">
        <div className={`h-8 w-1/3 rounded-full bg-brand-sand/70 dark:bg-brand-white/10 ${shimmer}`} />
        <div className={`h-5 w-1/5 rounded-full bg-brand-sand/60 dark:bg-brand-white/10 ${shimmer}`} />
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-32 rounded-3xl bg-brand-sand/60 dark:bg-brand-white/10 ${shimmer}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PageSkeleton;
