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
          <div
            key={person.slug}
            className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]"
          >
            {i === 0 && (
              <h2
                id="home-founder"
                className="text-h3 leading-tight md:text-h2 lg:col-start-2"
              >
                Founder
              </h2>
            )}
            <ProfileCard
              person={person}
              className="mx-auto max-w-sm lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none"
            />
            <div className="lg:col-start-2">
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
