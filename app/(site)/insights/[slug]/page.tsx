import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import { PageLayout } from "@/components/PageLayout";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import {
  categoryLabel,
  getArticle,
  getArticles,
} from "@/features/insights/insights";
import { openLinksInNewTab, renderMarkdown } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seo.title ?? article.title,
    description: article.seo.description ?? article.summary,
    path: `/insights/${article.slug}`,
    noindex: article.status !== "published",
  });
}

export default async function ArticlePage({
  params,
}: PageProps<"/insights/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const meta = [
    article.author && { label: "Author", value: article.author },
    article.applicableYear && {
      label: "Applicable to",
      value: article.applicableYear,
    },
    article.publishedAt && {
      label: "Published",
      value: formatDate(article.publishedAt),
    },
    article.lastReviewedAt && {
      label: "Last reviewed",
      value: formatDate(article.lastReviewedAt),
    },
  ].filter((m): m is { label: string; value: string } => Boolean(m));

  return (
    <PageLayout
      title={article.title}
      intro={article.summary}
      crumbs={[
        { label: "Insights", href: "/insights" },
        {
          label: categoryLabel(article.category),
          href: `/insights/category/${article.category}`,
        },
        { label: article.title },
      ]}
      draft={article.status === "draft"}
    >
      <div
        className={`grid gap-14 ${article.coverImage ? "lg:grid-cols-[minmax(0,1fr)_20rem]" : ""}`}
      >
        <article>
          <div
            lang="en"
            className="prose-firm max-w-none text-justify hyphens-auto"
            dangerouslySetInnerHTML={{
              __html: openLinksInNewTab(renderMarkdown(article.body)),
            }}
          />

          {article.references.length > 0 && (
            <section
              aria-labelledby="references"
              className="mt-14 border-t border-rule pt-8"
            >
              <h2 id="references" className="text-xl">
                Official references
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {article.references.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      className="link"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {r.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Article details side by side, with the LinkedIn link on the
              right, above the closing line (owner's request, 17 Dec 2026). */}
          {(meta.length > 0 || article.linkedinPost) && (
            <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
              {meta.length > 0 && (
                <dl
                  aria-label="Article details"
                  className="flex flex-wrap gap-x-10 gap-y-4 text-sm"
                >
                  {meta.map((m) => (
                    <div key={m.label}>
                      <dt className="text-slate">{m.label}</dt>
                      <dd className="mt-0.5 text-charcoal">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {article.linkedinPost && (
                <a
                  href={article.linkedinPost}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  <LinkedInIcon className="mr-2 size-4" />
                  Short summary on LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          )}

          <p className="mt-14 border-t border-rule pt-6 text-sm leading-relaxed text-slate">
            This article is for general information and education only and is
            not professional advice. The law may have changed since the date of
            last review.{" "}
            <Link href="/insights" className="link">
              Back to all insights
            </Link>
          </p>
        </article>

        {article.coverImage && (
          // The right-hand column holds the cover photo only (owner's request,
          // 17 Dec 2026; first on phones). Plain <img>: the photos are already
          // sized in the editor, and the Cloudflare build has no image
          // optimiser. Shown whole, at its own shape (no crop).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.coverImage}
            alt={article.coverImageAlt ?? ""}
            className="-order-1 mx-auto h-auto max-h-[80svh] w-auto max-w-full self-start rounded-card shadow-card ring-1 ring-rule lg:order-none"
          />
        )}
      </div>
    </PageLayout>
  );
}
