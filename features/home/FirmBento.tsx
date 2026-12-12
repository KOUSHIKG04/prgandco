import Link from "next/link";
import { ChevronRight, Scale } from "lucide-react";
import { CaIndiaMark } from "@/components/CaIndiaMark";
import { site } from "@/config/site";

/**
 * Home-page bento ("hero and strip"): the firm (hero), practice areas (stat),
 * the ICAI standards (statement), the registration (object) and the official
 * portals (collection). Only confirmed firm facts; no claims or figures about
 * clients or results. Each tile says one thing once.
 */
export function FirmBento({ practiceAreas }: { practiceAreas: number }) {
  return (
    <section
      aria-label="About the firm"
      className="container-page grid gap-4 pb-20 md:grid-cols-2 md:pb-28 lg:grid-cols-3"
    >
      {/* Hero: the firm */}
      <div className="relative isolate min-h-72 overflow-hidden rounded-card bg-mist p-7 md:col-span-2 md:p-9">
        {/* The CA India mark, large and dimmed, on the right of the tile. */}
        <CaIndiaMark
          tone="color"
          decorative
          className="pointer-events-none absolute top-1/2 right-5 -z-10 h-[62%] w-auto -translate-y-1/2 opacity-20 sm:h-[80%] md:right-8 md:h-[86%] md:opacity-30"
        />
        <p className="relative max-w-[24ch] text-lead leading-snug tracking-[-0.01em] md:text-h3">
          <span className="text-ink">
            A Chartered Accountancy practice in Bengaluru.
          </span>{" "}
          <span className="text-slate">
            {site.name} is a firm of Chartered Accountants in practice.
          </span>
        </p>
      </div>

      {/* Stat: practice areas */}
      {practiceAreas > 0 && (
        <Link
          href="/services"
          className="group flex min-h-72 flex-col justify-between rounded-card bg-ink p-7 text-white md:p-9"
        >
          <p className="text-lg text-white/70">Areas of practice</p>
          <p className="text-figure leading-none font-light tracking-[-0.04em] whitespace-nowrap tabular-nums">
            {practiceAreas}
          </p>
          <p className="flex items-center gap-2 text-sm text-teal">
            View all services
            <ChevronRight
              aria-hidden
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </p>
        </Link>
      )}

      {/* Statement: the standards */}
      <div className="flex min-h-64 flex-col justify-between gap-8 rounded-card border border-rule bg-white p-7 md:p-9">
        <Scale
          aria-hidden
          size={28}
          strokeWidth={1.25}
          className="text-teal-deep"
        />
        <p className="text-lg leading-snug text-ink md:text-xl">
          Work follows the Code of Ethics and the Standards issued by the
          Institute of Chartered Accountants of India.
        </p>
      </div>

      {/* Object: the registration card */}
      {site.frn && (
        <div className="relative isolate flex min-h-64 flex-col overflow-hidden rounded-card bg-teal-soft p-7 md:p-9">
          <p className="text-lg leading-snug">
            <span className="text-ink">Registered with ICAI.</span>{" "}
            <span className="text-slate">Firm registration number.</span>
          </p>
          <div className="mt-8 -mb-14 ml-auto w-[88%] -rotate-3 rounded-card border border-rule bg-white p-5 shadow-[0_12px_30px_rgba(27,35,40,0.10)]">
            <p className="eyebrow text-teal-deep">Firm Registration No.</p>
            <p className="mt-2 text-h3 leading-none tracking-[-0.02em] text-ink tabular-nums">
              {site.frn}
            </p>
            <div aria-hidden className="mt-5 flex gap-2">
              <span className="h-1.5 w-16 rounded-full bg-rule" />
              <span className="h-1.5 w-10 rounded-full bg-rule" />
            </div>
          </div>
        </div>
      )}

      {/* Collection: official portals */}
      {site.usefulLinks.length > 0 && (
        <div className="flex min-h-64 flex-col justify-between gap-8 rounded-card bg-mist p-7 md:p-9">
          <p className="text-lg leading-snug">
            <span className="text-ink">Official portals.</span>{" "}
            <span className="text-slate">Where filings are made.</span>
          </p>
          <ul className="flex flex-wrap gap-2">
            {site.usefulLinks.map((l) => (
              <li key={l.url}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center rounded-btn border border-rule bg-white px-3 text-sm text-ink transition-colors hover:border-teal-deep hover:text-teal-deep"
                >
                  {l.short}
                  <span className="sr-only">
                    : {l.label} (opens in a new tab)
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
