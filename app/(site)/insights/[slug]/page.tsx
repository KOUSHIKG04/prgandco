import Link from "next/link";
import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import {
  categoryLabel,
  getArticle,
  getArticles,
} from "@/features/insights/insights";
import { renderMarkdown } from "@/lib/content";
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
    article.publishedAt && {
      label: "Published",
      value: formatDate(article.publishedAt),
    },
    article.lastReviewedAt && {
      label: "Last reviewed",
      value: formatDate(article.lastReviewedAt),
    },
    article.applicableYear && {
      label: "Applicable to",
      value: article.applicableYear,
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
      <div className="grid gap-14 lg:grid-cols-[1fr_16rem]">
        <article>
          {article.coverImage && (
            // Plain <img>: the photos are already sized in the editor, and the
            // Cloudflare build has no image optimiser.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.coverImage}
              alt={article.coverImageAlt ?? ""}
              className="mb-10 aspect-[16/9] w-full max-w-[68ch] rounded-card bg-mist object-cover text-[1.0625rem]"
            />
          )}
          <div
            className="prose-firm"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(article.body) }}
          />

          {article.references.length > 0 && (
            <section
              aria-labelledby="references"
              className="mt-14 max-w-[68ch] border-t border-rule pt-8"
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

          <p className="mt-14 max-w-[68ch] border-t border-rule pt-6 text-sm leading-relaxed text-slate">
            This article is for general information and education only and is
            not professional advice. The law may have changed since the date of
            last review.{" "}
            <Link href="/insights" className="link">
              Back to all insights
            </Link>
          </p>
        </article>

        {meta.length > 0 && (
          <dl
            aria-label="Article details"
            className="self-start border-t border-teal pt-6 text-sm"
          >
            {meta.map((m) => (
              <div key={m.label} className="mb-4">
                <dt className="text-slate">{m.label}</dt>
                <dd className="mt-0.5 text-charcoal">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </PageLayout>
  );
}
