import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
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
      intro="The areas in which the firm practises. Choose a book to see the scope of work."
    >
      <ServiceShelf services={services} />
      <p className="mt-12 text-sm leading-relaxed text-slate">
        {independenceNote}
      </p>
    </PageLayout>
  );
}
