import React from "react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import AudioPlayer from "./AudioPlayer.jsx";
import { useDarkMode } from "../hooks/useDarkMode.js";

const Layout = ({ children }) => {
  const { isDark, toggleTheme } = useDarkMode();

  return (
    <div className={`flex min-h-screen flex-col bg-gradient-to-b from-brand-linen via-brand-white to-brand-sand/40 dark:from-brand-black dark:via-brand-black dark:to-brand-black`}>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <div className="flex-1 pb-24 pt-4 md:pt-8">{children}</div>
      <Footer />
      <AudioPlayer />
    </div>
  );
};

export default Layout;
