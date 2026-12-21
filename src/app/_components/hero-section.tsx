"use client";

import { type MotionProps, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaICursor } from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import { usePreloaderReady } from "@/components/preloader";
import { CONFIG } from "@/config";
import { ASSETS } from "@/constant/assets";

type TAnimateImageProps = MotionProps & {
  className: string;
  src: string;
  width: number;
  height: number;
};

const AnimatedImage = motion(Image);

const HeroSection = () => {
  const isReady = usePreloaderReady();
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const shouldAnimate = inView && isReady;

  /* ----- Animated role typewriter ----- */
  const rolePhrases = [
    "Full Stack Web Developer",
    "AI Developer",
    "Problem Solver",
    "MERN Stack Developer",
  ];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const typeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset typewriter when section scrolls into view
  useEffect(() => {
    if (inView && isReady) {
      setPhraseIndex(0);
      setCharIndex(0);
      setIsDeleting(false);
      setCurrentText("");
    }
  }, [inView, isReady]);

  useEffect(() => {
    if (!inView || !isReady) return;

    const currentPhrase = rolePhrases[phraseIndex];

    if (isDeleting) {
      if (charIndex > 0) {
        typeTimeout.current = setTimeout(
          () => setCharIndex((prev) => prev - 1),
          40,
        );
      } else {
        typeTimeout.current = setTimeout(() => {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % rolePhrases.length);
        }, 700);
      }
    } else {
      if (charIndex < currentPhrase.length) {
        typeTimeout.current = setTimeout(
          () => setCharIndex((prev) => prev + 1),
          70,
        );
      } else {
        typeTimeout.current = setTimeout(() => setIsDeleting(true), 1500);
      }
    }

    return () => {
      if (typeTimeout.current) clearTimeout(typeTimeout.current);
    };
  }, [phraseIndex, charIndex, isDeleting, inView, isReady]);

  useEffect(() => {
    setCurrentText(rolePhrases[phraseIndex].slice(0, charIndex));
  }, [phraseIndex, charIndex]);
  /* ----- end typewriter ----- */

  const getDecorativeImages = useCallback((): TAnimateImageProps[] => {
    return [
      {
        className: "w-[140px] lg:w-[180px] lg:h-[120px] top-3 -left-16",
        src: ASSETS.decoratives.zigZag,
        width: 180,
        height: 120,
        initial: { x: -100 },
        animate: shouldAnimate ? { x: 0 } : { x: -100 },
        transition: { duration: 0.8 },
      },
      {
        className: "w-[110px] lg:w-[150px] lg:h-[140px] top-6 -right-12",
        src: ASSETS.decoratives.twistedTorus,
        width: 150,
        height: 140,
        initial: { x: 100 },
        animate: shouldAnimate ? { x: 0 } : { x: 100 },
        transition: { duration: 0.8 },
      },
      {
        className: "w-[130px] lg:w-[170px] lg:h-[170px] bottom-6 -left-14",
        src: ASSETS.decoratives.quadrilateral,
        width: 170,
        height: 170,
        initial: { x: -100 },
        animate: shouldAnimate ? { x: 0 } : { x: -100 },
        transition: { duration: 0.8 },
      },
      {
        className: "w-[192px] lg:w-[242px] lg:h-[202px] bottom-8 -right-24",
        src: ASSETS.decoratives.triangle,
        width: 242,
        height: 202,
        initial: { x: 100 },
        animate: shouldAnimate ? { x: 0 } : { x: 100 },
        transition: { duration: 0.8 },
      },
    ].map((item, index) => ({
      ...item,
      className: `absolute z-[1] h-auto ${item.className}`,
      initial: { ...item.initial, opacity: 0 },
      animate: { ...item.animate, opacity: shouldAnimate ? 1 : 0 },
      transition: { ...item.transition, delay: 0.45 + index * 0.15 },
    }));
  }, [shouldAnimate]);

  return (
    <section
      ref={ref}
      className="dk-safe-x-padding pt-30 pb-24 md:pb-32 lg:pb-[172px]"
      aria-label="Hero Section"
    >
      {/* content */}
      <div className="grid grid-flow-row gap-10 xl:grid-cols-2 xl:grid-flow-col xl:gap-0">
        <div className="flex flex-col items-center justify-center order-2 xl:items-start xl:order-1">
          <MotionWrapper
            as="p"
            initial={{ opacity: 0, y: 18 }}
            animate={
              shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-montserrat font-bold text-2xl md:text-[28px] lg:text-[32px] text-accent mb-3 text-center xl:text-left"
            aria-label="Greeting"
          >
            Welcome to {CONFIG.name.first}&apos;s Portfolio
          </MotionWrapper>
          <MotionWrapper
            as="h1"
            initial={{ opacity: 0, y: 20 }}
            animate={
              shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.12 }}
            className="font-montserrat font-extrabold text-5xl leading-tight md:text-[64px] md:leading-[72px] lg:text-[66px] lg:leading-[84px] dk-gradient-text mb-6 text-center xl:text-left min-h-[120px] md:min-h-[144px] lg:min-h-[168px] flex items-start justify-center xl:justify-start"
          >
            <span>
              {currentText}
              <MotionWrapper
                as="span"
                className="inline-flex align-middle ml-1"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity }}
              >
                <FaICursor size={52} className="dk-gradient-text" />
              </MotionWrapper>
            </span>
          </MotionWrapper>
          <MotionWrapper
            as="p"
            initial={{ opacity: 0, y: 18 }}
            animate={
              shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base font-medium text-center md:text-xl lg:text-2xl text-accent xl:text-left"
            aria-label="Introduction"
          >
            I&apos;m {CONFIG.name.first}
            {CONFIG.name.last && ` ${CONFIG.name.last}`}. I craft clean,
            responsive web interfaces and dependable backend APIs.
          </MotionWrapper>
          <MotionWrapper
            initial={{ opacity: 0, y: 16 }}
            animate={
              shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 xl:justify-start"
          >
            <Link
              href="/project"
              className="px-6 py-3 text-sm md:text-base font-semibold text-white dk-gradient-btn rounded-xl"
            >
              View Projects
            </Link>
            <Link
              href="/#contact"
              className="dk-gradient-border px-6 py-3 text-sm md:text-base font-semibold text-accent bg-white border border-black/15 rounded-xl shadow-xs transition-all duration-200 hover:border-primary hover:text-primary active:scale-95"
            >
              Contact Me
            </Link>
          </MotionWrapper>
        </div>
        {/* illustration */}
        <div className="xl:order-2">
          <div className="relative flex items-center justify-center order-1 xl:justify-end">
            <div className="relative">
              <MotionWrapper className="relative w-[280px] h-[280px] md:w-[330px] md:h-[330px] lg:w-[480px] lg:h-[480px] bg-gray rounded-3xl overflow-clip">
                <AnimatedImage
                  className="w-[280px] h-[280px] md:w-[330px] md:h-[330px] lg:w-[480px] lg:h-[480px] absolute top-0 bottom-0 left-0 right-0"
                  src={ASSETS.home.hero.avatarSmile}
                  width={480}
                  height={480}
                  alt=""
                  priority
                  initial={{ opacity: 0, y: 500 }}
                  animate={
                    shouldAnimate
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 500 }
                  }
                  transition={{
                    delay: 0.15,
                    duration: 0.95,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </MotionWrapper>
              {getDecorativeImages().map(
                (
                  {
                    className,
                    src,
                    width,
                    height,
                    initial,
                    animate,
                    transition,
                  },
                  index,
                ) => (
                  <AnimatedImage
                    key={`decorative-image-${index.toString()}`}
                    className={className}
                    src={src}
                    width={width}
                    height={height}
                    alt="" // no need alt for decorative images
                    initial={initial}
                    animate={animate}
                    transition={transition}
                    aria-hidden={!shouldAnimate}
                  />
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
