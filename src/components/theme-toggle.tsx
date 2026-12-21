"use client";

import { useEffect, useState } from "react";
import { BsMoon, BsSun } from "react-icons/bs";

const ThemeToggle = () => {
  const [dark, setDark] = useState<boolean>(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const initial = stored ? stored === "dark" : true;
    setDark(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);

  const toggle = (): void => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="dk-gradient-border flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl p-0 transition-all duration-200 active:scale-95 cursor-pointer"
    >
      {dark ? (
        <BsSun size={20} className="text-foreground" />
      ) : (
        <BsMoon size={20} className="text-foreground" />
      )}
    </button>
  );
};

export default ThemeToggle;
