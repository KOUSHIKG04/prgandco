"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Receipt,
  ScanSearch,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export type ServiceCard = { slug: string; title: string; summary: string };

const icons: Record<string, LucideIcon> = {
  "audit-assurance": ShieldCheck,
  "internal-audit-risk": ScanSearch,
  "taxation-gst": Receipt,
  "corporate-llp": Building2,
  "business-advisory": TrendingUp,
  "accounting-mis": BookOpen,
  "payroll-employment": Users,
};

/** Horizontally scrolling service cards with a scroll-progress rule underneath. */
export function ServiceScroller({ services }: { services: ServiceCard[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }

  // Show at least one visible "segment" so the bar reads as a scroll indicator.
  const width = `${Math.max(progress, 0.18) * 100}%`;

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-px-8 lg:scroll-px-10 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s, i) => {
          const Icon = icons[s.slug] ?? ShieldCheck;
          return (
            <li key={s.slug} className="w-[17.5rem] shrink-0 snap-start sm:w-[20rem]">
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full min-h-[22rem] flex-col bg-mist p-6 transition-colors duration-300 hover:bg-navy focus-visible:bg-navy"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center border border-rule bg-white text-navy transition-colors group-hover:border-white/15 group-hover:bg-white/5 group-hover:text-gold group-focus-visible:border-white/15 group-focus-visible:bg-white/5 group-focus-visible:text-gold">
                    <Icon aria-hidden size={20} strokeWidth={1.4} />
                  </span>
                  <span className="grid size-9 place-items-center bg-white text-navy opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
                  </span>
                </div>
                <h3 className="mt-12 text-xl font-normal text-navy transition-colors group-hover:text-white group-focus-visible:text-white">
                  {s.title}
                </h3>
                <p className="eyebrow mt-3 leading-relaxed text-slate transition-colors group-hover:text-white/70 group-focus-visible:text-white/70">
                  {s.summary}
                </p>
                <span className="mt-auto self-start bg-white px-3 py-1.5 pt-2 text-3xl font-light tracking-tight text-navy transition-colors group-hover:bg-white/10 group-hover:text-gold group-focus-visible:bg-white/10 group-focus-visible:text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="mt-8 h-px bg-rule">
        <div className="h-px bg-navy transition-[width] duration-150" style={{ width }} />
      </div>
    </div>
  );
}
