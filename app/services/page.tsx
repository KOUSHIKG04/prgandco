import { notFound } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { ServiceDirectory } from "@/features/services/ServiceDirectory";
import { getServices, independenceNote } from "@/features/services/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Areas of professional practice of the firm, with scope and applicable independence considerations.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getServices();
  if (services.length === 0) notFound();

  return (
    <PageLayout
      title="Services"
      crumbs={[{ label: "Services" }]}
      intro="The areas in which the firm practises. Each page describes the scope of work and typical deliverables."
    >
      <ServiceDirectory services={services} />
      <p className="mt-12 max-w-[72ch] text-sm leading-relaxed text-slate">{independenceNote}</p>
    </PageLayout>
  );
}
