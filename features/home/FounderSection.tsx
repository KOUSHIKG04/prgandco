import { getPeople } from "@/features/people/people";
import { ProfileCard } from "@/features/people/ProfileCard";
import { renderMarkdown } from "@/lib/content";

/**
 * Home page: the founder's photo and profile (owner's request, 14 Dec 2026;
 * replaces the separate profile page). Layout after the owner's reference: a
 * large photo on the left, with the name, designation and LinkedIn on it
 * (the "overlay" profile card), and the section heading and profile on the
 * right (owner's request, 17 Dec 2026; on phones the heading comes first). Shows the people whose
 * content file has `homeProfile: true`.
 */
export function FounderSection() {
  const people = getPeople().filter((p) => p.homeProfile);
  if (people.length === 0) return null;

  return (
    <section
      id="founder"
      aria-labelledby="home-founder"
      className="container-page scroll-mt-24 pb-20 md:pb-28"
    >
      {people.map((person, i) => {
        return (
          // The photo on the left, the heading and profile beside it, centred
          // on the photo's height, with no outer card (owner's request, 17 Dec
          // 2026, after a white and a light card were tried). On phones the
          // heading comes first, above the photo (owner's request, 19 Dec 2026).
          <div
            key={person.slug}
            className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[20rem_minmax(0,1fr)]"
          >
            <ProfileCard
              person={person}
              className="mx-auto max-w-sm lg:mx-0 lg:max-w-none"
            />
            <div className="contents lg:block">
              {i === 0 && (
                <h2
                  id="home-founder"
                  className="order-first text-3xl leading-tight md:text-h2 lg:order-none lg:mb-6"
                >
                  Founder
                </h2>
              )}
              {person.body && (
                <div
                  lang="en"
                  className="prose-firm prose-about prose-profile max-w-none text-justify hyphens-auto [&>:first-child]:mt-0"
                  dangerouslySetInnerHTML={{
                    __html: renderMarkdown(person.body),
                  }}
                />
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
