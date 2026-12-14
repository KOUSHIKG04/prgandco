import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { site } from "@/config/site";
import { getPeople, getPerson } from "@/features/people/people";
import { ProfileCard } from "@/features/people/ProfileCard";
import { renderMarkdown } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

/** One page per person in content/people/, e.g. /about/pratheek-rg. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPeople()
    .filter((p) => p.profilePage)
    .map((p) => ({ person: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/about/[person]">) {
  const person = getPerson((await params).person);
  if (!person) return {};
  return pageMetadata({
    title: person.name,
    description: `${person.name}, ${person.role}, ${site.name}.`,
    path: `/about/${person.slug}`,
  });
}

export default async function PersonPage({
  params,
}: PageProps<"/about/[person]">) {
  const person = getPerson((await params).person);
  if (!person) notFound();

  return (
    <PageLayout
      title={person.name}
      titleNote={[person.role, person.qualifications]
        .filter(Boolean)
        .join(" · ")}
      crumbs={[{ label: "About", href: "/about" }, { label: person.name }]}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-14">
        <ProfileCard person={person} className="self-start lg:order-last" />
        <div>
          {person.membershipNo && (
            <p className="text-sm text-slate">
              Membership No. {person.membershipNo}
            </p>
          )}
          {person.body && (
            <div
              lang="en"
              className="prose-firm prose-about text-justify hyphens-auto [&>:first-child]:mt-0"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(person.body) }}
            />
          )}
        </div>
      </div>
    </PageLayout>
  );
}
