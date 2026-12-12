import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { renderMarkdown } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { getPage, type PageSlug } from "./pages";

export function textPageMetadata(slug: PageSlug) {
  const page = getPage(slug);
  return pageMetadata({
    title: page?.title ?? slug,
    description: page?.description ?? "",
    path: `/${slug}`,
    noindex: page?.status !== "published",
  });
}

/** A plain Markdown page such as the privacy notice or disclaimer. */
export function TextPage({ slug }: { slug: PageSlug }) {
  const page = getPage(slug);
  if (!page) notFound();

  return (
    <PageLayout
      title={page.title}
      crumbs={[{ label: page.title }]}
      draft={page.status === "draft"}
      intro={
        page.lastUpdated
          ? `Last updated ${formatDate(page.lastUpdated)}`
          : undefined
      }
    >
      <div
        className="prose-firm"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(page.body) }}
      />
    </PageLayout>
  );
}
