import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CaIndiaMark } from "@/components/CaIndiaMark";
import { site } from "@/config/site";
import { PrincipleRotator } from "./PrincipleRotator";

/** The owner's hand-drawn doodles (design/doodles), spread across the top of the firm tile. */
const DOODLES = [
  { src: "/doodles/checklist.svg", tilt: "-rotate-6" },
  { src: "/doodles/calculator.svg", tilt: "mt-4 rotate-3" },
  { src: "/doodles/audit-stamp.svg", tilt: "mt-6 rotate-6" },
  { src: "/doodles/pie-chart.svg", tilt: "-rotate-3" },
  { src: "/doodles/coins.svg", tilt: "mt-5 rotate-3" },
];

/** Portal chips in reading order: ICAI, GST, MCA, then Income Tax beside CBIC. */
const CHIP_ORDER = ["ICAI", "GST", "MCA", "Income Tax", "CBIC"];
const portalChips = [...site.usefulLinks].sort((a, b) => {
  const rank = (s: string) =>
    CHIP_ORDER.includes(s) ? CHIP_ORDER.indexOf(s) : CHIP_ORDER.length;
  return rank(a.short) - rank(b.short);
});

/**
 * Home-page bento: the firm (hero), the philosophy's question and principles
 * (from the approved About text), the ICAI standards (statement) and the
 * official portals (collection). Only confirmed firm facts; no claims or figures about
 * clients or results. Each tile says one thing once.
 */
export function FirmBento() {
  return (
    <section
      aria-labelledby="home-firm"
      className="container-page pb-20 md:pb-28"
    >
      <h2 id="home-firm" className="mb-8 text-h3 leading-tight md:text-h2">
        Our practice
      </h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Hero: the firm */}
        <div className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-card bg-mist p-7 shadow-card md:col-span-2 md:p-9">
          <div
            aria-hidden="true"
            className="mb-auto flex items-start justify-between gap-2 pb-6"
          >
            {DOODLES.map((d) => (
              <span
                key={d.src}
                className={`doodle-tile size-14 p-2 sm:size-20 sm:p-2.5 md:size-24 md:p-3 ${d.tilt}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.src} alt="" className="max-h-full w-auto" />
              </span>
            ))}
          </div>
          <p className="relative text-lg leading-snug md:text-xl">
            <span className="text-ink">A Chartered Accountancy practice</span>{" "}
            <span className="text-slate">
              providing professional services in accordance with applicable
              statutory and ethical requirements.
            </span>
          </p>
        </div>

        {/* Philosophy: the question (wording from content/pages/about.md) */}
        <Link
          href="/about"
          className="group flex min-h-64 flex-col justify-between gap-6 rounded-card bg-linear-to-b from-ink-soft to-ink to-60% p-7 shadow-card md:p-9"
        >
          <p className="text-lg leading-snug text-white md:text-xl">
            Everything we do begins with a simple question
          </p>
          <p className="font-wordmark text-display leading-none text-teal">
            Why?
          </p>
          <p className="flex items-center gap-2 text-sm text-teal">
            Our philosophy
            <ChevronRight
              aria-hidden
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </p>
        </Link>

        {/* Philosophy: the principles (wording from content/pages/about.md) */}
        <div className="relative isolate flex min-h-64 flex-col justify-between gap-8 overflow-hidden rounded-card bg-mist p-7 shadow-card md:p-9">
          {/* CA India mark as a large faded background (needs the firm's approval) */}
          <CaIndiaMark
            decorative
            className="pointer-events-none absolute -right-8 -bottom-14 -z-10 w-56 -rotate-12 opacity-[0.07]"
          />
          <p className="text-lg leading-snug md:text-xl">
            <span className="block font-semibold text-ink">The principles</span>
            <span className="block text-slate">that guide our practice.</span>
          </p>
          <PrincipleRotator />
        </div>

        {/* Statement: the standards */}
        <div className="relative isolate flex min-h-64 flex-col justify-between gap-8 overflow-hidden rounded-card border border-rule bg-white p-7 shadow-card md:p-9">
          {/* Scales doodle on a raised tile, and a large faded copy behind */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/doodles/scales.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -bottom-8 -z-10 w-48 -rotate-12 opacity-[0.12]"
          />
          <span className="doodle-tile size-16 p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/doodles/scales.svg"
              alt=""
              className="max-h-full w-auto"
            />
          </span>
          <p className="text-lg leading-snug text-ink md:text-xl">
            Work follows the Code of Ethics and the Standards issued by the
            Institute of Chartered Accountants of India.
          </p>
        </div>

        {/* Collection: official portals */}
        {site.usefulLinks.length > 0 && (
          <div className="relative isolate flex min-h-64 flex-col justify-between gap-8 overflow-hidden rounded-card bg-mist p-7 shadow-card md:p-9">
            {/* Large faded GST emblem behind (same file as the GST chip) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/portals/gst-emblem.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -right-6 -z-10 w-40 opacity-[0.07]"
            />
            <p className="text-xl leading-snug">
              <span className="block font-semibold text-ink">
                Official portals.
              </span>
              <span className="block text-slate">Where filings are made.</span>
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {portalChips.map((l) => (
                <li key={l.url} className="flex-auto">
                  <span className="portal-chip flex h-10 w-full items-center justify-center gap-2 rounded-btn px-3 text-sm font-medium whitespace-nowrap text-ink">
                    {l.logo &&
                      (l.logo.crop ? (
                        <span className="relative size-5 shrink-0 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={l.logo.src}
                            alt=""
                            className="absolute max-w-none"
                            style={{
                              width: `${(l.logo.crop.width / l.logo.crop.size) * 100}%`,
                              left: `${(-l.logo.crop.x / l.logo.crop.size) * 100}%`,
                              top: `${(-l.logo.crop.y / l.logo.crop.size) * 100}%`,
                            }}
                          />
                        </span>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={l.logo.src}
                          alt=""
                          className="h-5 w-auto shrink-0"
                        />
                      ))}
                    {l.short}
                    <span className="sr-only">: {l.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
