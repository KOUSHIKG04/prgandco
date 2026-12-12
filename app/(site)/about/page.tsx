import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { personId, site } from "@/config/site";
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
    { label: "Firm Registration No. (ICAI)", value: site.frn },
    { label: "Established", value: site.establishedYear?.toString() ?? null },
    {
      label: "Office",
      // First two address lines joined: "#75/B, 31st Cross, Rajajinagar 2nd Block,"
      value: site.contact.address?.replace("\n", " ") ?? null,
    },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  return (
    <PageLayout
      title={page.title}
      crumbs={[{ label: "About" }]}
      draft={page.status === "draft"}
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_20rem]">
        <div
          lang="en"
          className="prose-firm max-w-none text-justify hyphens-auto [&>:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(page.body) }}
        />

        {facts.length > 0 && (
          <aside aria-labelledby="firm-details" className="self-start">
            <h2 id="firm-details" className="text-lg">
              Firm details
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-slate">{f.label}</dt>
                  <dd className="mt-0.5 whitespace-pre-line text-charcoal">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        )}
      </div>

      {site.people.length > 0 && (
        <section
          aria-labelledby="people"
          className="mt-16 border-t border-rule pt-12"
        >
          <h2 id="people" className="text-h3">
            {site.people.length === 1 ? site.people[0].role : "People"}
          </h2>
          <ul className="mt-8 grid gap-10 md:grid-cols-2">
            {site.people.map((p) => (
              <li key={p.name} id={personId(p.name)} className="scroll-mt-24">
                <h3 className="text-xl">{p.name}</h3>
                <p className="mt-1 text-sm text-teal-deep">
                  {[p.role, p.qualifications].filter(Boolean).join(" · ")}
                </p>
                {p.membershipNo && (
                  <p className="mt-1 text-sm text-slate">
                    Membership No. {p.membershipNo}
                  </p>
                )}
                {p.bio && (
                  <p className="mt-4 max-w-[60ch] leading-relaxed">{p.bio}</p>
                )}
                {p.linkedin && (
                  <a
                    className="link mt-3 inline-block text-sm"
                    href={p.linkedin}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    LinkedIn profile
                    <span className="sr-only">
                      {" "}
                      of {p.name} (opens in a new tab)
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageLayout>
  );
}
