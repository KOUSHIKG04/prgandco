import { Fragment } from "react";
import Link from "next/link";
import {
  Breadcrumb as BreadcrumbRoot,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export type Crumb = { label: string; href?: string };

/** The last crumb is the current page and is not linked. */
export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <BreadcrumbRoot aria-label="Breadcrumb">
      <BreadcrumbList className="gap-1.5 text-slate sm:gap-1.5">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <Fragment key={`${c.label}-${i}`}>
              <BreadcrumbItem>
                {last ? (
                  <BreadcrumbPage className="text-charcoal">
                    {c.label}
                  </BreadcrumbPage>
                ) : c.href ? (
                  <BreadcrumbLink
                    render={<Link href={c.href} />}
                    className="hover:text-charcoal hover:underline"
                  >
                    {c.label}
                  </BreadcrumbLink>
                ) : (
                  <span>{c.label}</span>
                )}
              </BreadcrumbItem>
              {!last && <BreadcrumbSeparator className="text-slate" />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </BreadcrumbRoot>
  );
}
