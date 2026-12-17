import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import { personHref, type Person } from "./people";

/**
 * One person on the Leadership team page: the photo on the left (LinkedIn on
 * it, bottom right) and the name, designation and profile on the right;
 * stacked on phones. Replaced the pop-ups (owner's request, 16 Dec 2026).
 * For the person with the home page profile (the founder), a "More about the
 * founder" button at the right leads to that section.
 */
export function PersonRow({
  person: p,
  profileHtml,
}: {
  person: Person;
  profileHtml: string;
}) {
  const initials = p.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3);
  return (
    <article className="grid items-start gap-8 md:grid-cols-[16rem_minmax(0,1fr)] md:items-stretch md:gap-12">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden rounded-card bg-mist shadow-card ring-1 ring-rule md:mx-0">
        {p.photo ? (
          // Plain <img>: already sized (720 × 900) when added.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.photo}
            alt={p.photoAlt ?? ""}
            width={720}
            height={900}
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-ink-glow font-wordmark text-h2 text-white"
          >
            {initials}
          </span>
        )}
        {p.linkedin && (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-logo/60 to-transparent"
            />
            <a
              href={p.linkedin}
              rel="noopener noreferrer"
              target="_blank"
              className="absolute right-3 bottom-3 rounded-btn text-white transition-opacity outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white"
            >
              <LinkedInIcon className="size-8" />
              <span className="sr-only">
                LinkedIn profile of {p.name} (opens in a new tab)
              </span>
            </a>
          </>
        )}
      </div>
      {/* On desktop the column is as tall as the photo, so the founder's
          button sits at the bottom right, level with the photo's foot. */}
      <div className="md:flex md:flex-col">
        <h2 className="text-h3 leading-tight text-charcoal">
          {p.name}
        </h2>
        <p className="mt-1 text-base text-slate">{p.role}</p>
        <div
          lang="en"
          className="prose-firm prose-about prose-profile mt-5 max-w-none text-justify hyphens-auto [&>:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: profileHtml }}
        />
        {p.homeProfile && (
          <div className="mt-6 flex justify-end md:mt-auto md:pt-6">
            <Link
              href={personHref(p)}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              More about the founder
              <ChevronRight aria-hidden className="size-4" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
