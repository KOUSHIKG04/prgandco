import { getArticles } from "@/features/insights/insights";
import { getPage } from "@/features/pages/pages";
import { getServices } from "@/features/services/services";

export type NavItem = { href: string; label: string };

/**
 * Main navigation. A section appears only when it has visible content,
 * so the public site never links to an empty page.
 */
export function mainNav(): NavItem[] {
  const items: Array<NavItem | false> = [
    { href: "/", label: "Home" },
    getPage("about") !== null && { href: "/about", label: "About" },
    getServices().length > 0 && { href: "/services", label: "Services" },
    getArticles().length > 0 && { href: "/insights", label: "Insights" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
  ];
  return items.filter((i): i is NavItem => i !== false);
}

export function legalNav(): NavItem[] {
  const items: Array<NavItem | false> = [
    getPage("privacy") !== null && { href: "/privacy", label: "Privacy Policy" },
    getPage("disclaimer") !== null && { href: "/disclaimer", label: "Disclaimer" },
    { href: "/useful-links", label: "Useful Links" },
  ];
  return items.filter((i): i is NavItem => i !== false);
}
