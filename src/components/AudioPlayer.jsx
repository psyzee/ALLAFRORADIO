import React, { useEffect, useRef, useState } from "react";
import { getProgramContext } from "../utils/programUtils.js";

const STREAM_URL = "https://stream.example.com/allafroradio"; // replace with real stream

const AudioPlayer = () => {
  const audioRef = useRef(null);
  const [{ current }, setContextState] = useState(() => getProgramContext());
  const [isPlaying, setIsPlaying] = useState(false);

  // Refresh current program context every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setContextState(getProgramContext());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.error("Playback failed", err);
        });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      <div className="mx-auto max-w-7xl px-[5px] pb-4">
        <div className="rounded-3xl border border-brand-black/10 bg-brand-white/90 dark:bg-brand-black/90 dark:border-brand-white/10 shadow-soft backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-black text-brand-sand text-xs font-semibold uppercase tracking-[0.2em] shadow-soft dark:bg-brand-white dark:text-brand-black"
            >
              {isPlaying ? "II" : "▶"}
            </button>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-black/60 dark:text-brand-sand/70">
                {isPlaying ? "Now streaming" : "Ready to play"}
              </p>
              <p className="text-sm font-display text-brand-black dark:text-brand-sand">
                {current.title} · {current.host}
              </p>
              <p className="text-[11px] text-brand-black/60 dark:text-brand-sand/70">
                {current.day} · {current.start} – {current.end}
              </p>
            </div>
          </div>
          <div className="hidden md:flex flex-col items-end text-[11px] text-brand-black/60 dark:text-brand-sand/70">
            <span>ALL AFRO RADIO · Live stream</span>
            <span className="truncate max-w-[220px]">{STREAM_URL}</span>
          </div>
          <audio ref={audioRef} src={STREAM_URL} preload="none" />
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
