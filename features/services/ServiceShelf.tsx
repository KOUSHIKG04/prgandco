"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import type { Service } from "./services";

/**
 * Services as books on a shelf: one spine per practice area, the title set
 * vertically, each spine a different height, colour and pattern. Pointing at
 * a spine, moving focus onto it or pressing it lifts it, and the note under
 * the shelf shows that area's summary, scope and a link to its page.
 * Our own take on the "bookshelf" idea (shadcn.io's about-book-shelf block,
 * whose code was not used), drawn as plain cloth hardbacks. Trial for comparison with
 * the accordion above it (owner's request, 16 Dec 2026). Built as tabs: the
 * spines are the tab list, the notes are tab panels, and every panel stays in
 * the HTML (inactive ones hidden), so the content is all in the page.
 */

const HEIGHTS = [21, 19, 22.5, 20, 23, 19.5, 21.5]; // rem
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
    <div>
      {/* The shelf: scrolls sideways when narrower than the spines. */}
      <div className="overflow-x-auto rounded-card bg-mist px-6 pt-10 shadow-card ring-1 ring-rule [scrollbar-width:thin]">
        <div
          role="tablist"
          aria-label="Areas of practice"
          aria-orientation="horizontal"
          className="mx-auto flex w-max items-end gap-2 border-b-[6px] border-ink px-2"
        >
          {services.map((s, i) => {
            const on = i === active;
            const style: CSSProperties = {
              height: `${HEIGHTS[i % HEIGHTS.length]}rem`,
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
                className={`relative flex w-[5.25rem] shrink-0 cursor-pointer justify-center overflow-hidden rounded-[4px] px-2 py-4 shadow-[2px_0_4px_rgb(0_0_0/0.25)] outline-none transition-transform duration-300 ease-out focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-mist motion-reduce:transition-none ${on ? "-translate-y-4" : "hover:-translate-y-1"}`}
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
                <span className="my-6 text-left text-ui leading-snug font-semibold tracking-[0.01em] text-[#f3ead7] [writing-mode:vertical-rl]">
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* The note under the shelf. */}
      {services.map((s, i) => (
        <div
          key={s.slug}
          role="tabpanel"
          id={`shelf-panel-${s.slug}`}
          aria-labelledby={`shelf-tab-${s.slug}`}
          hidden={i !== active}
          className="mt-8"
        >
          <h3 className="text-h3 leading-tight">{s.title}</h3>
          <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-slate">
            {s.summary}
          </p>
          <ul className="mt-5 grid gap-x-8 gap-y-2 text-ui text-charcoal sm:grid-cols-2">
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
          <Link
            href={`/services/${s.slug}`}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "mt-6",
            })}
          >
            View {s.title}
            <ChevronRight aria-hidden className="size-4" />
          </Link>
        </div>
      ))}
    </div>
  );
}
