import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import { site } from "@/config/site";

/* "How an engagement begins": a contact card and three equal step cards. */
export function EngagementSteps() {
  return (
    <section
      aria-labelledby="home-steps"
      className="container-page pb-20 md:pb-28"
    >
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h2 id="home-steps" className="eyebrow text-slate">
          How an engagement begins
        </h2>
        {!site.engagementSteps.approved && <DraftBadge />}
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <li>
          <Link
            href="/contact"
            className="group flex h-full min-h-56 flex-col justify-between rounded-card bg-teal-soft p-6 transition-colors hover:bg-[#d5eae8]"
          >
            <ChevronRight
              aria-hidden
              size={30}
              strokeWidth={1}
              className="self-end text-ink transition-transform group-hover:translate-x-0.5"
            />
            <span className="text-lg text-ink">Contact the office</span>
          </Link>
        </li>
        {site.engagementSteps.items.map((step, i) => (
          <li
            key={step.title}
            className="flex flex-col rounded-card bg-mist p-6"
          >
            <span className="eyebrow text-teal-deep">Step {i + 1}</span>
            <h3 className="mt-2 text-lg font-normal text-ink">{step.title}</h3>
            <p className="mt-2 text-label leading-relaxed text-slate">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
