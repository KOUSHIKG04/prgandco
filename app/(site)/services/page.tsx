import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { ServiceAccordion } from "@/features/services/ServiceAccordion";
import { ServiceBookTurn } from "@/features/services/ServiceBookTurn";
import { ServiceShelf } from "@/features/services/ServiceShelf";
import { getServices, independenceNote } from "@/features/services/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Areas of professional practice of the firm, with scope and applicable independence considerations.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getServices();
  if (services.length === 0) notFound();

  return (
    <PageLayout
      title="Our areas of practice"
      crumbs={[{ label: "Services" }]}
      intro="The areas in which the firm practises. Open an area to see the scope of work."
    >
      <ServiceAccordion services={services} />
      <p className="mt-12 text-sm leading-relaxed text-slate">
        {independenceNote}
      </p>

      {/* Trial: the same areas as a bookshelf, below the accordion, for the
          owner to compare the two (16 Dec 2026). Remove one once chosen. */}
      <section
        aria-labelledby="services-shelf"
        className="mt-20 border-t border-rule pt-12"
      >
        <h2 id="services-shelf" className="text-h3 leading-tight md:text-h2">
          Areas of practice
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-slate">
          Choose a book to see the scope of work.
        </p>
        <div className="mt-8">
          <ServiceShelf services={services} />
        </div>
      </section>

      {/* Third trial: books that turn to show their cover (16 Dec 2026). */}
      <section
        aria-labelledby="services-turn"
        className="mt-20 border-t border-rule pt-12"
      >
        <h2 id="services-turn" className="text-h3 leading-tight md:text-h2">
          Areas of practice
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-slate">
          Choose a book to turn it to its cover and see the scope of work.
        </p>
        <div className="mt-8">
          <ServiceBookTurn services={services} />
        </div>
      </section>
    </PageLayout>
  );
}
