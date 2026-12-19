"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import type { Service } from "./services";

/**
 * Services as books on a shelf: one spine per practice area, the title set
 * vertically, each spine a different height and cloth colour. Pointing at
 * a spine, moving focus onto it or pressing it lifts it, and the note under
 * the shelf shows that area's summary and scope (no link button: owner's request, 17 Dec 2026; the pages are in the Services menu).
 * Our own take on the "bookshelf" idea (shadcn.io's about-book-shelf block,
 * whose code was not used), drawn as plain cloth hardbacks. Chosen by the
 * owner over the accordion and a turning-book version (16 Dec 2026). Tabs: the
 * spines are the tab list, the notes are tab panels, and every panel stays in
 * the HTML (inactive ones hidden), so the content is all in the page.
 */

/** Spine heights (rem). The first is the tallest so its long title fits
 * (owner's request, 17 Dec 2026); a spine also grows if its title needs more
 * room (minHeight), so the lettering never runs into the gold rules. */
const HEIGHTS = [19, 14.25, 13.5, 15.5, 14, 16, 13.5, 14.75];
/** Plain cloth-binding colours, like real hardbacks (owner's request, 16 Dec
 * 2026: "normal" book colours, no patterns). All dark enough for the cream
 * lettering (over 7:1). */
const COLOURS = [
  "#5c1d24", // oxblood
  "#1f2f4d", // navy
  "#24402f", // forest green
  "#4e3420", // brown
  "#0b4f4e", // deep teal
  "#3b2742", // plum
  "#2b3338", // charcoal
  "#5a4a1f", // olive
];
/** Light falling on a rounded spine: dark at both edges, a soft highlight
 * just left of centre. Laid over each colour. */
const ROUNDING =
  "linear-gradient(90deg, rgb(0 0 0 / 0.45) 0%, rgb(255 255 255 / 0.10) 16%, rgb(255 255 255 / 0.16) 30%, rgb(255 255 255 / 0.02) 55%, rgb(0 0 0 / 0.12) 80%, rgb(0 0 0 / 0.5) 100%)";
/** Gold tooling: two thin rules near the head and the foot of each spine. */
const GILT = "#c9a95c";

export function ServiceShelf({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const shelf = useRef<HTMLDivElement>(null);

  // Links to an area (the Services menu, the home page cards) are
  // "/services#<slug>": open that book and bring the shelf into view. The
  // separate service pages were removed (owner's request, 17 Dec 2026).
  useEffect(() => {
    const open = (slug: string) => {
      const i = services.findIndex((s) => s.slug === slug);
      if (i < 0) return;
      setActive(i);
      shelf.current?.scrollIntoView({ block: "center" });
    };
    const fromHash = () => open(decodeURIComponent(location.hash.slice(1)));
    // Next.js changes the hash of a link on this same page without a
    // "hashchange" event, so links to a book are also caught on click.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(
        "a[href^='/services#']",
      );
      if (a) open(decodeURIComponent(a.getAttribute("href")!.split("#")[1]));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
    };
  }, [services]);

  const move = (e: KeyboardEvent, i: number) => {
    const last = services.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? i === last
          ? 0
          : i + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? i === 0
            ? last
            : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    // Shelf on the left, the chosen area's details on the right, from 1280px
    // (owner's request, 17 Dec 2026); stacked on narrower screens. The text is
    // left-aligned everywhere, and on phones the spines are narrower so all
    // eight books fit without scrolling (owner's request, 19 Dec 2026).
    <div className="grid gap-10 xl:grid-cols-[auto_minmax(0,1fr)] xl:items-center xl:gap-14">
      {/* The shelf: scrolls sideways when narrower than the spines. */}
      <div
        ref={shelf}
        className="overflow-x-auto rounded-card bg-mist px-3 pt-10 sm:px-6 shadow-card ring-1 ring-rule [scrollbar-width:thin]"
      >
        <div
          role="tablist"
          aria-label="Areas of practice"
          aria-orientation="horizontal"
          className="mx-auto flex w-max items-end gap-0.5 border-b-[6px] border-ink px-1 sm:gap-1 sm:px-2"
        >
          {services.map((s, i) => {
            const on = i === active;
            const style: CSSProperties = {
              minHeight: `${HEIGHTS[i % HEIGHTS.length]}rem`,
              background: `${ROUNDING}, ${COLOURS[i % COLOURS.length]}`,
            };
            return (
              <button
                key={s.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`shelf-tab-${s.slug}`}
                aria-selected={on}
                aria-controls={`shelf-panel-${s.slug}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onKeyDown={(e) => move(e, i)}
                style={style}
                className={`relative flex w-8 shrink-0 cursor-pointer justify-center overflow-hidden rounded-[4px] px-1 py-8 sm:w-[3.875rem] sm:px-1.5 shadow-[2px_0_4px_rgb(0_0_0/0.25)] outline-none transition-transform duration-300 ease-out focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-mist motion-reduce:transition-none ${on ? "-translate-y-4" : "hover:-translate-y-1"}`}
              >
                {/* Gold rules at the head and the foot. */}
                {["top-3 border-y", "bottom-4 border-y"].map((pos) => (
                  <span
                    key={pos}
                    aria-hidden="true"
                    style={{ borderColor: GILT }}
                    className={`absolute inset-x-1.5 h-[5px] ${pos}`}
                  />
                ))}
                {/* Teal mark on the chosen spine. */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-1.5 bg-teal transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
                />
                <span className="text-left text-label leading-snug font-semibold tracking-[0.01em] text-[#f3ead7] [writing-mode:vertical-rl]">
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* The note beside (or under) the shelf. */}
      <div>
        {services.map((s, i) => (
          <div
            key={s.slug}
            role="tabpanel"
            id={`shelf-panel-${s.slug}`}
            aria-labelledby={`shelf-tab-${s.slug}`}
            hidden={i !== active}
            className="text-left"
          >
            {/* The points in one column, one below the other (owner's
              request, 17 Dec 2026). */}
            <h3 className="text-lead leading-tight font-medium xl:text-xl xl:whitespace-nowrap">
              {s.title}
            </h3>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-slate">
              {s.summary}
            </p>
            <ul className="mt-4 grid max-w-full gap-y-2 text-ui text-charcoal">
              {s.scope.map((item) => (
                <li key={item} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-teal-deep"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
