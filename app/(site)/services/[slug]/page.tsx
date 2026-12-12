import Link from "next/link";
import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import {
  getService,
  getServices,
  independenceNote,
} from "@/features/services/services";
import { renderMarkdown } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.seo.description ?? service.summary,
    path: `/services/${service.slug}`,
    noindex: service.status !== "published",
  });
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const others = getServices().filter((s) => s.slug !== service.slug);

  return (
    <PageLayout
      title={service.title}
      intro={service.summary}
      crumbs={[
        { label: "Services", href: "/services" },
        { label: service.title },
      ]}
      draft={service.status === "draft"}
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-12">
          <section aria-labelledby="scope">
            <h2 id="scope" className="text-2xl">
              Scope
            </h2>
            <ul className="prose-firm mt-5">
              {service.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {service.deliverables.length > 0 && (
            <section aria-labelledby="deliverables">
              <h2 id="deliverables" className="text-2xl">
                Typical deliverables
              </h2>
              <ul className="prose-firm mt-5">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          <section
            aria-labelledby="applicability"
            className="border-t border-rule pt-10"
          >
            <h2 id="applicability" className="text-2xl">
              Applicability and independence
            </h2>
            {service.body && (
              <div
                className="prose-firm mt-5"
                dangerouslySetInnerHTML={{
                  __html: renderMarkdown(service.body),
                }}
              />
            )}
            <p className="prose-firm mt-5 text-slate">{independenceNote}</p>
          </section>
        </div>

        {others.length > 0 && (
          <nav
            aria-labelledby="other-services"
            className="self-start border-t border-teal pt-6"
          >
            <h2 id="other-services" className="text-lg">
              Other services
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-charcoal hover:text-ink hover:underline"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </PageLayout>
  );
}
