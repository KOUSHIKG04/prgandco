import { getPeople } from "@/features/people/people";
import { ProfileCard } from "@/features/people/ProfileCard";
import { renderMarkdown } from "@/lib/content";

/**
 * Home page: the founder's photo and profile (owner's request, 14 Dec 2026;
 * replaces the separate profile page). Layout after the owner's reference: a
 * large photo on the left, with the name, designation and LinkedIn on it
 * (the "overlay" profile card), and the heading and profile on the right. Shows the people whose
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
            className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
          >
            <ProfileCard
              person={person}
              className="self-start lg:sticky lg:top-24"
            />
            <div>
              <h2
                id={i === 0 ? "home-founder" : undefined}
                className="mb-8 text-h3 leading-tight md:text-h2"
              >
                Founder
              </h2>
              {person.body && (
                <div
                  lang="en"
                  className="prose-firm prose-about max-w-none text-justify hyphens-auto [&>:first-child]:mt-0"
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
