"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="link"], input, textarea, select, label, [data-cursor="pointer"]';

const RING_SPRING = {
  stiffness: 240,
  damping: 24,
  mass: 0.55,
} as const;

const DOT_SPRING = {
  stiffness: 950,
  damping: 38,
  mass: 0.2,
} as const;

type ClickRipple = {
  id: number;
  x: number;
  y: number;
};

/** Animatic dual-layer gradient cursor follower (inner dot + orbiting outer ring + click ripple). */
const CustomCursor = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const rippleIdRef = useRef(0);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, RING_SPRING);
  const ringY = useSpring(rawY, RING_SPRING);
  const dotX = useSpring(rawX, DOT_SPRING);
  const dotY = useSpring(rawY, DOT_SPRING);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapability = () => {
      setIsEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    syncCapability();
    pointerQuery.addEventListener("change", syncCapability);
    motionQuery.addEventListener("change", syncCapability);

    return () => {
      pointerQuery.removeEventListener("change", syncCapability);
      motionQuery.removeEventListener("change", syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setIsVisible((prev) => (prev ? prev : true));

      const target = event.target instanceof Element ? event.target : null;
      const interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      setIsHovering((prev) => (prev === interactive ? prev : interactive));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
      setIsPressed(false);
    };

    const handleMouseDown = (event: MouseEvent) => {
      setIsPressed(true);
      rippleIdRef.current += 1;
      const nextRipple: ClickRipple = {
        id: rippleIdRef.current,
        x: event.clientX,
        y: event.clientY,
      };
      setRipples((prev) => [...prev.slice(-2), nextRipple]);
    };

    const handleMouseUp = () => setIsPressed(false);
    const handleTouchStart = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchstart", handleTouchStart);
    };
  }, [isEnabled, rawX, rawY]);

  if (!isEnabled) return null;

  const ringScale = isPressed ? 0.78 : isHovering ? 1.55 : 1;
  const dotScale = isPressed ? 1.35 : isHovering ? 0.55 : 1;

  return (
    <>
      {/* Click pulse ripples (uses <span> to avoid globals.css `body > div` overflow clipping) */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[89] block"
            style={{ x: ripple.x, y: ripple.y }}
          >
            <motion.span
              className="relative -left-[22px] -top-[22px] block h-[44px] w-[44px] rounded-full border border-secondary/80"
              initial={{ scale: 0.65, opacity: 0.75 }}
              animate={{ scale: 2.1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() =>
                setRipples((prev) =>
                  prev.filter((item) => item.id !== ripple.id),
                )
              }
            />
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Outer trailing gradient ring */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] block"
        style={{ x: ringX, y: ringY }}
      >
        <motion.span
          className="relative -left-[22px] -top-[22px] flex h-[44px] w-[44px] items-center justify-center rounded-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: isVisible ? 1 : 0,
            scale: ringScale,
            backgroundColor: isHovering
              ? "rgba(162, 147, 255, 0.14)"
              : "rgba(162, 147, 255, 0.04)",
            boxShadow: isHovering
              ? "0 0 24px rgba(0, 240, 255, 0.32), 0 0 18px rgba(162, 147, 255, 0.35)"
              : "0 0 16px rgba(162, 147, 255, 0.22)",
          }}
          transition={{
            opacity: { duration: 0.18 },
            scale: { type: "spring", stiffness: 360, damping: 22 },
            backgroundColor: { duration: 0.2 },
            boxShadow: { duration: 0.2 },
          }}
        >
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            fill="none"
            className="h-full w-full"
            animate={{ rotate: 360 }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: isHovering ? 2.4 : 5,
              ease: "linear",
            }}
          >
            <defs>
              <linearGradient
                id="custom-cursor-ring-grad"
                x1="2"
                y1="2"
                x2="42"
                y2="42"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#a293ff" />
                <stop offset="50%" stopColor="#00f0ff" />
                <stop offset="100%" stopColor="#a293ff" />
              </linearGradient>
            </defs>
            <circle
              cx="22"
              cy="22"
              r="20"
              stroke="url(#custom-cursor-ring-grad)"
              strokeWidth="2"
            />
          </motion.svg>
        </motion.span>
      </motion.span>

      {/* Snappy inner core dot */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[91] block"
        style={{ x: dotX, y: dotY }}
      >
        <motion.span
          className="relative -left-[4px] -top-[4px] block h-[8px] w-[8px] rounded-full dk-gradient-bg shadow-[0_0_10px_rgba(0,240,255,0.45)]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: isVisible ? 1 : 0,
            scale: dotScale,
          }}
          transition={{
            opacity: { duration: 0.15 },
            scale: { type: "spring", stiffness: 500, damping: 28 },
          }}
        />
      </motion.span>
    </>
  );
};

export default CustomCursor;
