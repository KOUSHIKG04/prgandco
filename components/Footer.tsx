import Link from "next/link";
import { site } from "@/config/site";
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
                  className="flex text-slate transition-colors hover:text-ink"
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
                  className="text-slate transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none mt-14 -mb-[0.22em] md:mt-20 text-center font-wordmark text-[18vw] leading-none tracking-[-0.04em] whitespace-nowrap text-transparent select-none bg-linear-to-b from-[#c3ccd1] from-10% via-[#dde3e6] via-55% to-white bg-clip-text"
      >
        {site.name}
      </p>

      <div className="container-page flex flex-col gap-1 py-4 text-xs text-slate sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:justify-between">
        <p>{site.frn && <>Firm Registration No. {site.frn}</>}</p>
        <p>
          © {new Date().getFullYear()} {site.name} · Designed by{" "}
          <a
            href="https://kousshiikg.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            KOUSHIK G
          </a>
        </p>
      </div>
    </footer>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
