"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BsVolumeMute, BsX } from "react-icons/bs";
import { usePreloaderReady } from "@/components/preloader";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TARGET_VOLUME = 0.18;

const MusicToggleWithToast = () => {
  const preloaderReady = usePreloaderReady();
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
    };
  }, []);

  useEffect(() => {
    if (!preloaderReady) return;
    if (sessionStorage.getItem("music_toast_seen")) return;

    const showTimer = window.setTimeout(() => {
      setShowToast(true);
      sessionStorage.setItem("music_toast_seen", "true");
    }, 800);

    const hideTimer = window.setTimeout(() => {
      setShowToast(false);
    }, 7800);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [preloaderReady]);

  const fadeVolume = (to: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current !== null) window.clearInterval(fadeRef.current);

    const step = to > audio.volume ? 0.02 : -0.02;
    fadeRef.current = window.setInterval(() => {
      const next = Math.min(1, Math.max(0, audio.volume + step));
      audio.volume = next;

      if ((step > 0 && next >= to) || (step < 0 && next <= to)) {
        audio.volume = to;
        if (fadeRef.current !== null) {
          window.clearInterval(fadeRef.current);
          fadeRef.current = null;
        }
        onDone?.();
      }
    }, 40);
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      fadeVolume(0, () => {
        audio.pause();
        setIsPlaying(false);
      });
    } else {
      try {
        audio.volume = 0;
        await audio.play();
        setIsPlaying(true);
        setShowToast(false);
        fadeVolume(TARGET_VOLUME);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  if (!mounted || !preloaderReady) return null;

  return createPortal(
    <>
      <audio
        ref={audioRef}
        src={`${BASE_PATH}/audio/Music.mp3`}
        loop
        preload="none"
      >
        <track kind="captions" />
      </audio>

      <div
        className="flex items-center gap-2.5"
        style={{
          position: "fixed",
          bottom: "20px",
          left: "20px",
          zIndex: 9999,
        }}
      >
        <button
          type="button"
          onClick={toggleMusic}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-label={
            isPlaying ? "Mute background music" : "Play calm background music"
          }
          className="dk-gradient-border flex h-11 min-w-11 shrink-0 items-center overflow-hidden rounded-full shadow-lg backdrop-blur-md transition-transform duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center">
            {isPlaying ? (
              <span className="flex h-4 items-end gap-[3px]">
                <span className="w-[3px] rounded-full bg-primary animate-[musicBar_0.8s_ease-in-out_infinite]" />
                <span className="w-[3px] rounded-full bg-secondary animate-[musicBar_0.6s_ease-in-out_0.15s_infinite]" />
                <span className="w-[3px] rounded-full bg-primary animate-[musicBar_0.9s_ease-in-out_0.3s_infinite]" />
              </span>
            ) : (
              <BsVolumeMute size={22} className="text-accent" />
            )}
          </span>

          <motion.span
            initial={false}
            animate={
              isHovered && (!showToast || isPlaying)
                ? { width: "auto", opacity: 1 }
                : { width: 0, opacity: 0 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden whitespace-nowrap"
          >
            <span className="block pr-4 text-xs font-semibold text-accent">
              {isPlaying
                ? "Wanna stop the music?"
                : "Click to continue with music"}
            </span>
          </motion.span>
        </button>

        <AnimatePresence>
          {showToast && !isPlaying && (
            <motion.div
              key="music-intro-toast"
              initial={{ opacity: 0, x: -12, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -12, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="dk-gradient-border flex items-center gap-2.5 rounded-full px-3.5 py-2 shadow-xl backdrop-blur-md"
            >
              <span className="text-xs font-medium text-accent whitespace-nowrap">
                Calm music?
              </span>
              <button
                type="button"
                onClick={toggleMusic}
                className="dk-gradient-bg rounded-full px-2.5 py-0.5 text-xs font-bold text-white transition-transform active:scale-95 cursor-pointer"
              >
                Play
              </button>
              <button
                type="button"
                onClick={() => setShowToast(false)}
                aria-label="Dismiss music prompt"
                className="text-accent/70 hover:text-accent transition-colors cursor-pointer"
              >
                <BsX size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>,
    document.body,
  );
};

export default MusicToggleWithToast;
