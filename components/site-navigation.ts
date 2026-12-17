import { getArticles } from "@/features/insights/insights";
import { getPage } from "@/features/pages/pages";
import { getServices } from "@/features/services/services";
import { getPeople, personHref } from "@/features/people/people";

export type NavItem = {
  href: string;
  label: string;
  /** Sub-pages shown in the dropdown. */
  children?: Array<{
    href: string;
    label: string;
    /** Label in the narrow mobile layout; defaults to `label` without "About ". */
    shortLabel?: string;
    description?: string;
  }>;
  /** Optional closing link under the dropdown items, such as "All services". */
  all?: { href: string; label: string };
};

/**
 * Main navigation. A section appears only when it has visible content,
 * so the public site never links to an empty page.
 */
export function mainNav(): NavItem[] {
  const services = getServices();
  const about = getPage("about");
  const items: Array<NavItem | false> = [
    { href: "/", label: "Home" },
    about !== null && {
      href: "/about",
      label: "About",
      children: [
        {
          href: "/about",
          label: "About the firm",
          description: about.description,
        },
        ...getPeople().map((p) => ({
          href: personHref(p),
          // "About the founder" (→ the home page Founder section), "About the
          // leadership team" (→ About's Team section); owner's request.
          label: `About the ${p.menuLabel.toLowerCase()}`,
          shortLabel: p.menuLabel,
        })),
      ],
    },
    services.length > 0 && {
      href: "/services",
      label: "Services",
      children: services.map((s) => ({
        // The book for this area on the Services shelf (the separate service
        // pages were removed at the owner's request, 17 Dec 2026).
        href: `/services#${s.slug}`,
        label: s.title,
        description: s.summary,
      })),
      all: { href: "/services", label: "All services" },
    },
    getArticles().length > 0 && { href: "/insights", label: "Insights" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
  ];
  return items.filter((i): i is NavItem => i !== false);
}

export function legalNav(): NavItem[] {
  const items: Array<NavItem | false> = [
    getPage("privacy") !== null && {
      href: "/privacy",
      label: "Privacy Policy",
    },
    getPage("disclaimer") !== null && {
      href: "/disclaimer",
      label: "Disclaimer",
    },
    { href: "/useful-links", label: "Useful Links" },
  ];
  return items.filter((i): i is NavItem => i !== false);
}
