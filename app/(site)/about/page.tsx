import { OfficePhotos } from "@/features/home/OfficePhotos";
import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { site } from "@/config/site";
import { getPage } from "@/features/pages/pages";
import { renderMarkdown } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  const page = getPage("about");
  return pageMetadata({
    title: page?.title ?? "About",
    description: page?.description ?? "",
    path: "/about",
    noindex: page?.status !== "published",
  });
}

export default function AboutPage() {
  const page = getPage("about");
  if (!page) notFound();

  const facts = [
    { label: "Registered name", value: site.registeredName },
    { label: "Established", value: site.establishedYear?.toString() ?? null },
    {
      label: "Office address",
      // First two address lines joined: "75/B, 31st Cross, Rajajinagar 2nd Block,"
      value: site.contact.address?.replace("\n", " ") ?? null,
    },
    {
      label: "Firm Registration No. (ICAI)",
      value: site.frn,
      // Short value: label and number on one line below Office (owner's request).
      inline: true,
    },
  ].filter((f): f is { label: string; value: string; inline?: boolean } =>
    Boolean(f.value),
  );

  return (
    <PageLayout
      title={page.title}
      crumbs={[{ label: "About" }]}
      draft={page.status === "draft"}
    >
      {/* Page text on the left, firm details on the right. The people are on
          /about/leadership-team (owner's request, 14 Dec 2026). */}
      <div className="grid gap-14 lg:grid-cols-[1fr_20rem]">
        <div
          lang="en"
          className="prose-firm prose-about max-w-none text-justify hyphens-auto [&>:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(page.body) }}
        />

        {facts.length > 0 && (
          <aside aria-labelledby="firm-details" className="self-start">
            <h2 id="firm-details" className="text-lg">
              Firm details
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className={f.inline ? "flex flex-wrap gap-x-2" : undefined}
                >
                  <dt className="text-slate">{f.label}</dt>
                  <dd
                    className={`${f.inline ? "" : "mt-0.5 "}whitespace-pre-line text-charcoal`}
                  >
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        )}
      </div>

      {/* The firm's own office photos (19 Dec 2026) */}
      <section aria-labelledby="about-office" className="mt-16">
        <h2 id="about-office" className="text-3xl leading-tight md:text-h2">
          The office
        </h2>
        <OfficePhotos className="mt-8" />
      </section>
    </PageLayout>
  );
}
