import Link from "next/link";
import { site } from "@/config/site";
import { LinkedInIcon } from "./LinkedInIcon";
import { legalNav, mainNav } from "./site-navigation";
import { Wordmark } from "./Wordmark";

/**
 * Simple footer: logo left, one row of links right, then "PRG & Co." set very
 * large with a grey-to-white gradient fill (decorative), cut off at the bottom
 * edge. The FRN sits at the bottom left and the copyright and site credit at the
 * bottom right, over the wordmark's faded foot (below it on phones).
 */
export function Footer() {
  const links = [...mainNav().filter((i) => i.href !== "/"), ...legalNav()];

  return (
    <footer className="relative mt-auto overflow-hidden bg-white text-charcoal">
      <div className="container-page flex flex-col gap-6 pt-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="flex" aria-label={`${site.name} — home`}>
            <Wordmark />
          </Link>
        </div>
        <div className="md:text-right">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-ui md:justify-end">
            {site.contact.linkedin && (
              <li>
                <a
                  href={site.contact.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="flex text-slate transition-colors hover:text-charcoal"
                >
                  <LinkedInIcon />
                  <span className="sr-only">
                    {site.name} on LinkedIn (opens in a new tab)
                  </span>
                </a>
              </li>
            )}
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate transition-colors hover:text-charcoal"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sized to the content width (container query), so it lines up with the logo and links */}
      <div aria-hidden="true" className="container-page">
        <div className="@container">
          <p className="pointer-events-none mt-14 -mb-[0.22em] text-center font-wordmark text-[19.4cqw] leading-none tracking-[-0.04em] whitespace-nowrap text-transparent select-none bg-linear-to-b from-[#c3ccd1] from-10% via-[#dde3e6] via-55% to-white bg-clip-text md:mt-20">
            {site.name}
          </p>
        </div>
      </div>

      <div className="container-page flex flex-col gap-1 py-4 text-center text-xs text-slate sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:justify-between sm:text-left">
        <p>{site.frn && <>Firm Registration No. {site.frn}</>}</p>
        <p>
          © {new Date().getFullYear()} {site.name} · Designed by{" "}
          <a
            href="https://kousshiikg.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 align-bottom font-medium text-charcoal transition-colors hover:text-charcoal"
          >
            <span className="underline-offset-4 group-hover:underline">
              KOUSHIK G
            </span>
            {/* Designer's mark (Winkfold "curious tilt"); decorative */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/credit/winkfold-curious-tilt.svg"
              alt=""
              width={16}
              height={16}
              className="size-4 -translate-y-0.5"
            />
          </a>
        </p>
      </div>
    </footer>
  );
}
