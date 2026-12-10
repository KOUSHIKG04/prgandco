import Link from "next/link";
import { activeCategories, type CategorySlug } from "./insights";

/** Category links. Each category has its own static page, so no client JS is needed. */
export function CategoryFilter({ current }: { current: CategorySlug | null }) {
  const links = [
    { href: "/insights", label: "All", active: current === null },
    ...activeCategories().map((c) => ({
      href: `/insights/category/${c.slug}`,
      label: c.label,
      active: current === c.slug,
    })),
  ];
  return (
    <nav aria-label="Filter by category" className="mb-8">
      <ul className="flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={l.active ? "page" : undefined}
              className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors ${
                l.active
                  ? "border-navy bg-navy text-white"
                  : "border-rule text-charcoal hover:border-navy hover:text-navy"
              }`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
