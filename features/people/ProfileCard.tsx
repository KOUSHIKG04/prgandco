import type { ReactNode } from "react";
import Link from "next/link";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import type { Person } from "./people";

/**
 * Profile card (owner's request, 14 Dec 2026). Without a photo, the person's
 * initials on a dark panel take its place.
 * - "overlay" (home page Founder section): name, designation and LinkedIn on a dark fade at
 *   the foot of the photo.
 * - "below" (About page): the photo alone in the card, 208 px wide, with the
 *   name and designation as text below it, centred (no LinkedIn).
 * With `href`, the whole card is a link (the LinkedIn icon stays its own
 * link). `nameSlot` replaces the name, e.g. with a pop-up trigger.
 */
export function ProfileCard({
  person,
  href,
  variant = "overlay",
  className = "",
  nameSlot,
}: {
  person: Person;
  href?: string;
  nameSlot?: ReactNode;
  variant?: "overlay" | "below";
  className?: string;
}) {
  const name = href ? (
    <Link
      href={href}
      className={`block text-lg font-semibold outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:ring-2 ${
        variant === "below"
          ? "text-charcoal focus-visible:after:ring-teal-deep"
          : "text-white focus-visible:after:ring-white focus-visible:after:ring-inset"
      }`}
    >
      {person.name}
    </Link>
  ) : (
    <span
      className={`block text-lg font-semibold ${variant === "below" ? "text-charcoal" : "text-white"}`}
    >
      {person.name}
    </span>
  );

  const linkedin = person.linkedin && (
    <a
      href={person.linkedin}
      rel="noopener noreferrer"
      target="_blank"
      className="relative z-10 shrink-0 rounded-btn text-white transition-opacity outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white"
    >
      <LinkedInIcon className="size-7" />
      <span className="sr-only">
        LinkedIn profile of {person.name} (opens in a new tab)
      </span>
    </a>
  );

  if (variant === "below") {
    return (
      <figure className={`group relative w-52 max-w-full ${className}`}>
        <div className="overflow-hidden rounded-card shadow-card ring-1 ring-rule">
          <Photo person={person} zoom={Boolean(href || nameSlot)} eager />
        </div>
        <figcaption className="mt-4 text-center">
          {nameSlot ?? name}
          <span className="mt-0.5 block text-sm text-slate">{person.role}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={`group relative w-full overflow-hidden rounded-card shadow-card ring-1 ring-rule ${className}`}
    >
      <Photo person={person} zoom={Boolean(href)} full />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-logo/90 via-logo/50 to-transparent px-5 pt-16 pb-4">
        <span>
          {name}
          <span className="mt-0.5 block text-sm text-white/80">
            {person.role}
          </span>
        </span>
        {linkedin}
      </figcaption>
    </figure>
  );
}

function Photo({
  person,
  zoom,
  full = false,
  eager = false,
}: {
  person: Person;
  zoom: boolean;
  /** Load at once with high priority (the Leadership team page cards). */
  eager?: boolean;
  /** Home page Founder section: the uncropped photo, at its own shape, when
   * there is one, trimmed a little at the top and foot (3:4; owner's
   * request, 17 Dec 2026). */
  full?: boolean;
}) {
  if (!person.photo) {
    return (
      <div
        aria-hidden="true"
        className="grid aspect-[4/5] w-full place-items-center bg-ink-glow"
      >
        <span className="font-wordmark text-display text-white">
          {initials(person.name)}
        </span>
      </div>
    );
  }
  const uncropped = full && person.photoFull;
  return (
    // Plain <img>: photos are already sized (720 × 900; the full photo is
    // 720 px wide at its own height, 720 × 1181).
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={(uncropped ? person.photoFull : person.photo) ?? undefined}
      alt={person.photoAlt ?? ""}
      width={720}
      height={uncropped ? 1181 : 900}
      // Photo cards on the Leadership team page are the page's content:
      // fetched first. Elsewhere (the home page Founder section, further
      // down) they load as they come near the screen.
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={`${uncropped ? "aspect-[3/4]" : "aspect-[4/5]"} w-full bg-mist object-cover ${zoom ? "transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" : ""}`}
    />
  );
}

/** "Pratheek RG" → "PR": stands in for a photo the firm has not supplied. */
function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
