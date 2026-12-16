"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import type { Service } from "./services";

/**
 * Services as a row of books that turn to show their cover: each closed book
 * shows its spine; pressing one (or moving along with the arrow keys) slides
 * it out and turns it in 3D so its front cover faces the reader, with the
 * area's title and summary on it. The scope and a link sit under the shelf.
 * Our own build after beUI's "Bookshelf" (beui.dev/components/motion/bookshelf;
 * its code was not used). Third trial on the Services page, for the owner to
 * compare (16 Dec 2026). Tabs pattern: every panel stays in the HTML.
 *
 * The 3D: each book is a box. The spine is its front face; the cover is its
 * left face, built as a panel W wide turned -90° about its right edge, so it
 * runs from the spine back into the page, facing left. Opening turns the box
 * +90° about its left edge (and shifts it W right), which brings the cover to
 * the front; the book's slot widens from the spine width to W at the same time.
 */

const H = 320; // book height, px
const W = Math.round(H * 0.68); // cover width
/** Plain cloth colours; `ink` is the lettering colour for each. */
const BOOKS = [
  { bg: "#5b6248", ink: "#f3ead7", t: 60 }, // olive
  { bg: "#2f3a4a", ink: "#f3ead7", t: 56 }, // slate blue
  { bg: "#a8432e", ink: "#fbf3e6", t: 62 }, // rust
  { bg: "#e3d7b8", ink: "#2b3338", t: 66 }, // cream
  { bg: "#1f4e79", ink: "#f3ead7", t: 60 }, // blue
  { bg: "#3f6b4f", ink: "#f3ead7", t: 58 }, // green
  { bg: "#d9a93f", ink: "#2b3338", t: 64 }, // mustard
];

export function ServiceBookTurn({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (e: KeyboardEvent, i: number) => {
    const last = services.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowDown: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    };
    const next = keys[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className="overflow-x-auto rounded-card bg-mist px-6 pt-12 pb-0 shadow-card ring-1 ring-rule [scrollbar-width:thin]">
        <div
          role="tablist"
          aria-label="Areas of practice"
          className="mx-auto flex w-max items-end gap-[3px] border-b-[6px] border-ink px-2"
        >
          {services.map((s, i) => {
            const on = i === active;
            const b = BOOKS[i % BOOKS.length];
            return (
              <button
                key={s.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`turn-tab-${s.slug}`}
                aria-selected={on}
                aria-controls={`turn-panel-${s.slug}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => move(e, i)}
                style={{
                  width: on ? W : b.t,
                  height: H,
                  perspective: 1400,
                  color: b.ink,
                }}
                className={`relative shrink-0 cursor-pointer outline-none transition-[width,margin] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 focus-visible:ring-offset-mist motion-reduce:transition-none ${on ? "mx-4" : "hover:-translate-y-1.5"}`}
              >
                {/* The box: spine in front, cover on its left side. */}
                <span
                  aria-hidden="true"
                  style={{
                    width: b.t,
                    transformStyle: "preserve-3d",
                    transformOrigin: "left center",
                    transform: on
                      ? `translateX(${W}px) rotateY(90deg)`
                      : "none",
                  }}
                  className="absolute inset-y-0 left-0 block transition-transform duration-500 ease-out motion-reduce:transition-none"
                >
                  {/* Spine */}
                  <span
                    style={{
                      background: `linear-gradient(90deg, rgb(0 0 0 / 0.28), rgb(255 255 255 / 0.10) 22%, rgb(255 255 255 / 0.04) 50%, rgb(0 0 0 / 0.22)), ${b.bg}`,
                      backfaceVisibility: "hidden",
                    }}
                    className="absolute inset-0 flex flex-col items-center gap-3 overflow-hidden rounded-[3px] px-1.5 pt-4 pb-5 shadow-[1px_0_2px_rgb(0_0_0/0.25)]"
                  >
                    <span className="text-label leading-none font-medium opacity-75">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-left text-ui leading-snug font-semibold [writing-mode:vertical-rl]">
                      {s.title}
                    </span>
                  </span>
                  {/* Cover */}
                  <span
                    style={{
                      width: W,
                      left: -W,
                      background: `linear-gradient(90deg, rgb(0 0 0 / 0.08), transparent 6%), ${b.bg}`,
                      transformOrigin: "right center",
                      transform: "rotateY(-90deg)",
                      backfaceVisibility: "hidden",
                    }}
                    className="absolute inset-y-0 flex flex-col overflow-hidden rounded-r-[4px] rounded-l-[2px] p-5 text-left shadow-[4px_6px_14px_rgb(0_0_0/0.25)]"
                  >
                    <span className="text-label leading-none font-medium opacity-75">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-4 text-xl leading-tight font-semibold">
                      {s.title}
                    </span>
                    <span className="mt-3 text-label leading-snug opacity-85">
                      {s.summary}
                    </span>
                    <span className="mt-auto font-wordmark text-ui">
                      PRG &amp; Co.
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {services.map((s, i) => (
        <div
          key={s.slug}
          role="tabpanel"
          id={`turn-panel-${s.slug}`}
          aria-labelledby={`turn-tab-${s.slug}`}
          hidden={i !== active}
          className="mt-8"
        >
          <h3 className="text-h3 leading-tight">{s.title}</h3>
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
