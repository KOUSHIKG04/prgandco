import type { Crumb } from "@/components/Breadcrumb";
import { PageLayout } from "@/components/PageLayout";
import { ArticleCard } from "./ArticleCard";
import { CategoryFilter } from "./CategoryFilter";
import type { Article, CategorySlug } from "./insights";

/**
 * The Insights list: the standard page header (grey band, breadcrumb, title,
 * as on About; owner's request 17 Dec 2026), the category buttons, then all
 * articles in a three-column grid of cards after rogo.com/blog (the large
 * featured article was removed at the owner's request, 17 Dec 2026).
 */
export function InsightsIndex({
  title,
  intro,
  crumbs,
  articles,
  current,
}: {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  articles: Article[];
  current: CategorySlug | null;
}) {
  return (
    <PageLayout title={title} intro={intro} crumbs={crumbs}>
      <CategoryFilter current={current} />
      <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
    </PageLayout>
  );
}
