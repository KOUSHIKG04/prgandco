import { notFound } from "next/navigation";
import { DraftBadge } from "@/components/DraftBadge";
import { site } from "@/config/site";
import { getPage } from "@/features/pages/pages";
import { getPeople, peopleGroups } from "@/features/people/people";
import {
  PersonDialog,
  PersonDialogTrigger,
} from "@/features/people/PersonDialog";
import { ProfileCard } from "@/features/people/ProfileCard";
import { renderMarkdown } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

/**
 * Leadership team: the people's photo cards on a page of their own (owner's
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
      <ul className="mt-10 flex flex-wrap justify-center gap-x-20 gap-y-12">
        {team.map((p) => (
          <li key={p.slug} className="w-52 max-w-full">
            {/* Every card opens a pop-up with the person's profile
                (owner's request, 14 Dec 2026). */}
            {p.body ? (
              <PersonDialog
                person={{
                  name: p.name,
                  role: p.role,
                  photo: p.photo ?? null,
                  photoAlt: p.photoAlt ?? null,
                  linkedin: p.linkedin ?? null,
                }}
                bioHtml={renderMarkdown(p.body)}
              >
                <ProfileCard
                  person={p}
                  variant="below"
                  nameSlot={<PersonDialogTrigger>{p.name}</PersonDialogTrigger>}
                />
              </PersonDialog>
            ) : (
              <ProfileCard person={p} variant="below" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
