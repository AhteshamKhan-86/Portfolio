"use client";

import { HiAcademicCap } from "react-icons/hi";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import { usePreloaderReady } from "@/components/preloader";
import SectionHeader from "@/components/section-header";
import { CONFIG } from "@/config";

/** Fresher-focused About, core highlights, and Education timeline section. */
const AboutSection = () => {
  const isReady = usePreloaderReady();
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const shouldAnimate = inView && isReady;

  return (
    <section
      id="about"
      ref={ref}
      className="dk-safe-x-padding dk-section-distance scroll-mt-24"
      aria-label="About and Education Section"
    >
      <SectionHeader
        title="About & Education"
        description={CONFIG.about.summary}
        inViewport={shouldAnimate}
        className="text-center"
        animate
      />

      <MotionWrapper
        initial={{ opacity: 0, y: 16 }}
        animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-6 flex flex-wrap items-center justify-center gap-3"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-gray px-4 py-2 text-xs sm:text-sm font-medium text-accent">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full dk-gradient-bg opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full dk-gradient-bg" />
          </span>
          {CONFIG.about.availability}
        </span>
      </MotionWrapper>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Core Highlights */}
        <MotionWrapper
          initial={{ opacity: 0, y: 24 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="flex flex-col dk-gradient-border gap-4 rounded-3xl bg-gray p-6 md:p-8 lg:col-span-6"
        >
          <h3 className="font-montserrat text-xl md:text-2xl font-bold text-accent">
            What I Focus On
          </h3>

          <div className="flex flex-col gap-4 ">
            {CONFIG.about.highlights.map((item, index) => (
              <MotionWrapper
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.3 + index * 0.08 }}
                className=" rounded-2xl bg-white p-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="h-2 w-2 rounded-full dk-gradient-bg shrink-0" />
                  <h4 className="font-montserrat text-base md:text-lg font-bold text-accent">
                    {item.title}
                  </h4>
                </div>
                <p className="text-sm md:text-base text-accent/80 leading-relaxed">
                  {item.description}
                </p>
              </MotionWrapper>
            ))}
          </div>
        </MotionWrapper>

        {/* Education & Learning */}
        <MotionWrapper
          initial={{ opacity: 0, y: 24 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="flex flex-col dk-gradient-border gap-4 rounded-3xl bg-gray p-6 md:p-8 lg:col-span-6"
        >
          <div className="flex items-center gap-2.5">
            <HiAcademicCap className="text-2xl text-primary" />
            <h3 className="font-montserrat text-xl md:text-2xl font-bold text-accent">
              Education & Learning
            </h3>
          </div>

          <div className="relative  flex flex-col gap-4 pl-5 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-[2px] before:rounded-full before:bg-black/10">
            {CONFIG.about.education.map((edu, index) => (
              <MotionWrapper
                key={`${edu.degree}-${edu.period}`}
                initial={{ opacity: 0, y: 16 }}
                animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.4 + index * 0.1 }}
                className="relative rounded-2xl bg-white p-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[20px] top-6 h-3 w-3 rounded-full dk-gradient-bg ring-4 ring-gray"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h4 className="font-montserrat text-base md:text-lg font-bold text-accent">
                    {edu.degree}
                  </h4>
                  <span className="rounded-full bg-gray px-3 py-0.5 text-xs font-semibold text-accent/75">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm md:text-base text-accent/80 leading-relaxed">
                  {edu.details}
                </p>
              </MotionWrapper>
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default AboutSection;
