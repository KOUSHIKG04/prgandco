import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

/** The last crumb is the current page and is not linked. */
export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
              {last || !c.href ? (
                <span aria-current={last ? "page" : undefined} className={last ? "text-charcoal" : undefined}>
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-navy hover:underline">
                  {c.label}
                </Link>
              )}
              {!last && <ChevronRight aria-hidden size={14} strokeWidth={1.5} className="text-gold" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
