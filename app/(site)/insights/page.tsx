import { notFound } from "next/navigation";
import { InsightsIndex } from "@/features/insights/InsightsIndex";
import { getArticles } from "@/features/insights/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Educational articles on audit, taxation, GST, corporate and LLP compliance, and business finance.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getArticles();
  if (articles.length === 0) notFound();

  return (
    <InsightsIndex
      title="Knowledge & Insights"
      intro="Educational articles for general information. They are not professional advice; each shows when it was last reviewed."
      crumbs={[{ label: "Insights" }]}
      articles={articles}
      current={null}
    />
  );
}
