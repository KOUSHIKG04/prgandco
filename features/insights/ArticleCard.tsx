import Link from "next/link";
import { DraftBadge } from "@/components/DraftBadge";
import { formatDate } from "@/lib/format";
import { categoryLabel, type Article } from "./insights";

/** One article as a card in the article list (no rules above or below). */
export function ArticleCard({
  article,
  headingLevel = 2,
}: {
  article: Article;
  headingLevel?: 2 | 3;
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article
      className={`group relative grid gap-3 rounded-card bg-mist px-5 py-4 shadow-card transition-colors hover:bg-teal-soft md:gap-8 md:px-6 md:py-5 ${
        article.coverImage
          ? "md:grid-cols-[11rem_1fr_10rem]"
          : "md:grid-cols-[11rem_1fr]"
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate md:flex-col md:items-start">
        {article.publishedAt ? (
          <time dateTime={article.publishedAt.toISOString()}>
            {formatDate(article.publishedAt)}
          </time>
        ) : (
          <span>Not yet dated</span>
        )}
        <span className="text-teal-deep">
          {categoryLabel(article.category)}
        </span>
      </div>
      <div className="min-w-0">
        {article.status === "draft" && <DraftBadge className="mb-3" />}
        <Heading className="text-xl leading-snug md:text-lead">
          <Link
            href={`/insights/${article.slug}`}
            className="after:absolute after:inset-0"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="mt-1 max-w-[65ch] truncate leading-relaxed text-slate">
          {article.summary}
        </p>
      </div>
      {article.coverImage && (
        // Decorative here: the title next to it names the article.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.coverImage}
          alt=""
          loading="lazy"
          className="hidden aspect-[16/10] w-full self-center rounded-card object-cover md:block"
        />
      )}
    </article>
  );
}
