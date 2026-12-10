import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import type { Service } from "./services";

/** Neutral directory of service areas: a ruled list, no promotional cards. */
export function ServiceDirectory({ services }: { services: Service[] }) {
  return (
    <ul className="grid border-t border-rule md:grid-cols-2 md:gap-x-12">
      {services.map((s) => (
        <li key={s.slug} className="group relative border-b border-rule py-7">
          {s.status === "draft" && <DraftBadge className="mb-3" />}
          <h2 className="flex items-start justify-between gap-4 text-xl leading-snug md:text-[1.375rem]">
            <Link
              href={`/services/${s.slug}`}
              className="decoration-gold underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {s.title}
            </Link>
            <ArrowRight
              aria-hidden
              size={18}
              strokeWidth={1.5}
              className="mt-1.5 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1"
            />
          </h2>
          <p className="mt-2 max-w-[56ch] leading-relaxed text-slate">{s.summary}</p>
        </li>
      ))}
    </ul>
  );
}
