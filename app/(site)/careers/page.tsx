import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { site } from "@/config/site";
import { getVacancies } from "@/features/careers/careers";
import { renderMarkdown } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers",
  description: `Current vacancies at ${site.name}, ${site.descriptor}.`,
  path: "/careers",
});

export default function CareersPage() {
  const vacancies = getVacancies();

  return (
    <PageLayout title="Careers" crumbs={[{ label: "Careers" }]}>
      {vacancies.length === 0 ? (
        <div className="max-w-[60ch]">
          <h2 className="text-2xl">No current vacancies</h2>
          <p className="mt-4 leading-relaxed text-charcoal">
            There are no open positions at present. Any vacancy will be listed
            on this page.
          </p>
          {site.contact.email ? (
            <p className="mt-4 leading-relaxed text-charcoal">
              For general enquiries, write to{" "}
              <a className="link" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              .
            </p>
          ) : null}
        </div>
      ) : (
        <ul className="border-t border-rule">
          {vacancies.map((v) => (
            <li key={v.slug} className="border-b border-rule py-8">
              <h2 className="text-2xl">{v.title}</h2>
              <p className="mt-1 text-sm text-teal-deep">{v.location}</p>
              <div
                className="prose-firm mt-4 max-w-[65ch] [&>:first-child]:mt-0"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(v.body) }}
              />
              <p className="mt-4 text-sm text-slate">{v.howToApply}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-12 text-sm text-slate">
        Please do not send documents containing PAN, Aadhaar or bank details.{" "}
        <Link href="/contact" className="link">
          Contact page
        </Link>
      </p>
    </PageLayout>
  );
}
