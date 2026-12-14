import { z } from "zod";
import { loadCollection } from "@/lib/content";

/** Keystatic saves an emptied text field as "". */
const optionalText = z.preprocess(
  (v) => (v === "" ? null : v),
  z.string().nullable().default(null),
);

/**
 * People at the firm: content/people/*.md (edited in Keystatic). The file name
 * is the web address (/about/<slug>) and the Markdown body is the profile.
 * Only profiles the firm has approved belong here.
 */
const personSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  /** Position in menus and lists (ascending). */
  order: z.number().int(),
  /** Name of the person's place in the About menu, e.g. "Partner" → "About the partner". */
  menuLabel: z.string().min(1),
  /** Section on the About page: "Founder" or "Leadership team". */
  group: z.enum(["founder", "leadership"]),
  /** Whether the person has a page of their own at /about/<slug>. */
  profilePage: z.boolean().default(false),
  qualifications: optionalText,
  /** ICAI membership number — publish only if the proprietor approves. */
  membershipNo: optionalText,
  /** Public LinkedIn profile. */
  linkedin: optionalText,
  /** Portrait supplied by the firm, e.g. /images/people/<slug>/photo.webp. */
  photo: optionalText,
  /** What the photo shows, for screen readers. */
  photoAlt: optionalText,
});

export type Person = ReturnType<typeof getPeople>[number];

export function getPeople() {
  return loadCollection("people", personSchema).sort(
    (a, b) => a.order - b.order,
  );
}

/** About page sections, in order, with the people in each. */
export const peopleGroups = [
  { id: "founder", title: "Founder" },
  { id: "leadership", title: "Leadership team" },
] as const;

/** Where a person's name links: their own page, or their About section. */
export function personHref(p: Person) {
  return p.profilePage ? `/about/${p.slug}` : `/about#people-${p.group}`;
}

/** People with a page of their own (/about/<slug>). */
export function getPerson(slug: string) {
  return getPeople().find((p) => p.slug === slug && p.profilePage) ?? null;
}
