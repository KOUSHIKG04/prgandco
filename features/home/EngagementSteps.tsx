import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import { site } from "@/config/site";
import { sceneBackground } from "@/components/scenes/Scene";

/** The owner's doodles (public/doodles), one per step. */
const STEP_DOODLES = ["review", "checklist", "signature"];

const ORDINALS = ["st", "nd", "rd"];

/*
 * "How an engagement begins": four simple cards in a row, after the owner's
 * reference (service cards with the title top left, a small dark mark top
 * right and the text at the bottom). One solid teal card links to Contact;
 * the three steps are light cards with a round "1st", "2nd", "3rd" badge
 * centred on the top-right corner (half outside the card).
 */
export function EngagementSteps() {
  return (
    <section
      aria-labelledby="home-steps"
      className="container-page pb-20 md:pb-28"
    >
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <h2 id="home-steps" className="text-h3 leading-tight md:text-h2">
          How an engagement begins
        </h2>
        {!site.engagementSteps.approved && <DraftBadge />}
      </div>

      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <li>
          <Link
            href="/contact"
            className="group relative isolate flex h-full min-h-52 flex-col overflow-hidden rounded-card p-6 text-ink shadow-card transition-transform duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5"
            style={sceneBackground}
          >
            <span className="text-xl leading-snug font-medium">
              Contact the office
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/doodles/advisor.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -bottom-6 -z-10 w-40 -rotate-12 opacity-[0.12]"
            />
            <span className="mt-auto flex items-center gap-2 pt-6 text-label leading-relaxed text-ink">
              Enquiries by email or phone
              <span
                aria-hidden="true"
                className="grid size-6 shrink-0 place-items-center rounded-btn bg-white text-teal-deep"
              >
                <ChevronRight
                  size={14}
                  strokeWidth={2}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </span>
          </Link>
        </li>
        {site.engagementSteps.items.map((step, i) => (
          <li key={step.title} className="relative">
            {/* Round badge centred on the top-right corner, half outside */}
            <span className="step-badge absolute -top-4 -right-2 z-10 flex size-8 items-center justify-center text-xs leading-none font-semibold text-white tabular-nums sm:-right-4">
              {i + 1}
              <sup className="ml-px text-[0.7em] font-medium text-white/80">
                {ORDINALS[i] ?? "th"}
              </sup>
            </span>
            <div className="relative isolate flex h-full min-h-52 flex-col overflow-hidden rounded-card bg-mist p-6 shadow-card">
              <h3 className="pr-4 text-xl leading-snug font-medium text-ink">
                {step.title}
              </h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/doodles/${STEP_DOODLES[i] ?? "checklist"}.svg`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -bottom-6 -z-10 w-40 -rotate-12 opacity-[0.12]"
              />
              <p className="mt-auto pt-6 text-label leading-relaxed text-slate">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
