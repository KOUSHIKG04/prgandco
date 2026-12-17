import Link from "next/link";
import { DraftBadge } from "@/components/DraftBadge";
import { formatDate } from "@/lib/format";
import { categoryLabel, type Article } from "./insights";

/**
 * Article cards after rogo.com/blog (owner's request, 17 Dec 2026): no box,
 * just the cover, the title and the date. The whole card is the link.
 */

/**
 * Every card shows the same dark panel with the firm's name and the category,
 * never the article's own cover photo (owner's request, 17 Dec 2026: the
 * photo is shown on the article page only).
 */
function Cover({ article }: { article: Article }) {
  return (
    <div className="relative aspect-[1.9/1] overflow-hidden rounded-card">
      <div
        aria-hidden
        className="flex size-full items-center justify-center gap-3 bg-ink-glow px-6 text-white transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
      >
        <span className="font-wordmark text-xl">PRG &amp; Co.</span>
        <span className="h-5 w-px bg-white/30" />
        <span className="text-base">{categoryLabel(article.category)}</span>
      </div>
    </div>
  );
}

function ArticleDate({ article, className }: { article: Article; className: string }) {
  return article.publishedAt ? (
    <time dateTime={article.publishedAt.toISOString()} className={className}>
      {formatDate(article.publishedAt)}
    </time>
  ) : (
    <span className={className}>Not yet dated</span>
  );
}

/** One article in the grid. */
export function ArticleCard({
  article,
  headingLevel = 2,
}: {
  article: Article;
  headingLevel?: 2 | 3;
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="group relative flex flex-col gap-5">
      <Cover article={article} />
      <div>
        {article.status === "draft" && <DraftBadge className="mb-3" />}
        <Heading className="font-sans text-base leading-tight font-medium tracking-[-0.02em] text-balance text-charcoal transition-colors group-hover:text-slate">
          <Link
            href={`/insights/${article.slug}`}
            className="after:absolute after:inset-0"
          >
            {article.title}
          </Link>
        </Heading>
        <ArticleDate article={article} className="mt-3 block text-slate" />
      </div>
    </article>
  );
}
