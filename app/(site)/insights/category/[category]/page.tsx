import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { ArticleCard } from "@/features/insights/ArticleCard";
import { CategoryFilter } from "@/features/insights/CategoryFilter";
import { activeCategories, getArticles } from "@/features/insights/insights";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeCategories().map((c) => ({ category: c.slug }));
}

function findCategory(slug: string) {
  return activeCategories().find((c) => c.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/category/[category]">) {
  const category = findCategory((await params).category);
  if (!category) return {};
  return pageMetadata({
    title: `${category.label} — Insights`,
    description: `Educational articles on ${category.label}.`,
    path: `/insights/category/${category.slug}`,
  });
}

export default async function CategoryPage({
  params,
}: PageProps<"/insights/category/[category]">) {
  const category = findCategory((await params).category);
  if (!category) notFound();

  const articles = getArticles().filter((a) => a.category === category.slug);

  return (
    <PageLayout
      title={category.label}
      crumbs={[
        { label: "Insights", href: "/insights" },
        { label: category.label },
      ]}
    >
      <CategoryFilter current={category.slug} />
      <div className="grid gap-4">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
    </PageLayout>
  );
}
