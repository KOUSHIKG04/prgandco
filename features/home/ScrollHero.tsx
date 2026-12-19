"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/kgcraft-button";
import { ShimmerText } from "@/components/ui/kgcraft-shimmer-text";
import { FigureField } from "./FigureField";

/** Scroll distance per revealed line, in viewport heights. */
const STEP_VH = 40;
/** Wheel distance needed to move one step (about two notches of a mouse wheel). */
const WHEEL_STEP = 180;
/** Pause after each step, so a fast scroll stops on every line. */
const STEP_LOCK_MS = 750;

/**
 * Home hero that reveals one line per scroll step: the firm name on load, then
 * the descriptor, the tagline and the description, then holds before the page
 * moves on (no buttons or facts, owner's request). The text stays pinned in view
 * while the section scrolls past, over a faint field of ledger characters
 * (after worklist.in, owner's request 19 Dec 2026). With reduced motion
 * everything shows at once and nothing is pinned. The drawn glass bars
 * (`HeroBars.tsx`) are kept for later use (owner's request).
 */
export function ScrollHero({
  name,
  descriptor,
  tagline,
  copy,
}: {
  name: string;
  descriptor: string;
  tagline: ReactNode;
  copy?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const belowRef = useRef<HTMLDivElement>(null);
  /** Descriptor, tagline, description. */
  const steps = 1 + (tagline ? 1 : 0) + (copy ? 1 : 0);

  const step = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      window.addEventListener("resize", onChange);
      return () => {
        window.removeEventListener("scroll", onChange);
        window.removeEventListener("resize", onChange);
      };
    },
    () => {
      const el = ref.current;
      if (!el) return 0;
      const distance = el.offsetHeight - window.innerHeight;
      if (distance <= 0) return steps;
      // One extra segment at the end holds the finished hero before it scrolls away.
      const progress = -el.getBoundingClientRect().top / distance;
      return Math.max(
        0,
        Math.min(steps, Math.floor(progress * (steps + 1) + 0.15)),
      );
    },
    () => 0,
  );

  // Keep the visible lines centred as a group: shift up by half of what has
  // appeared below the name.
  // Mouse wheel inside the hero moves one step at a time and halts on each line:
  // about two notches advance it, then further wheel input is ignored briefly.
  // The last step releases the page to scroll on. Touch and keyboard scroll as usual.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let acc = 0;
    let lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      const el = ref.current;
      if (!el || e.ctrlKey) return;
      // Leave scrolling inside the open mobile menu (or any dialog) alone.
      if ((e.target as Element | null)?.closest?.("[role=dialog]")) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const distance = el.offsetHeight - window.innerHeight;
      const seg = distance / (steps + 1);
      const pos = window.scrollY - top;
      const down = e.deltaY > 0;
      const inside = down
        ? pos >= -1 && pos < distance - 1
        : pos > 1 && pos <= distance + 1;
      if (!inside) return;
      e.preventDefault();
      if (Date.now() < lockedUntil) {
        acc = 0;
        return;
      }
      acc += e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
      if (Math.abs(acc) < WHEEL_STEP) return;
      const index = Math.round(pos / seg);
      const target = Math.max(0, Math.min(steps + 1, index + (down ? 1 : -1)));
      acc = 0;
      lockedUntil = Date.now() + STEP_LOCK_MS;
      window.scrollTo({ top: top + target * seg, behavior: "smooth" });
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [steps]);

  useLayoutEffect(() => {
    const group = groupRef.current;
    const below = belowRef.current;
    if (!group || !below) return;
    const place = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        group.style.transform = "";
        return;
      }
      let extra = 0;
      for (const el of [...below.children].slice(0, step) as HTMLElement[])
        extra += el.offsetHeight + parseFloat(getComputedStyle(el).marginTop);
      group.style.transform = `translateY(${-extra / 2}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [step]);

  /** Scroll to the point where the next line appears. */
  const next = () => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + ((step + 1) / (steps + 1)) * distance,
      behavior: "smooth",
    });
  };

  const reveal = (n: number) =>
    `transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
      step >= n ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
    }`;
  const gradient =
    "bg-linear-to-b from-logo from-35% to-[#7a878d] bg-clip-text text-transparent";

  return (
    <section
      ref={ref}
      data-scroll-hero
      style={{ height: `${100 + (steps + 1) * STEP_VH}svh` }}
      className="relative isolate bg-white motion-reduce:h-auto!"
    >
      <div className="sticky top-0 flex h-svh flex-col motion-reduce:static motion-reduce:h-auto motion-reduce:py-20">
        <FigureField className="absolute inset-0 -z-10 size-full" />
        <div className="container-page flex flex-1 items-center justify-center text-center motion-reduce:flex-col">
          {/* The visible lines stay centred as a group as each one appears. */}
          <div
            ref={groupRef}
            className="relative w-full transition-transform duration-700 ease-out motion-reduce:static"
          >
            <h1 className="font-wordmark text-3xl leading-[1.1] font-normal tracking-[-0.03em] sm:text-display">
              {/* Shimmers on load; stops (plain gradient) from the first scroll. */}
              {step === 0 ? (
                <ShimmerText
                  text={name}
                  className="bg-[linear-gradient(110deg,var(--color-logo)_35%,#6f7c82_50%,var(--color-logo)_65%)]"
                />
              ) : (
                <span className={gradient}>{name}</span>
              )}
              <span className="sr-only"> {descriptor}.</span>
            </h1>
            <div
              ref={belowRef}
              className="absolute inset-x-0 top-full motion-reduce:static"
            >
              <p
                aria-hidden="true"
                className={`text-3xl leading-[1.1] tracking-[-0.03em] sm:text-display ${gradient} ${reveal(1)}`}
              >
                {descriptor}.
              </p>
              {tagline && (
                <p
                  className={`mt-6 flex flex-wrap items-center justify-center gap-3 font-wordmark text-sm tracking-[0.08em] text-teal-deep uppercase sm:text-base ${reveal(2)}`}
                >
                  {tagline}
                </p>
              )}
              {copy && (
                <p
                  className={`mx-auto mt-5 max-w-[48ch] text-lg leading-relaxed text-slate md:text-xl ${reveal(steps)}`}
                >
                  {copy}
                </p>
              )}
            </div>
          </div>
        </div>

        <Button
          type="button"
          variant="briskPrimary"
          size="sm"
          onClick={next}
          tabIndex={step >= steps ? -1 : undefined}
          className={`absolute right-5 bottom-8 gap-1 rounded-full! bg-slate pr-2 pl-3 text-white ring-slate transition-opacity duration-300 motion-reduce:hidden sm:right-8 lg:right-10 ${
            step >= steps ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          Scroll
          <ChevronDown aria-hidden size={14} strokeWidth={1.75} />
        </Button>
      </div>
    </section>
  );
}
