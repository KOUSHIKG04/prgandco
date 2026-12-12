"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
};

type HeaderState = "top" | "band" | "float";

/**
 * "top" before any scroll, "band" once scrolled, "float" once floating. On a
 * page with a scroll hero it floats only once the hero has passed.
 */
const readState = (): HeaderState => {
  const hero = document.querySelector("[data-scroll-hero]");
  if (hero ? hero.getBoundingClientRect().bottom <= 64 : window.scrollY > 8)
    return "float";
  return window.scrollY > 8 ? "band" : "top";
};

/**
 * Header shell. At the top of the page the header is a full-width white band;
 * once the page scrolls it sets `data-scrolled` and the inner bar floats
 * (border, corners, shadow) via `group-data-scrolled/header:` classes.
 * On the home page it sits over the scroll hero (fixed, so the hero stays
 * centred), hidden until the first scroll or until something in it has focus.
 */
export function HeaderFrame({ children }: { children: ReactNode }) {
  const home = usePathname() === "/";
  const state = useSyncExternalStore(
    subscribe,
    readState,
    () => "top" as const,
  );

  return (
    <header
      data-scrolled={state === "float" ? "" : undefined}
      data-hidden={home && state === "top" ? "" : undefined}
      className={`group/header ${home ? "fixed inset-x-0" : "sticky"} top-0 z-40 bg-white transition-[padding,background-color,translate,opacity] duration-300 data-scrolled:bg-transparent data-scrolled:pt-3 data-hidden:-translate-y-full data-hidden:opacity-0 data-hidden:focus-within:translate-y-0 data-hidden:focus-within:opacity-100`}
    >
      {children}
    </header>
  );
}
