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
      {/* As wide as the About page's text column (the page width less its
          20rem Firm details column and 3.5rem gap), justified (owner's
          request, 14 Dec 2026). */}
      <div
        lang="en"
        className="prose-firm max-w-none text-justify hyphens-auto lg:max-w-[calc(100%-23.5rem)]"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(page.body) }}
      />
    </PageLayout>
  );
}
