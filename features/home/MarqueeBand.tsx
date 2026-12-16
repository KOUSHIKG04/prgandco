"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";

/**
 * The dark band that holds a moving `.marquee-track` (app/globals.css), with a
 * pause button at the right end (WCAG 2.2.2). It also pauses on hover and
 * stands still with reduced motion.
 */
export function MarqueeBand({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-label={label}
      data-paused={paused || undefined}
      className="marquee relative mb-16 overflow-hidden bg-ink py-4 md:mb-20"
    >
      {children}
      <div className="absolute inset-y-0 right-0 flex items-center bg-linear-to-l from-ink from-60% to-transparent pr-4 pl-12 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the moving band" : "Pause the moving band"}
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "size-8! bg-white/10 px-0! text-white ring-white/20",
          })}
        >
          {paused ? (
            <Play aria-hidden className="size-3.5" />
          ) : (
            <Pause aria-hidden className="size-3.5" />
          )}
        </button>
      </div>
    </section>
  );
}
