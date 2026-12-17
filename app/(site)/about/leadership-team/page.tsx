import { notFound } from "next/navigation";
import { DraftBadge } from "@/components/DraftBadge";
import { site } from "@/config/site";
import { getPage } from "@/features/pages/pages";
import { getPeople, peopleGroups } from "@/features/people/people";
import { PersonRow } from "@/features/people/PersonRow";
import { renderMarkdown } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

/**
 * Leadership team: each person's photo and profile on a page of their own (owner's
 * request, 14 Dec 2026; was the "Team" section at the end of the About page).
 * Shown, and indexed, along with the About page.
 */
export function generateMetadata() {
  const about = getPage("about");
  return pageMetadata({
    title: "Leadership team",
    description: `The leadership team of ${site.name}.`,
    path: "/about/leadership-team",
    noindex: about?.status !== "published",
  });
}

export default function LeadershipTeamPage() {
  const about = getPage("about");
  if (!about) notFound();

  // Founder first, then the leadership team.
  const groupOrder = peopleGroups.map((g) => g.id as string);
  const team = [...getPeople()].sort(
    (x, y) => groupOrder.indexOf(x.group) - groupOrder.indexOf(y.group),
  );

  return (
    // Only a heading above the cards: no breadcrumb or title band (owner's
    // request, 14 Dec 2026).
    <div className="container-page py-12 md:py-16">
      {about.status === "draft" && (
        <div className="mb-4 flex justify-center">
          <DraftBadge />
        </div>
      )}
      <h1 className="text-center text-h3 leading-tight md:text-h2">
        Leadership team
      </h1>
      {/* One row per person, one below the other: photo left, profile
          right (owner's request, 16 Dec 2026; replaced the photo cards and
          pop-ups). */}
      <ul className="mx-auto mt-10 flex max-w-5xl flex-col gap-14 md:mt-14 md:gap-20">
        {team.map((p) => (
          <li key={p.slug}>
            <PersonRow
              person={p}
              profileHtml={renderMarkdown(p.shortProfile ?? p.body)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
