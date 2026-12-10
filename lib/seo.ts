import type { Metadata } from "next";
import { env } from "./env";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Force noindex for this page (e.g. drafts). */
  noindex?: boolean;
};

/** Factual per-page metadata. Canonical URLs only once SITE_URL is confirmed. */
export function pageMetadata({ title, description, path, noindex }: PageMeta): Metadata {
  const index = env.indexable && !noindex;
  return {
    title,
    description,
    alternates: env.siteUrl ? { canonical: path } : undefined,
    robots: { index, follow: index },
  };
}
