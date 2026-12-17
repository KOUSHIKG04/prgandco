"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export type ServiceCard = { slug: string; title: string; summary: string };

/** Scroll, in px, the section is held still before the cards move. */
const STEP = 120;

/** Where the held section sits: centred on the screen, below the header. */
function stickyTop(sectionHeight: number) {
  return Math.max(96, (window.innerHeight - sectionHeight) / 2);
}

/** The owner's hand-drawn doodles (design/doodles), one per practice area. */
const doodles: Record<string, string> = {
  "audit-assurance": "audit-stamp",
  "internal-audit-risk": "review",
  "taxation-gst": "tax-document",
  "corporate-llp": "signature",
  "business-advisory": "growth",
  "accounting-mis": "ledger",
  "payroll-employment": "coins",
};

/**
 * Horizontally scrolling service cards.
 * On desktop (fine pointer, motion allowed) the section holds still in the
 * middle of the screen once it is fully in view; one scroll step later the
 * page scroll moves only the cards sideways, and after the last card the
 * page carries on (owner's request, 14 Dec 2026). Centred, not held at the
 * top, so tall monitors get no empty band below it. Elsewhere it is a normal
 * swipeable row.
 */
export function ServiceScroller({
  services,
  header,
}: {
  services: ServiceCard[];
  header?: ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  // Horizontal distance the row travels; 0 = page scroll does not drive it.
  const [distance, setDistance] = useState(0);
  const linked = distance > 0;

  // Decide whether page scroll drives the row, and how far it travels.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const mq = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const measure = () =>
      setDistance(mq.matches ? track.scrollWidth - track.clientWidth : 0);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, []);

  // Page scroll drives the row while the section is held: nothing for the
  // first STEP pixels (about one mouse-wheel notch), then the cards slide
  // from the first to the last.
  useEffect(() => {
    if (!linked) return;
    const onPageScroll = () => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      const track = trackRef.current;
      if (!outer || !inner || !track) return;
      const top = stickyTop(inner.offsetHeight);
      inner.style.top = `${top}px`;
      outer.style.height = `${inner.offsetHeight + distance + STEP}px`;
      const held = top - outer.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (held - STEP) / distance));
      track.scrollLeft = p * distance;
    };
    onPageScroll();
    window.addEventListener("scroll", onPageScroll, { passive: true });
    window.addEventListener("resize", onPageScroll);
    return () => {
      window.removeEventListener("scroll", onPageScroll);
      window.removeEventListener("resize", onPageScroll);
      if (outerRef.current) outerRef.current.style.height = "";
    };
  }, [linked, distance]);

  return (
    // While linked, the outer block is taller than the section by the
    // scroll it is held for (set below), and the section sticks inside it.
    <div ref={outerRef}>
      <div ref={innerRef} className={linked ? "sticky" : undefined}>
        {header}
        <ul
          ref={trackRef}
          className={`-mx-5 flex ${linked ? "" : "snap-x snap-mandatory"} scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-px-8 lg:scroll-px-10 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10 [&::-webkit-scrollbar]:hidden`}
        >
          {services.map((s) => {
            const doodle = `/doodles/${doodles[s.slug] ?? "calculator"}.svg`;
            return (
              <li
                key={s.slug}
                className="w-[17.5rem] shrink-0 snap-start sm:w-[20rem]"
              >
                <Link
                  href={`/services#${s.slug}`}
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-card bg-mist p-6 shadow-card transition-colors duration-300 hover:bg-teal-soft focus-visible:bg-teal-soft"
                >
                  {/* Large faded copy of the doodle as the card's background */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={doodle}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -bottom-8 -z-10 w-44 -rotate-12 opacity-[0.12] transition-opacity group-hover:opacity-[0.18] group-focus-visible:opacity-[0.18]"
                  />
                  <div className="flex items-start justify-between">
                    <span className="doodle-tile size-16 p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={doodle}
                        alt=""
                        aria-hidden="true"
                        className="max-h-full w-auto"
                      />
                    </span>
                    <span className="grid size-9 place-items-center rounded-btn bg-white text-charcoal opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ChevronRight aria-hidden size={18} strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="mt-12 text-xl font-normal text-charcoal">
                    {s.title}
                  </h3>
                  <p className="eyebrow mt-3 leading-relaxed text-slate">
                    {s.summary}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
