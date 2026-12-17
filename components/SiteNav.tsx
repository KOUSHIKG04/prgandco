"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, ChevronRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/kgcraft-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavItem } from "./site-navigation";

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Desktop dropdown for a section with sub-pages (About, Services): the shadcn
 * dropdown menu, opening on hover as a card.
 */
function SectionMenu({
  item,
  pathname,
  triggerClassName,
}: {
  item: NavItem & { children: NonNullable<NavItem["children"]> };
  pathname: string;
  triggerClassName: string;
}) {
  const wide = item.children.length > 3;
  // Short desktop menus (About): first option across the top, the rest side by side.
  const split = !wide && item.children.length > 1;
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        openOnHover
        delay={60}
        closeDelay={120}
        className={`${triggerClassName} group/trigger cursor-pointer gap-1`}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          size={14}
          strokeWidth={1.75}
          className="transition-transform group-data-popup-open/trigger:rotate-180"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="center"
        sideOffset={10}
        className={`rounded-card p-2 ring-rule ${wide ? "w-[34rem]" : "w-max"}`}
      >
        <div
          className={`grid gap-1 ${wide ? "grid-cols-2" : split ? "grid-cols-[auto_auto]" : ""}`}
        >
          {item.children.map((child, i) => (
            <DropdownMenuItem
              key={`${child.href}-${child.label}`}
              render={<Link href={child.href} />}
              className={`${split && i === 0 ? "col-span-2 p-3" : split ? "px-3 py-2" : "p-3"} min-w-0 cursor-pointer flex-col items-stretch gap-1 rounded-card! text-charcoal hover:bg-muted focus:bg-muted focus:text-charcoal data-highlighted:bg-muted ${
                pathname === child.href ? "bg-muted" : ""
              }`}
            >
              <span className="truncate text-ui leading-snug font-medium">
                {child.label}
              </span>
              {child.description && (
                <span className="truncate text-label leading-snug text-slate">
                  {child.description}
                </span>
              )}
            </DropdownMenuItem>
          ))}
        </div>
        {item.all && (
          <>
            <DropdownMenuSeparator className="-mx-2 my-2 bg-rule" />
            <DropdownMenuItem
              render={<Link href={item.all.href} />}
              className="cursor-pointer justify-between rounded-card! px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-muted focus:bg-muted focus:text-charcoal data-highlighted:bg-muted"
            >
              {item.all.label}
              <ChevronRight aria-hidden size={15} strokeWidth={1.75} />
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * Mobile menu section with sub-pages: tapping the row opens its options inline
 * below it, pushing the rest of the menu down. Open by default on its own pages.
 */
function MobileSection({
  item,
  pathname,
  active,
  rowClassName,
  onNavigate,
}: {
  item: NavItem & { children: NonNullable<NavItem["children"]> };
  pathname: string;
  active: boolean;
  rowClassName: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(active);
  const id = `mobile-sub-${item.label.toLowerCase()}`;
  // Long lists (Services) show three options at a time and scroll inside;
  // the closing "All services" link stays visible below.
  const scrolls = item.children.length > 3;
  // Short lists (About): first option across, the rest side by side.
  const split = !scrolls && item.children.length > 1;
  const row = (
    child: {
      href: string;
      label: string;
      shortLabel?: string;
      description?: string;
    },
    compact = false,
  ) => {
    const current = pathname === child.href;
    return (
      <Link
        href={child.href}
        aria-current={current ? "page" : undefined}
        onClick={onNavigate}
        className={`flex min-h-11 min-w-0 flex-col justify-center gap-0.5 rounded-btn ${compact ? "px-2" : "px-3"} py-2 leading-snug transition-colors hover:bg-muted hover:text-charcoal ${
          current ? "bg-muted text-charcoal" : "text-charcoal"
        }`}
      >
        <span className="truncate text-ui">
          {compact
            ? (child.shortLabel ?? child.label.replace(/^About /, ""))
            : child.label}
        </span>
        {child.description && (
          <span className="truncate text-label text-slate">
            {child.description}
          </span>
        )}
      </Link>
    );
  };
  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className={`${rowClassName} cursor-pointer justify-between`}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          size={18}
          strokeWidth={1.5}
          className={`text-slate transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={id}
        hidden={!expanded}
        className="mt-1 mb-1 ml-3 border-l border-rule pl-2"
      >
        <ul
          className={
            scrolls
              ? "flex max-h-[10.875rem] flex-col gap-0.5 overflow-y-auto overscroll-contain pr-1"
              : split
                ? "grid grid-cols-2 gap-0.5"
                : "flex flex-col gap-0.5"
          }
        >
          {item.children.map((child, i) => (
            <li
              key={`${child.href}-${child.label}`}
              className={split && i === 0 ? "col-span-2 min-w-0" : "min-w-0"}
            >
              {row(child, split && i > 0)}
            </li>
          ))}
        </ul>
        {item.all && <div className="mt-0.5">{row(item.all)}</div>}
      </div>
    </>
  );
}

export function SiteNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Main">
      {/* Desktop */}
      <ul className="hidden items-center gap-1 lg:flex">
        {items
          .filter((item) => item.href !== "/contact")
          .map((item) => {
            const active = isActive(pathname, item.href);
            const cls = `inline-flex items-center rounded-btn px-3 py-1 text-ui transition-colors outline-none hover:bg-muted hover:text-charcoal focus-visible:bg-muted focus-visible:text-charcoal data-popup-open:bg-muted data-popup-open:text-charcoal ${
              active ? "bg-muted text-charcoal" : "text-slate"
            }`;
            return (
              <li key={item.href}>
                {item.children?.length ? (
                  <SectionMenu
                    item={{ ...item, children: item.children }}
                    pathname={pathname}
                    triggerClassName={cls}
                  />
                ) : (
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cls}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
      </ul>

      {/* Mobile */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              className="size-9 px-0 shadow-none inset-shadow-none active:shadow-none lg:hidden"
            />
          }
        >
          <Menu aria-hidden size={22} strokeWidth={1.5} />
          <span className="sr-only">Open menu</span>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="w-[88%]! max-w-sm overflow-y-auto overscroll-contain pb-6 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          <SheetTitle className="px-6 pt-6 pb-2 font-sans text-label font-medium text-charcoal">
            Menu
          </SheetTitle>
          <ul className="flex flex-col gap-1 px-3">
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              const row = `flex min-h-12 w-full items-center rounded-btn px-3 text-base transition-colors outline-none hover:bg-muted hover:text-charcoal focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-muted ${
                active ? "bg-muted font-medium text-charcoal" : "text-charcoal"
              }`;
              return (
                <li key={item.href}>
                  {item.children?.length ? (
                    <MobileSection
                      item={{ ...item, children: item.children }}
                      pathname={pathname}
                      active={active}
                      rowClassName={row}
                      onNavigate={() => setOpen(false)}
                    />
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={row}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
