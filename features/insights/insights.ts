import { z } from "zod";
import { isVisible, loadCollection, statusSchema } from "@/lib/content";

export const categories = [
  { slug: "audit-assurance", label: "Audit & Assurance" },
  { slug: "internal-audit-risk", label: "Internal Audit & Risk" },
  { slug: "taxation-gst", label: "Taxation & GST" },
  { slug: "corporate-llp", label: "Corporate & LLP" },
  { slug: "business-advisory", label: "Business Advisory" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

const categorySlugs = categories.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

export const articleSchema = z
  .object({
    title: z.string().min(5),
    summary: z.string().min(10),
    category: z.enum(categorySlugs),
    status: statusSchema,
    /** Approved author name. Required before publishing. */
    author: z.string().nullable().default(null),
    publishedAt: z.coerce.date().nullable().default(null),
    lastReviewedAt: z.coerce.date().nullable().default(null),
    /** e.g. "FY 2025-26 / AY 2026-27" where the content is year-specific. */
    applicableYear: z.string().nullable().default(null),
    references: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    seo: z
      .object({ title: z.string().optional(), description: z.string().optional() })
      .default({}),
  })
  .superRefine((a, ctx) => {
    if (a.status !== "published") return;
    for (const field of ["author", "publishedAt", "lastReviewedAt"] as const) {
      if (!a[field]) {
        ctx.addIssue({ code: "custom", path: [field], message: `${field} is required to publish` });
      }
    }
  });

export type Article = ReturnType<typeof loadArticles>[number];

function loadArticles() {
  return loadCollection("insights", articleSchema);
}

/** Visible articles, newest first (undated drafts last). */
export function getArticles(showDrafts?: boolean) {
  return loadArticles()
    .filter((a) => isVisible(a.status, showDrafts))
    .sort((a, b) => (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0));
}

export function getArticle(slug: string) {
  return getArticles().find((a) => a.slug === slug) ?? null;
}

export function categoryLabel(slug: CategorySlug) {
  return categories.find((c) => c.slug === slug)!.label;
}

/** Categories that have at least one visible article. */
export function activeCategories() {
  const used = new Set(getArticles().map((a) => a.category));
  return categories.filter((c) => used.has(c.slug));
}
