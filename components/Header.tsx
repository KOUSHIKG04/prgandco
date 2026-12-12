import Link from "next/link";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import { cn } from "@/components/ui/kgcraft-utils";
import { site } from "@/config/site";
import { HeaderFrame } from "./HeaderFrame";
import { SiteNav } from "./SiteNav";
import { Wordmark } from "./Wordmark";
import { mainNav } from "./site-navigation";

/** Header: full-width at the top, a floating bar once scrolled. Logo left, links centred, Contact right. */
export function Header() {
  return (
    <HeaderFrame>
      <div className="container-page">
        <div className="flex h-16 items-center justify-between rounded-card border border-transparent transition-[height,padding,border-color,background-color,box-shadow] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr] group-data-scrolled/header:h-14 group-data-scrolled/header:border-rule group-data-scrolled/header:bg-white/90 group-data-scrolled/header:px-7 group-data-scrolled/header:shadow-[0_1px_2px_rgba(27,35,40,0.06)] group-data-scrolled/header:backdrop-blur-sm">
          <Link
            href="/"
            className="flex justify-self-start"
            aria-label={`${site.name} — home`}
          >
            <Wordmark size="sm" />
          </Link>
          <SiteNav items={mainNav()} />
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "primary", size: "sm" }),
              "hidden justify-self-end px-4 lg:inline-flex",
            )}
          >
            Contact
          </Link>
        </div>
      </div>
    </HeaderFrame>
  );
}
