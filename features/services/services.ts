import { z } from "zod";
import { isVisible, loadCollection, statusSchema } from "@/lib/content";

export const serviceSchema = z.object({
  title: z.string(),
  summary: z.string(),
  /** Position in the directory (ascending). */
  order: z.number().int(),
  status: statusSchema,
  scope: z.array(z.string()).min(1),
  deliverables: z.array(z.string()).default([]),
  seo: z
    .object({
      // Keystatic saves an emptied text field as "".
      description: z.preprocess(
        (v) => (v === "" || v === null ? undefined : v),
        z.string().optional(),
      ),
    })
    .default({}),
});

export type Service = ReturnType<typeof getServices>[number];

export function getServices(showDrafts?: boolean) {
  return loadCollection("services", serviceSchema)
    .filter((s) => isVisible(s.status, showDrafts))
    .sort((a, b) => a.order - b.order);
}

export function getService(slug: string) {
  return getServices().find((s) => s.slug === slug) ?? null;
}

/** Shown on the directory and every service page. */
export const independenceNote =
  "All engagements are subject to applicable professional eligibility, independence requirements and statutory provisions.";
