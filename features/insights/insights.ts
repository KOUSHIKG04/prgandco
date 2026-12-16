import { z } from "zod";
import { isVisible, loadCollection, statusSchema } from "@/lib/content";

import { categories, type CategorySlug } from "./categories";

export { categories, type CategorySlug };

const categorySlugs = categories.map((c) => c.slug) as [
  CategorySlug,
  ...CategorySlug[],
];

/** Keystatic saves an emptied text field as "". */
const optionalText = z.preprocess(
  (v) => (v === "" ? null : v),
  z.string().nullable().default(null),
);
const optionalDate = z.preprocess(
  (v) => (v === "" ? null : v),
  z.coerce.date().nullable().default(null),
);
const seoText = z.preprocess(
  (v) => (v === "" || v === null ? undefined : v),
  z.string().optional(),
);

export const articleSchema = z
  .object({
    title: z.string().min(5),
    summary: z.string().min(10),
    category: z.enum(categorySlugs),
    status: statusSchema,
    /** Approved author name. Required before publishing. */
    author: optionalText,
    publishedAt: optionalDate,
    lastReviewedAt: optionalDate,
    /** e.g. "FY 2025-26 / AY 2026-27" where the content is year-specific. */
    applicableYear: optionalText,
    /** Public path of the cover photo, e.g. /images/insights/…; optional. */
    coverImage: optionalText,
    /** Alt text for the cover photo; the title is used when it is empty. */
    coverImageAlt: optionalText,
    /** Link to a LinkedIn post that summarises the article; optional. */
    linkedinPost: optionalText,
    references: z
      .array(z.object({ label: z.string(), url: z.url() }))
      .default([]),
    seo: z.object({ title: seoText, description: seoText }).default({}),
  })
  .superRefine((a, ctx) => {
    if (
      a.linkedinPost &&
      !/^https:\/\/(www\.)?linkedin\.com\/|^https:\/\/lnkd\.in\//.test(
        a.linkedinPost,
      )
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["linkedinPost"],
        message: "linkedinPost must be an https://www.linkedin.com/ link",
      });
    }
    if (a.status !== "published") return;
    for (const field of ["author", "publishedAt"] as const) {
      if (!a[field]) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `${field} is required to publish`,
        });
      }
    }
  })
  /* A cover photo without a description takes the article's title as its
     alt text rather than stopping the build (owner's choice, 16 Dec 2026). */
  .transform((a) => ({
    ...a,
    /* A missing "Last reviewed on" takes the publication date rather than
       stopping the build, as for the cover description (16 Dec 2026). */
    lastReviewedAt: a.lastReviewedAt ?? a.publishedAt,
    coverImageAlt: a.coverImage
      ? (a.coverImageAlt ?? a.title)
      : a.coverImageAlt,
  }));

export type Article = ReturnType<typeof loadArticles>[number];

function loadArticles() {
  return loadCollection("insights", articleSchema);
}

/** Visible articles, newest first (undated drafts last). */
export function getArticles(showDrafts?: boolean) {
  return loadArticles()
    .filter((a) => isVisible(a.status, showDrafts))
    .sort(
      (a, b) =>
        (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0),
    );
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
