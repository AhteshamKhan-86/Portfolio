"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import { CONFIG } from "@/config";
import { ASSETS } from "@/constant/assets";
import { FONT_SUARTE } from "@/constant/font";

const AnimatedImage = motion(Image);

const QuoteSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const animatedFloatingImages = [
    {
      className:
        "absolute -z-10 -top-20 left-10 md:left-36 lg:left-48 lg:-top-24 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: ASSETS.decoratives.teaCup,
      width: 100,
      height: 100,
      initial: { y: 50, x: -50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.2 },
    },
    {
      className:
        "absolute -z-10 -top-20 right-10 md:right-36 lg:right-48 lg:-top-24 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: ASSETS.decoratives.bulb,
      width: 100,
      height: 100,
      initial: { y: 50, x: 50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.4 },
    },
    {
      className:
        "absolute -z-10 -bottom-40 md:-bottom-20 left-8 md:left-32 lg:-bottom-24 xl:left-72 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: ASSETS.decoratives.paintKit,
      width: 100,
      height: 100,
      initial: { y: 50, x: -50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.6 },
    },
    {
      className:
        "absolute -z-10 -bottom-36 md:-bottom-20 right-8 md:right-28 xl:right-72 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: ASSETS.decoratives.heart,
      width: 100,
      height: 100,
      initial: { y: 50, x: 50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.8 },
    },
  ];

  return (
    <section
      ref={ref}
      className="dk-safe-x-padding dk-section-distance"
      aria-label="Quote Section"
    >
      <div className="relative mt-36  ">
        <MotionWrapper
          initial={{ y: 60, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-[933px] mx-auto mb-14 text-center"
        >
          <blockquote className="font-montserrat font-bold text-lg sm:text-xl md:text-2xl lg:text-[28px] leading-relaxed black">
            &ldquo;{CONFIG.quotes.text1}&rdquo;
          </blockquote>
          <p className="flex mt-2 justify-end font-montserrat text-xs sm:text-sm font-semibold tracking-[0.22em] to-black uppercase">
            — {CONFIG.quotes.author1}
          </p>
        </MotionWrapper>

        <MotionWrapper
          as="p"
          initial={{ y: 80, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-medium mb-9 text-base md:text-xl leading-relaxed md:leading-[38px] lg:text-2xl text-accent max-w-[933px] mx-auto text-center md:text-justify"
        >
          {CONFIG.quotes.text}
        </MotionWrapper>

        {animatedFloatingImages.map((item, index) => (
          <AnimatedImage key={index.toString()} {...item} alt="" />
        ))}
      </div>
      <MotionWrapper
        as="p"
        initial={{ y: 100, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="font-medium mb-20 text-6xl lg:text-7xl text-accent text-center mt-5"
        style={FONT_SUARTE.style}
      >
        {CONFIG.quotes.author}
      </MotionWrapper>
    </section>
  );
};

export default QuoteSection;
