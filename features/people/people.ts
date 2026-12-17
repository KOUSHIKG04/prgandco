import { z } from "zod";
import { loadCollection } from "@/lib/content";

/** Keystatic saves an emptied text field as "". */
const optionalText = z.preprocess(
  (v) => (v === "" ? null : v),
  z.string().nullable().default(null),
);

/**
 * People at the firm: content/people/*.md (edited in Keystatic). The file name
 * is the slug and the Markdown body is the profile.
 * Only profiles the firm has approved belong here.
 */
const personSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  /** Position in menus and lists (ascending). */
  order: z.number().int(),
  /** Name of the person's place in the About menu, e.g. "Founder" → "About the founder". */
  menuLabel: z.string().min(1),
  /** Section on the About page: "Founder" or "Leadership team". */
  group: z.enum(["founder", "leadership"]),
  /** Whether the photo and profile are shown on the home page (Founder
   * section). There are no separate profile pages (owner's request, 14 Dec 2026). */
  homeProfile: z.boolean().default(false),
  qualifications: optionalText,
  /** ICAI membership number — publish only if the proprietor approves. */
  membershipNo: optionalText,
  /** Public LinkedIn profile. */
  linkedin: optionalText,
  /** Portrait supplied by the firm, e.g. /images/people/<slug>/photo.webp. */
  photo: optionalText,
  /** What the photo shows, for screen readers. */
  photoAlt: optionalText,
  /** Uncropped photo for the home page Founder section (720 px wide, any height); falls back
   * to `photo`. Owner's request, 14 Dec 2026. */
  photoFull: optionalText,
  /** Shorter profile for the Leadership team page (Markdown; blank lines
   * between paragraphs). Falls back to the full profile. Owner's request,
   * 16 Dec 2026. */
  shortProfile: optionalText,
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

/** Where a person's menu item links: the home page Founder section, or the
 * Leadership team page. */
export function personHref(p: Person) {
  return p.homeProfile ? "/#founder" : "/about/leadership-team";
}
