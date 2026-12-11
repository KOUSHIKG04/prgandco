"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type HeroSlide = { href: string; title: string };

const INTERVAL_MS = 4500;
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * One-line statement slider for the home hero: cycles through the practice areas.
 * Auto-advance stops on hover, on keyboard focus, with the pause button, and
 * never starts when the visitor prefers reduced motion (WCAG 2.2.2).
 */
export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  const playing = !paused && !reducedMotion;

  useEffect(() => {
    if (!playing || held || slides.length < 2) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, playing, held, slides.length]);

  if (slides.length === 0) return null;
  const slide = slides[index];
  const go = (step: number) =>
    setIndex((i) => (i + step + slides.length) % slides.length);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Practice areas"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="max-w-3xl"
    >
      <p className="eyebrow text-gold">Areas of practice</p>
      <div
        aria-live={playing ? "off" : "polite"}
        className="mt-4 min-h-[5.5rem] sm:min-h-[4.5rem]"
      >
        <Link
          key={slide.href}
          href={slide.href}
          aria-roledescription="slide"
          aria-label={`${slide.title}, ${index + 1} of ${slides.length}`}
          className="block animate-in text-[1.625rem] leading-tight font-light tracking-[-0.01em] text-white decoration-gold underline-offset-[6px] duration-700 fade-in slide-in-from-bottom-3 hover:underline sm:text-[2.125rem]"
        >
          {slide.title}
        </Link>
      </div>

      <div className="mt-5 flex items-center gap-2 text-white/70">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous practice area"
          className="grid size-9 place-items-center border border-white/30 hover:bg-white/10"
        >
          <ChevronLeft aria-hidden size={16} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next practice area"
          className="grid size-9 place-items-center border border-white/30 hover:bg-white/10"
        >
          <ChevronRight aria-hidden size={16} />
        </button>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused(playing)}
            aria-label={
              playing ? "Pause automatic slides" : "Play automatic slides"
            }
            className="grid size-9 place-items-center border border-white/30 hover:bg-white/10"
          >
            {playing ? (
              <Pause aria-hidden size={14} />
            ) : (
              <Play aria-hidden size={14} />
            )}
          </button>
        )}
        <p className="ml-3 text-sm tabular-nums" aria-hidden="true">
          <span className="text-white">{pad(index + 1)}</span> /{" "}
          {pad(slides.length)}
        </p>
        <span
          aria-hidden="true"
          className="relative ml-3 hidden h-px w-24 bg-white/20 sm:block"
        >
          <span
            className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-500"
            style={{ width: `${((index + 1) / slides.length) * 100}%` }}
          />
        </span>
      </div>
    </section>
  );
}
