import type { MetadataRoute } from "next";
import { activeCategories, getArticles } from "@/features/insights/insights";
import { getPage } from "@/features/pages/pages";
import { getPeople } from "@/features/people/people";
import { getServices } from "@/features/services/services";
import { env } from "@/lib/env";

/** Published pages only. Empty until the site is indexable and its domain is set. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!env.indexable || !env.siteUrl) return [];
  const base = env.siteUrl;
  const published = <T extends { status: string }>(items: T[]) =>
    items.filter((i) => i.status === "published");

  const paths = [
    "/",
    "/careers",
    "/contact",
    "/useful-links",
    ...(["about", "privacy", "disclaimer"] as const)
      .filter((s) => getPage(s)?.status === "published")
      .map((s) => `/${s}`),
    ...(getPage("about")?.status === "published"
      ? getPeople()
          .filter((p) => p.profilePage)
          .map((p) => `/about/${p.slug}`)
      : []),
    ...(published(getServices()).length ? ["/services"] : []),
    ...published(getServices()).map((s) => `/services/${s.slug}`),
    ...(published(getArticles()).length ? ["/insights"] : []),
    ...activeCategories().map((c) => `/insights/category/${c.slug}`),
  ];

  return [
    ...paths.map((p) => ({ url: `${base}${p}` })),
    ...published(getArticles()).map((a) => ({
      url: `${base}/insights/${a.slug}`,
      lastModified: a.lastReviewedAt ?? a.publishedAt ?? undefined,
    })),
  ];
}
