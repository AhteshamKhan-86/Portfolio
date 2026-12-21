"use client";

import Link from "next/link";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import SectionHeader from "@/components/section-header";
import { CONFIG } from "@/config";

const TechStackSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  return (
    <section
      id="tech-stack"
      ref={ref}
      className="dk-safe-x-padding dk-section-distance scroll-mt-24"
    >
      <SectionHeader
        title="Technology Stack"
        description="Core technologies and tools I use to build fast, secure, and maintainable web applications."
        inViewport={inView}
        className="text-center"
        animate
      />
      <div className="flex items-center justify-center mt-12">
        <div className="flex flex-row gap-[36px] max-w-[768px] flex-wrap justify-center items-center">
          {CONFIG.techStacks.map((item, index) => {
            const glowColor = item.color.replace("text-", "bg-");
            const scatterX = index % 2 === 0 ? -45 : 45;
            const scatterRotateY = index % 2 === 0 ? -45 : 45;
            const scatterRotate = index % 3 === 0 ? -20 : 20;

            const hidden = {
              opacity: 0,
              scale: 0.4,
              rotateX: -90,
              rotateY: scatterRotateY,
              y: 90,
              x: scatterX,
              rotate: scatterRotate,
            };
            const show = {
              opacity: 1,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              y: 0,
              x: 0,
              rotate: 0,
              transition: {
                type: "spring",
                stiffness: 380,
                damping: 24,
                mass: 0.9,
                delay: index * 0.1,
              },
            };
            return (
              <div key={item.name} className="relative h-full group">
                <MotionWrapper
                  as="div"
                  className="flex justify-center items-center size-[76px] relative"
                  style={{ perspective: 1000 }}
                  initial={hidden}
                  animate={inView ? show : hidden}
                  whileHover={{
                    y: -10,
                    scale: 1.1,
                    rotateX: 4,
                    rotateY: -6,
                    rotate: 5,
                    transition: { type: "spring", stiffness: 500, damping: 20 },
                  }}
                  whileTap={{ scale: 0.88 }}
                >
                  {/* Animated glow ring behind icon */}
                  <MotionWrapper
                    as="span"
                    className={`absolute inset-0 rounded-full pointer-events-none ${glowColor}/25 blur-[12px]`}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={
                      inView
                        ? {
                            opacity: 0.3,
                            scale: 1.3,
                            transition: {
                              delay: 0.4 + index * 0.05,
                              duration: 1.2,
                              repeat: Infinity,
                              repeatType: "reverse",
                              ease: "easeInOut",
                            },
                          }
                        : { opacity: 0, scale: 0.5 }
                    }
                  ></MotionWrapper>
                  <Link
                    href={item.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Explore ${item.name}`}
                    className="relative z-10 block"
                  >
                    <span
                      className={`${item.color} **:size-16 lg:**:size-[76px] transition-transform duration-300 group-hover:scale-110`}
                      style={{
                        filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.12))",
                      }}
                    >
                      {item.icon}
                      <div className="sr-only">{item.name} Technology</div>
                    </span>
                    {/* Gentle floating idle motion once settled */}
                    <MotionWrapper
                      as="span"
                      className="absolute inset-0 pointer-events-none"
                      animate={
                        inView
                          ? {
                              y: [-10, 0, -10],
                              transition: {
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                              },
                            }
                          : undefined
                      }
                    />
                  </Link>
                </MotionWrapper>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
