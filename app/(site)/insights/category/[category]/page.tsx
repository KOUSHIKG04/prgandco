import { notFound } from "next/navigation";
import { InsightsIndex } from "@/features/insights/InsightsIndex";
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
    <InsightsIndex
      title={category.label}
      crumbs={[
        { label: "Insights", href: "/insights" },
        { label: category.label },
      ]}
      articles={articles}
      current={category.slug}
    />
  );
}
