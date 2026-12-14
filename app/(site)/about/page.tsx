import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { site } from "@/config/site";
import { getPage } from "@/features/pages/pages";
import { getPeople, peopleGroups } from "@/features/people/people";
import { ProfileCard } from "@/features/people/ProfileCard";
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
      {/* Page text on the left, firm details on the right (as before);
          Founder and Leadership team side by side below (owner's request,
          14 Dec 2026). */}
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

      <div className="mt-16 flex flex-wrap justify-center gap-x-20 gap-y-12 border-t border-rule pt-12">
        {peopleGroups.map((group) => {
          const people = getPeople().filter((p) => p.group === group.id);
          if (people.length === 0) return null;
          return (
            <section
              key={group.id}
              aria-labelledby={`people-${group.id}-title`}
              className="scroll-mt-24"
              id={`people-${group.id}`}
            >
              <h2
                id={`people-${group.id}-title`}
                className="text-center text-h3"
              >
                {group.title}
              </h2>
              <ul className="mt-6 flex flex-wrap justify-center gap-8">
                {people.map((p) => (
                  <li key={p.slug} className="w-52 max-w-full">
                    <ProfileCard
                      person={p}
                      variant="below"
                      href={p.profilePage ? `/about/${p.slug}` : undefined}
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </PageLayout>
  );
}
