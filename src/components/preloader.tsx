"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  forceUnlockBodyScroll,
  lockBodyScroll,
  unlockBodyScroll,
} from "@/components/useBodyScrollLock";
import { CONFIG } from "@/config";

const PRELOADER_DURATION_MS = 3000;
const PROGRESS_DURATION_MS = 2700;
const EXIT_DURATION_S = 0.5;
const PRELOADER_SEEN_KEY = "portfolio_preloader_seen";

const PreloaderContext = createContext<boolean>(true);

/** Returns true once the initial 3-second preloader curtain has finished exiting. */
export const usePreloaderReady = () => useContext(PreloaderContext);

/** Provides preloader completion state and renders the 3-second intro preloader. */
export const PreloaderProvider = ({ children }: { children: ReactNode }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());

  const markReady = useCallback(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    // Skip the 3-second intro if the user already saw it in this tab (e.g. page switch)
    if (sessionStorage.getItem(PRELOADER_SEEN_KEY) === "true") {
      setIsVisible(false);
      setIsReady(true);
      return;
    }
    sessionStorage.setItem(PRELOADER_SEEN_KEY, "true");

    lockBodyScroll();

    let rafId = 0;
    const startTime = performance.now();

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / PROGRESS_DURATION_MS, 1);
      // Cubic ease-out so the counter accelerates early and settles smoothly at 100%
      const eased = 1 - (1 - ratio) ** 3;
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    rafId = requestAnimationFrame(updateProgress);

    const dismissTimer = window.setTimeout(() => {
      setIsVisible(false);
      unlockBodyScroll();
    }, PRELOADER_DURATION_MS);

    // Fallback in case background-tab throttling delays AnimatePresence onExitComplete
    const readyFallbackTimer = window.setTimeout(
      markReady,
      PRELOADER_DURATION_MS + EXIT_DURATION_S * 1000 + 150,
    );

    // Safety net: force-unlock scroll after 6 seconds in case any timer is throttled/lost
    const safetyTimer = window.setTimeout(() => {
      forceUnlockBodyScroll();
    }, 6000);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(dismissTimer);
      window.clearTimeout(readyFallbackTimer);
      window.clearTimeout(safetyTimer);
      unlockBodyScroll();
    };
  }, [markReady]);

  const statusText =
    progress < 40
      ? "Initializing..."
      : progress < 80
        ? "Loading Projects..."
        : "Almost Ready...";

  return (
    <PreloaderContext.Provider value={isReady}>
      <AnimatePresence onExitComplete={markReady}>
        {isVisible && (
          <motion.div
            key="portfolio-preloader"
            role="status"
            aria-live="polite"
            aria-label="Loading portfolio"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.04 }}
            transition={{ duration: EXIT_DURATION_S, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-[#0a0a0a] px-6 select-none overflow-hidden"
          >
            {/* Soft ambient pulsating gradient glow */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute h-80 w-80 rounded-full blur-[90px]"
              style={{
                background:
                  "radial-gradient(circle, var(--color-primary, #a293ff) 0%, var(--color-secondary, #00f0ff) 60%, transparent 100%)",
              }}
              animate={
                reducedMotion
                  ? { opacity: 0.22 }
                  : { opacity: [0.16, 0.35, 0.16], scale: [0.92, 1.08, 0.92] }
              }
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: 3,
                ease: "easeInOut",
              }}
            />

            <div className="relative z-10 flex flex-col items-center gap-6">
              {/* Dual-orbiting MK logo matching Navbar BrandIcon */}
              <div className="relative flex h-28 w-28 items-center justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 96 96"
                  fill="none"
                  className="absolute inset-0 h-full w-full drop-shadow-[0_0_20px_rgba(0,240,255,0.22)]"
                >
                  <defs>
                    <linearGradient
                      id="preloader-ring-grad"
                      x1="8"
                      y1="8"
                      x2="88"
                      y2="88"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="var(--color-primary, #a293ff)" />
                      <stop
                        offset="1"
                        stopColor="var(--color-secondary, #00f0ff)"
                      />
                    </linearGradient>
                  </defs>

                  {/* Outer clockwise ring */}
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="42"
                    stroke="url(#preloader-ring-grad)"
                    strokeWidth="3"
                    strokeDasharray="105 42 32 42"
                    strokeLinecap="round"
                    style={{ transformOrigin: "48px 48px" }}
                    animate={reducedMotion ? undefined : { rotate: 360 }}
                    transition={{
                      repeat: Number.POSITIVE_INFINITY,
                      duration: 4.5,
                      ease: "linear",
                    }}
                  />

                  {/* Inner counter-clockwise ring */}
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="31"
                    stroke="url(#preloader-ring-grad)"
                    strokeWidth="2.2"
                    strokeDasharray="55 34"
                    strokeLinecap="round"
                    opacity="0.75"
                    style={{ transformOrigin: "48px 48px" }}
                    animate={reducedMotion ? undefined : { rotate: -360 }}
                    transition={{
                      repeat: Number.POSITIVE_INFINITY,
                      duration: 6,
                      ease: "linear",
                    }}
                  />
                </svg>

                <span className="font-montserrat text-2xl font-black tracking-tight text-[#171717] dark:text-white">
                  MK
                </span>
              </div>

              {/* Brand name & subtitle */}
              <motion.div
                className="text-center"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <p className="font-montserrat text-2xl sm:text-3xl font-black tracking-tight text-accent">
                  {"Mr "}{" "}
                  <span className="dk-gradient-text">{CONFIG.name.last}</span>
                </p>
                <p className="mt-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-accent2 uppercase">
                  {CONFIG.role}
                </p>
              </motion.div>

              {/* Glowing progress bar, status label & percentage */}
              <div className="w-60 sm:w-72">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                  <div
                    className="h-full rounded-full dk-gradient-bg transition-[width] duration-75 ease-out"
                    style={{
                      width: `${progress}%`,
                      boxShadow: "0 0 12px var(--color-secondary, #00f0ff)",
                    }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] uppercase text-accent/60">
                  <span>{statusText}</span>
                  <span className="font-montserrat font-bold text-accent">
                    {progress}%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </PreloaderContext.Provider>
  );
};
