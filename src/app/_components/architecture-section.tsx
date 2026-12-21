"use client";

import {
  type MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";
import { usePreloaderReady } from "@/components/preloader";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

type RowItem =
  | { kind: "word"; label: string; className: string }
  | { kind: "line"; delay: number };

type ArchitectureRowConfig = {
  id: string;
  xRange: [string, string];
  revealDelay: number;
  items: RowItem[];
};

const ARCHITECTURE_ROWS: ArchitectureRowConfig[] = [
  {
    id: "architecture",
    xRange: ["-8%", "8%"],
    revealDelay: 0,
    items: [{ kind: "word", label: "Architecture", className: "font-light" }],
  },
  {
    id: "development-deployment",
    xRange: ["4.5%", "-4.5%"],
    revealDelay: 0.08,
    items: [
      { kind: "word", label: "Development", className: "font-bold" },
      { kind: "line", delay: 0.25 },
      { kind: "word", label: "Deployment", className: "font-light" },
    ],
  },
  {
    id: "apis-frontends-scalability",
    xRange: ["-5.5%", "5.5%"],
    revealDelay: 0.16,
    items: [
      { kind: "word", label: "APIs", className: "font-light" },
      { kind: "line", delay: 0.3 },
      { kind: "word", label: "Frontends", className: "font-normal italic" },
      { kind: "line", delay: 0.35 },
      { kind: "word", label: "Performance", className: "font-light" },
    ],
  },
  {
    id: "databases",
    xRange: ["5.5%", "-5.5%"],
    revealDelay: 0.24,
    items: [{ kind: "word", label: "Databases", className: "font-light" }],
  },
];

type ArchitectureRowProps = {
  row: ArchitectureRowConfig;
  scrollProgress: MotionValue<number>;
  inView: boolean;
  reducedMotion: boolean;
};

/** Single horizontally scroll-linked row of capabilities and connecting lines. */
const ArchitectureRow = ({
  row,
  scrollProgress,
  inView,
  reducedMotion,
}: ArchitectureRowProps) => {
  const x = useTransform(scrollProgress, [0, 1], row.xRange);

  return (
    <motion.div
      style={reducedMotion ? undefined : { x }}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: row.revealDelay, ease: REVEAL_EASE }}
      className="flex w-full items-center justify-center gap-2 sm:gap-5 md:gap-7"
    >
      {row.items.map((item, idx) =>
        item.kind === "line" ? (
          <motion.span
            key={`${row.id}-line-${idx.toString()}`}
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{
              duration: 0.65,
              delay: item.delay,
              ease: REVEAL_EASE,
            }}
            className="h-[1.5px] md:h-[2px] w-4 sm:w-14 md:w-20 lg:w-28 origin-center rounded-full dk-gradient-bg shrink-0"
          />
        ) : (
          <span
            key={item.label}
            className={`font-montserrat text-[17px] sm:text-3xl md:text-4xl lg:text-5xl xl:text-[54px] tracking-tight leading-tight text-accent whitespace-nowrap transition-colors duration-300 hover:text-primary ${item.className}`}
          >
            {item.label}
          </span>
        ),
      )}
    </motion.div>
  );
};

/** Editorial architecture overview with smooth scroll-linked horizontal parallax. */
const ArchitectureSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const isReady = usePreloaderReady();

  const { ref: inViewRef, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });
  const shouldAnimate = inView && isReady;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      className="dk-safe-x-padding dk-section-distance overflow-x-clip"
      aria-label="Engineering Capabilities"
    >
      <div
        ref={inViewRef}
        className="flex flex-col items-center justify-center gap-3 sm:gap-5 md:gap-6 py-4 md:py-8"
      >
        {ARCHITECTURE_ROWS.map((row) => (
          <ArchitectureRow
            key={row.id}
            row={row}
            scrollProgress={smoothProgress}
            inView={shouldAnimate}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
};

export default ArchitectureSection;
