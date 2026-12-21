"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import { CONFIG } from "@/config";

const TOP_MARQUEE_ITEMS = [
  "CONTACT ME",
  "CONTACT ME",
  "CONTACT ME",
  "CONTACT ME",
  "CONTACT ME",
  "CONTACT ME",
];

const BOTTOM_MARQUEE_ITEMS = [
  "LET'S CHAT",
  "GET IN TOUCH",
  "SAY HELLO",
  "START A PROJECT",
  "OPEN FOR WORK",
];

type MarqueeStripProps = {
  items: string[];
  direction: "left" | "right";
  duration: number;
  separator: ReactNode;
  itemClassName: string;
  reducedMotion: boolean;
};

/** Continuous seamless two-track horizontal marquee strip. */
const MarqueeStrip = ({
  items,
  direction,
  duration,
  separator,
  itemClassName,
  reducedMotion,
}: MarqueeStripProps) => {
  const animateX = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];

  const renderTrack = (ariaHidden = false) => (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
    >
      {items.map((label, idx) => (
        <div
          key={`${label}-${idx.toString()}`}
          className="flex shrink-0 items-center gap-8 sm:gap-12"
        >
          <span className={itemClassName}>{label}</span>
          {separator}
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full overflow-hidden select-none">
      {reducedMotion ? (
        <div className="flex items-center justify-center">{renderTrack()}</div>
      ) : (
        <motion.div
          className="flex w-max"
          animate={{ x: animateX }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            duration,
            ease: "linear",
          }}
        >
          {renderTrack(false)}
          {renderTrack(true)}
        </motion.div>
      )}
    </div>
  );
};

/** Four-point sparkle accent used between bottom marquee phrases. */
const SparkleIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-primary"
    fill="currentColor"
  >
    <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
  </svg>
);

const Footer = () => {
  const reducedMotion = Boolean(useReducedMotion());
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const socialEntries = Object.entries(CONFIG.socials).filter(
    (entry): entry is [string, string] => Boolean(entry[1]),
  );

  return (
    <footer
      id="contact"
      ref={ref}
      className="w-full overflow-x-clip dk-safe-layout"
    >
      {/* Top horizontal scroll strip */}
      <div className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#0a0a0a] py-5 sm:py-6">
        <MarqueeStrip
          items={TOP_MARQUEE_ITEMS}
          direction="right"
          duration={24}
          reducedMotion={reducedMotion}
          itemClassName="font-montserrat text-base sm:text-xl md:text-2xl font-normal tracking-[0.14em] text-accent whitespace-nowrap"
          separator={
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 rounded-[3px] border-2 border-primary/80"
            />
          }
        />
      </div>

      {/* Main rounded soft-gradient contact footer */}
      <MotionWrapper
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-t-[28px] md:rounded-t-[44px] border border-b-0 border-black/5 dark:border-white/10 bg-linear-to-br from-[#f6f4ff] via-[#f1f1f1] to-[#ecfeff] dark:from-[#111111] dark:via-[#0d0d0d] dark:to-[#111111] text-accent"
      >
        <div className="dk-safe-x-padding pt-12 sm:pt-16 pb-8">
          <p className="font-montserrat text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-accent/60 uppercase mb-3">
            You Dream It, I Code It
          </p>

          <h2 className="font-montserrat text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight dk-gradient-text leading-none pb-6 border-b border-black/10 dark:border-white/10">
            CONTACT
          </h2>

          <div className="py-8 md:py-10 flex justify-end border-b border-black/10 dark:border-white/10">
            <p className="max-w-xl text-right font-montserrat text-sm sm:text-base md:text-lg font-medium tracking-wide text-accent/85 uppercase leading-relaxed">
              Got a question or a project idea?
              <br />
              I&apos;d love to hear from you and discuss further!
            </p>
          </div>

          {/* Stacked contact rows */}
          <div className="divide-y divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10">
            <div className="py-6 sm:py-7">
              <p className="font-montserrat text-xs font-semibold tracking-[0.22em] text-accent/55 uppercase mb-2">
                E-Mail
              </p>
              <a
                href={`mailto:${CONFIG.email}`}
                className="inline-block font-poppins text-lg sm:text-2xl font-medium text-accent transition-colors duration-200 hover:text-primary break-all"
              >
                {CONFIG.email}
              </a>
            </div>

            <div className="py-6 sm:py-7">
              <p className="font-montserrat text-xs font-semibold tracking-[0.22em] text-accent/55 uppercase mb-2">
                Location
              </p>
              <p className="font-poppins text-lg sm:text-2xl font-medium text-accent">
                {CONFIG.location}
              </p>
            </div>

            <div className="py-6 sm:py-7">
              <p className="font-montserrat text-xs font-semibold tracking-[0.22em] text-accent/55 uppercase mb-3">
                Social Media
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {socialEntries.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-montserrat text-sm sm:text-base font-medium tracking-wider text-accent uppercase transition-colors duration-200 hover:text-primary"
                  >
                    &#123; {name} &#125;
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom continuous CTA marquee */}
        <a
          href={`mailto:${CONFIG.email}`}
          aria-label="Send an email"
          className="block py-6 sm:py-8 transition-opacity duration-200 hover:opacity-80"
        >
          <MarqueeStrip
            items={BOTTOM_MARQUEE_ITEMS}
            direction="left"
            duration={26}
            reducedMotion={reducedMotion}
            itemClassName="font-montserrat text-xl sm:text-3xl md:text-4xl font-light tracking-[0.06em] text-accent whitespace-nowrap"
            separator={<SparkleIcon />}
          />
        </a>

        {/* Copyright */}
        <div className="border-t border-black/10 dark:border-white/10 py-5 text-center dk-safe-x-padding">
          <p className="text-sm sm:text-base font-medium text-accent/70">
            ©{new Date().getFullYear()} {CONFIG.name.first} {CONFIG.name.last}.
            All rights reserved.
          </p>
        </div>
      </MotionWrapper>
    </footer>
  );
};

export default Footer;
