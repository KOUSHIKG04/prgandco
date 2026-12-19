import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CaIndiaMark } from "@/components/CaIndiaMark";
import { PrincipleRotator } from "./PrincipleRotator";

/**
 * Home-page bento: the philosophy's question and principles (from the
 * approved About text). The firm, ICAI standards and official portals tiles
 * were removed at the owner's request (17 Dec 2026). No claims or figures
 * about clients or results.
 */
export function FirmBento() {
  return (
    <section
      aria-labelledby="home-firm"
      className="container-page pb-20 md:pb-28"
    >
      <h2 id="home-firm" className="mb-8 text-3xl leading-tight md:text-h2">
        Our practice
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {/* Philosophy: the principles (wording from content/pages/about.md) */}
        <div className="relative isolate flex min-h-64 flex-col justify-between gap-8 overflow-hidden rounded-card bg-mist p-7 shadow-card md:p-9">
          {/* CA India mark as a large faded background (needs the firm's approval) */}
          <CaIndiaMark
            decorative
            className="pointer-events-none absolute -right-8 -bottom-14 -z-10 w-56 -rotate-12 opacity-[0.07]"
          />
          <p className="text-lg leading-snug md:text-xl">
            <span className="block font-semibold text-charcoal">
              The principles
            </span>
            <span className="block text-slate">that guide our practice.</span>
          </p>
          <PrincipleRotator />
        </div>

        {/* Philosophy: the question (wording from content/pages/about.md) */}
        <Link
          href="/about"
          className="group flex min-h-64 flex-col justify-between gap-6 rounded-card bg-ink-glow p-7 shadow-card md:p-9"
        >
          <p className="text-lg leading-snug text-white md:text-xl">
            Everything we do begins with a simple question
          </p>
          <p className="font-wordmark text-display leading-none text-white">
            Why?
          </p>
          <p className="flex items-center gap-2 self-end text-sm text-white/80">
            Our philosophy
            <ChevronRight
              aria-hidden
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </p>
        </Link>
      </div>
    </section>
  );
}
