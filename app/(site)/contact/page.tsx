import { Mail, MapPin, Phone, Clock, Link2 } from "lucide-react";
import type { ReactNode } from "react";
import { PageLayout } from "@/components/PageLayout";
import { site } from "@/config/site";
import { EnquiryForm } from "@/features/contact/EnquiryForm";
import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contact details for ${site.name}, ${site.descriptor}.`,
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = site;
  const hasDetails =
    contact.email ||
    contact.phones.length > 0 ||
    contact.address ||
    contact.linkedin;

  return (
    <PageLayout title="Contact" crumbs={[{ label: "Contact" }]}>
      <div className="grid gap-14 lg:grid-cols-[18rem_1fr] lg:gap-20">
        <section aria-labelledby="details">
          <h2 id="details" className="text-xl">
            Office
          </h2>
          {hasDetails ? (
            <ul className="mt-5 space-y-5 text-ui">
              {contact.address && (
                <Detail
                  icon={<MapPin aria-hidden size={18} strokeWidth={1.5} />}
                  label="Address"
                >
                  <span className="whitespace-pre-line">{contact.address}</span>
                  {contact.mapUrl && (
                    <a
                      href={contact.mapUrl}
                      className="link mt-1 block text-sm"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      View on map
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </Detail>
              )}
              {contact.email && (
                <Detail
                  icon={<Mail aria-hidden size={18} strokeWidth={1.5} />}
                  label="Email"
                >
                  <a className="link" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </Detail>
              )}
              {contact.phones.length > 0 && (
                <Detail
                  icon={<Phone aria-hidden size={18} strokeWidth={1.5} />}
                  label="Phone"
                >
                  {contact.phones.map((phone) => (
                    <a
                      key={phone}
                      className="link block"
                      href={`tel:${phone.replace(/\s/g, "")}`}
                    >
                      {phone}
                    </a>
                  ))}
                </Detail>
              )}
              {contact.officeHours && (
                <Detail
                  icon={<Clock aria-hidden size={18} strokeWidth={1.5} />}
                  label="Office hours"
                >
                  {contact.officeHours}
                </Detail>
              )}
              {contact.linkedin && (
                <Detail
                  icon={<Link2 aria-hidden size={18} strokeWidth={1.5} />}
                  label="LinkedIn"
                >
                  <a
                    className="link"
                    href={contact.linkedin}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {contact.linkedin.replace(/^https:\/\/(www\.)?/, "")}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Detail>
              )}
            </ul>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-slate">
              Contact details will be published here once confirmed.
            </p>
          )}
          {contact.mapEmbedUrl && (
            <iframe
              src={contact.mapEmbedUrl}
              title={`Map showing the office of ${site.name}`}
              loading="lazy"
              className="mt-8 aspect-square w-full border border-rule"
            />
          )}
        </section>

        <section aria-labelledby="enquiry">
          <h2 id="enquiry" className="text-xl">
            General enquiry
          </h2>
          <p className="mb-8 mt-3 max-w-[60ch] text-sm leading-relaxed text-slate">
            Use this form for general enquiries only. Sending a message does not
            create an engagement; engagements are subject to the firm&apos;s
            acceptance procedures.
          </p>
          <EnquiryForm enabled={env.contactFormEnabled} />
        </section>
      </div>
    </PageLayout>
  );
}

function Detail({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 text-teal-deep">{icon}</span>
      <div>
        <p className="text-label text-slate">{label}</p>
        <div className="mt-1 text-charcoal">{children}</div>
      </div>
    </li>
  );
}
