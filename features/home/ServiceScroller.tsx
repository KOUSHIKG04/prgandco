"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export type ServiceCard = { slug: string; title: string; summary: string };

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
 * On desktop (fine pointer, motion allowed) the section pins while the page
 * scrolls and the cards move sideways; once the last card is in view the page
 * moves on to the next section. Elsewhere it is a normal swipeable row.
 */
export function ServiceScroller({
  services,
  header,
}: {
  services: ServiceCard[];
  header?: ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  // Horizontal distance to travel while pinned; 0 = not pinned.
  const [distance, setDistance] = useState(0);
  const pinned = distance > 0;

  // Decide whether to pin, and how far the row travels.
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

  // While pinned, page scroll drives the row.
  useEffect(() => {
    if (!pinned) return;
    const onPageScroll = () => {
      const outer = outerRef.current;
      const track = trackRef.current;
      if (!outer || !track) return;
      const p = Math.min(
        1,
        Math.max(0, -outer.getBoundingClientRect().top / distance),
      );
      track.scrollLeft = p * distance;
    };
    onPageScroll();
    window.addEventListener("scroll", onPageScroll, { passive: true });
    return () => window.removeEventListener("scroll", onPageScroll);
  }, [pinned, distance]);

  return (
    <div
      ref={outerRef}
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned ? "sticky top-0 flex h-svh flex-col justify-center" : undefined
        }
      >
        {header}
        <ul
          ref={trackRef}
          className={`-mx-5 flex ${pinned ? "" : "snap-x snap-mandatory"} scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-px-8 lg:scroll-px-10 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10 [&::-webkit-scrollbar]:hidden`}
        >
          {services.map((s) => {
            const doodle = `/doodles/${doodles[s.slug] ?? "calculator"}.svg`;
            return (
              <li
                key={s.slug}
                className="w-[17.5rem] shrink-0 snap-start sm:w-[20rem]"
              >
                <Link
                  href={`/services/${s.slug}`}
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
                    <span className="grid size-9 place-items-center rounded-btn bg-white text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ChevronRight aria-hidden size={18} strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="mt-12 text-xl font-normal text-ink">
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
