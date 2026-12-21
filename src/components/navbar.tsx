"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BsFileEarmarkPerson } from "react-icons/bs";
import {
  forceUnlockBodyScroll,
  useBodyScrollLock,
} from "@/components/useBodyScrollLock";
import { CONFIG } from "@/config";
import { NAVIGATION_LINKS } from "@/constant/navigation";
import BrandIcon from "./brand-icon";
import ThemeToggle from "./theme-toggle";

const MENU_EASE = [0.76, 0, 0.24, 1] as const;
const RESUME_HREF = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${CONFIG.resume.downloadUrl}`;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const pathname = usePathname();

  const toggleMenu = (): void => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = (): void => {
    setIsMenuOpen(false);
    forceUnlockBodyScroll();
  };

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ): void => {
    closeMenu();

    const isHomePage = pathname === "/";
    if (isHomePage && href === "/") {
      event.preventDefault();
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return;
    }

    if (isHomePage && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        event.preventDefault();
        requestAnimationFrame(() => {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.pushState(null, "", href);
        });
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock page scroll while the mobile menu is open; always restores scroll
  // when the menu closes or the component unmounts (client-side navigation).
  useBodyScrollLock(isMenuOpen);

  const socialEntries = Object.entries(CONFIG.socials).filter(
    (entry): entry is [string, string] => Boolean(entry[1]),
  );

  return (
    <>
      <nav className="sticky top-0 z-60 w-full bg-white/95 backdrop-blur-xs dk-safe-layout">
        <div className="flex flex-row items-center justify-between py-3 border-b-2 border-b-gray dk-safe-x-padding">
          <Link className="z-50" href="/" onClick={closeMenu} prefetch={false}>
            <div className="h-10 lg:h-[50px] flex items-center">
              <BrandIcon />
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              className="hidden sm:inline-flex px-5 py-2 text-sm md:text-base font-semibold text-white dk-gradient-btn rounded-xl"
              href={RESUME_HREF}
              download={CONFIG.resume.fileName}
            >
              Resume
            </a>

            {/* 2-line circular hamburger button (desktop + mobile) */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="relative z-60 dk-gradient-border flex h-11 w-11 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-white text-accent shadow-md transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <motion.span
                initial={false}
                className="absolute h-0.5 w-5 rounded-full bg-accent"
                animate={
                  isMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }
                }
                transition={{ duration: 0.35, ease: MENU_EASE }}
              />
              <motion.span
                initial={false}
                className="absolute h-0.5 w-5 rounded-full bg-accent"
                animate={
                  isMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }
                }
                transition={{ duration: 0.35, ease: MENU_EASE }}
              />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.aside
              key="menu-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: MENU_EASE }}
              aria-label="Navigation Menu"
              className="fixed top-0 right-0 z-50 flex h-dvh w-full sm:w-[420px] md:w-[460px] flex-col justify-between overflow-y-auto border-l border-black/10 bg-white px-8 sm:px-10 pt-24 pb-8 text-black shadow-2xl"
            >
              <div>
                <ul className="flex flex-col gap-3">
                  {NAVIGATION_LINKS.map((link, index) => {
                    const isActive = pathname === link.href;
                    return (
                      <li
                        key={link.name}
                        className="overflow-hidden"
                        style={{ perspective: "600px" }}
                      >
                        <motion.div
                          initial={{ y: "110%", rotateX: 35, opacity: 0 }}
                          animate={{ y: "0%", rotateX: 0, opacity: 1 }}
                          exit={{ y: "110%", opacity: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: 0.12 + index * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <Link
                            href={link.href}
                            onClick={(event) =>
                              handleNavClick(event, link.href)
                            }
                            className="group flex items-center justify-between py-1.5"
                          >
                            <div className="flex items-center gap-3.5">
                              <span className="relative block overflow-hidden text-2xl sm:text-[26px] font-semibold tracking-tight leading-snug">
                                <span
                                  className={`block transition-transform duration-300 ease-out group-hover:-translate-y-full ${
                                    isActive ? "dk-gradient-text" : "text-black"
                                  }`}
                                >
                                  {link.name}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="absolute inset-0 block translate-y-full dk-gradient-text transition-transform duration-300 ease-out group-hover:translate-y-0"
                                >
                                  {link.name}
                                </span>
                              </span>
                            </div>

                            <span
                              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                                isActive
                                  ? "dk-gradient-bg scale-100"
                                  : "bg-black/20 scale-75 group-hover:dk-gradient-bg group-hover:scale-100"
                              }`}
                            />
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="flex flex-col gap-6 border-t border-black/10 pt-6"
              >
                <a
                  href={RESUME_HREF}
                  download={CONFIG.resume.fileName}
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-xl px-5 py-3 text-base font-semibold text-white dk-gradient-btn"
                >
                  <span>Download Resume</span>
                  <BsFileEarmarkPerson className="text-xl" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="mb-1.5 font-semibold tracking-widest text-black/40 uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONFIG.email}`}
                      className="text-sm text-black/85 transition-colors hover:text-secondary break-all"
                    >
                      {CONFIG.email}
                    </a>
                  </div>

                  <div>
                    <p className="mb-1.5 font-semibold tracking-widest text-black/40 uppercase">
                      Social Media
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {socialEntries.map(([name, url]) => (
                        <a
                          key={name}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm capitalize text-black/85 transition-colors hover:text-secondary"
                        >
                          {name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
