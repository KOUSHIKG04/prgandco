import Link from "next/link";
import { site } from "@/config/site";
import { SiteNav } from "./SiteNav";
import { mainNav } from "./site-navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur-sm">
      <div className="container-page relative flex h-[4.5rem] items-center justify-between">
        <Link href="/" className="group flex flex-col leading-none" aria-label={`${site.name} — home`}>
          <span className="font-wordmark text-[1.35rem] tracking-[-0.01em] text-navy">{site.name}</span>
          <span className="mt-1 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-gold-deep">
            {site.descriptor}
          </span>
        </Link>
        <SiteNav items={mainNav()} />
      </div>
    </header>
  );
}
