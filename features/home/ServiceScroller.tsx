"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BOOK_COLOURS, CREAM, GILT } from "@/features/services/book-cloth";

export type ServiceCard = { slug: string; title: string; summary: string };

/** Scroll, in px, the section is held still before the cards move. */
const STEP = 120;

/** Where the held section sits: centred on the screen, below the header. */
function stickyTop(sectionHeight: number) {
  return Math.max(96, (window.innerHeight - sectionHeight) / 2);
}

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
          {services.map((s, i) => {
            const cloth = BOOK_COLOURS[i % BOOK_COLOURS.length];
            return (
              <li
                key={s.slug}
                className="w-[14rem] shrink-0 snap-start sm:w-[16rem]"
              >
                <Link
                  href={`/services#${s.slug}`}
                  style={{
                    backgroundColor: cloth,
                    // A little depth, like a cloth board: light from the top
                    // left, a bevel inside the edge and a soft drop shadow.
                    backgroundImage:
                      "linear-gradient(145deg, rgb(255 255 255 / 0.14), rgb(255 255 255 / 0) 45%, rgb(0 0 0 / 0.28))",
                    boxShadow:
                      "inset 0 1px 0 rgb(255 255 255 / 0.22), inset 0 -2px 0 rgb(0 0 0 / 0.25), inset 1px 0 0 rgb(255 255 255 / 0.08), 0 1px 2px rgb(0 0 0 / 0.12), 0 10px 24px -8px rgb(0 0 0 / 0.35)",
                  }}
                  className="group relative isolate flex h-full min-h-52 flex-col overflow-hidden rounded-card p-5"
                >
                  {/* In the cloth colour of the matching book on the Services
                      shelf, with two 45° gold stripes across the top-right
                      corner (owner's request, 19 Dec 2026). */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 size-12 origin-top-right transition-transform duration-500 ease-out group-hover:scale-150 group-focus-visible:scale-150 motion-reduce:transition-none"
                    style={{
                      backgroundImage: `linear-gradient(45deg, transparent 60%, ${GILT} 60% 63%, transparent 63% 71%, ${GILT} 71% 74%, transparent 74%)`,
                    }}
                  />
                  <h3
                    className="mt-auto pt-10 text-xl leading-snug font-normal"
                    style={{ color: CREAM }}
                  >
                    {s.title}
                  </h3>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
