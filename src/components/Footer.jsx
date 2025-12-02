import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-brand-black/5 bg-brand-black text-brand-sand">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-[5px] py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="font-display text-xl">ALL AFRO RADIO</h3>
          <p className="text-sm text-brand-sand/70">
            Curating the pulse of African rhythms, 24/7.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-brand-sand/70">
          <span>© {new Date().getFullYear()} All Afro Radio</span>
          <span>•</span>
          <span>Made for the culture. Built for the future.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
