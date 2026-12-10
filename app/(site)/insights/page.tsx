import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { ArticleCard } from "@/features/insights/ArticleCard";
import { CategoryFilter } from "@/features/insights/CategoryFilter";
import { getArticles } from "@/features/insights/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights",
  description: "Educational articles on audit, taxation, GST, corporate and LLP compliance, and business finance.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getArticles();
  if (articles.length === 0) notFound();

  return (
    <PageLayout
      title="Knowledge & Insights"
      crumbs={[{ label: "Insights" }]}
      intro="Educational articles for general information. They are not professional advice; each shows when it was last reviewed."
    >
      <CategoryFilter current={null} />
      <div className="border-b border-rule">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
    </PageLayout>
  );
}
