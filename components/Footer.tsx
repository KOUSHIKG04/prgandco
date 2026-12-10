import Link from "next/link";
import { site } from "@/config/site";
import { legalNav, mainNav } from "./site-navigation";

export function Footer() {
  const { contact } = site;
  const hasContact = contact.email || contact.phone || contact.address;

  return (
    <footer className="mt-auto bg-navy text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-wordmark text-xl text-white">{site.name}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-gold">
            {site.descriptor}
          </p>
          {(site.registeredName || site.frn) && (
            <dl className="mt-5 space-y-1 text-sm">
              {site.registeredName && (
                <div>
                  <dt className="sr-only">Registered name</dt>
                  <dd>{site.registeredName}</dd>
                </div>
              )}
              {site.frn && (
                <div className="flex gap-2">
                  <dt>Firm Registration No.</dt>
                  <dd>{site.frn}</dd>
                </div>
              )}
            </dl>
          )}
          {hasContact && (
            <address className="mt-5 space-y-1 text-sm not-italic">
              {contact.address && <p className="whitespace-pre-line">{contact.address}</p>}
              {contact.email && (
                <p>
                  <a className="underline decoration-gold underline-offset-4 hover:text-white" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </p>
              )}
              {contact.phone && (
                <p>
                  <a className="underline decoration-gold underline-offset-4 hover:text-white" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                    {contact.phone}
                  </a>
                </p>
              )}
            </address>
          )}
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            {mainNav()
              .filter((i) => i.href !== "/")
              .map((item) => (
                <li key={item.href}>
                  <Link className="hover:text-white hover:underline" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <ul className="space-y-2 text-sm">
            {legalNav().map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/65 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="max-w-xl md:text-right">
            Information on this website is general in nature and does not constitute professional advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
