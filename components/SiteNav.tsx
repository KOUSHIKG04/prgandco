"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { NavItem } from "./site-navigation";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Main">
      {/* Desktop */}
      <NavigationMenu render={<div />} className="hidden md:flex">
        <NavigationMenuList className="gap-1">
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            const tone = active
              ? "text-navy after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-gold"
              : "text-slate";
            return (
              <NavigationMenuItem key={item.href}>
                {item.children ? (
                  <>
                    <NavigationMenuTrigger className={`relative h-auto px-3 py-2 text-[0.9375rem] font-normal hover:text-navy ${tone}`}>
                      {item.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="flex w-52 flex-col gap-0.5 p-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <NavigationMenuLink
                              active={pathname === child.href}
                              closeOnClick
                              render={<Link href={child.href} />}
                              title={child.label}
                              className="block truncate font-normal text-navy"
                            >
                              {child.label}
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                      <div className="border-t border-rule p-2">
                        <NavigationMenuLink
                          active={pathname === item.href}
                          closeOnClick
                          render={<Link href={item.href} />}
                          className="text-navy"
                        >
                          All services
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink
                    active={active}
                    aria-current={active ? "page" : undefined}
                    render={<Link href={item.href} />}
                    className={`relative px-3 py-2 text-[0.9375rem] font-normal hover:text-navy ${tone}`}
                  >
                    {item.label}
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>

      {/* Mobile */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={<Button variant="ghost" size="icon" className="-mr-2 size-11 text-navy md:hidden" />}
        >
          <Menu aria-hidden size={22} strokeWidth={1.5} />
          <span className="sr-only">Open menu</span>
        </SheetTrigger>
        <SheetContent side="right" className="w-4/5 max-w-sm md:hidden">
          <SheetTitle className="px-6 pt-6 pb-2 text-xs font-medium tracking-[0.18em] text-gold-deep uppercase">
            Menu
          </SheetTitle>
          <ul className="flex flex-col px-6">
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-12 items-center border-b border-mist text-base ${
                      active ? "font-medium text-navy" : "text-charcoal"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
