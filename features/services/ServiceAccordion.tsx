import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Service } from "./services";

/**
 * Services as a numbered accordion: one bordered row per practice area. Opening
 * a row shows its summary, the scope of work and a link to the full page. The
 * first area is open on load. On desktop the areas sit in two columns side by
 * side (first half left, second half right), so opening one row does not
 * stretch the row beside it.
 */
export function ServiceAccordion({ services }: { services: Service[] }) {
  const half = Math.ceil(services.length / 2);
  return (
    <Accordion
      defaultValue={[services[0]?.slug]}
      className="grid gap-3 overflow-visible rounded-none border-0 lg:grid-cols-2 lg:items-start"
    >
      {[services.slice(0, half), services.slice(half)].map((column, c) => (
        <div key={c} className="flex flex-col gap-3">
          {column.map((s, j) => {
            const i = c * half + j;
            return (
              <AccordionItem
                key={s.slug}
                value={s.slug}
                className="overflow-hidden rounded-card border border-rule bg-white shadow-card not-last:border-b data-open:bg-white"
              >
                <AccordionTrigger className="items-center px-5 py-4 text-base font-medium text-ink hover:bg-mist hover:no-underline aria-expanded:bg-mist md:px-6 md:text-lg">
                  <span className="flex flex-wrap items-center gap-3">
                    <span>
                      {i + 1}. {s.title}
                    </span>
                    {s.status === "draft" && <DraftBadge />}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-1 pt-5 pb-6 md:px-2">
                  <p className="max-w-[70ch] text-base leading-relaxed text-charcoal">
                    {s.summary}
                  </p>
                  <ul className="mt-4 grid list-disc gap-x-10 gap-y-2 pl-5 text-ui leading-relaxed text-charcoal marker:text-teal-deep sm:grid-cols-2 lg:grid-cols-1">
                    {s.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep no-underline! hover:text-ink"
                  >
                    More on {s.title}
                    <ChevronRight aria-hidden size={15} strokeWidth={1.75} />
                  </Link>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </div>
      ))}
    </Accordion>
  );
}
