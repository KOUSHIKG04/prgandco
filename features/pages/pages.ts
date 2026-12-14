import { z } from "zod";
import { isVisible, loadCollection, statusSchema } from "@/lib/content";

/** Standalone text pages: about, privacy, disclaimer. */
const pageSchema = z.object({
  title: z.string(),
  description: z.string(),
  status: statusSchema,
  /** Keystatic saves an emptied date as "" and cannot read null. */
  lastUpdated: z.preprocess(
    (v) => (v === "" ? null : v),
    z.coerce.date().nullable().default(null),
  ),
});

export type PageSlug = "about" | "privacy" | "disclaimer";

export function getPage(slug: PageSlug) {
  const page = loadCollection("pages", pageSchema).find((p) => p.slug === slug);
  return page && isVisible(page.status) ? page : null;
}
