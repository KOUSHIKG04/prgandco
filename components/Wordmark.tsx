import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { name: "text-[1.25rem]", descriptor: "mt-[3px] text-[0.46875rem]" },
  md: { name: "text-[1.5rem]", descriptor: "mt-1 text-[0.5625rem]" },
  lg: { name: "text-[2.125rem]", descriptor: "mt-1.5 text-[0.75rem]" },
};

/**
 * Logo lockup: "PRG & Co." in Libre Baskerville with the descriptor spread
 * letter by letter to exactly the same width, so both lines end together.
 */
export function Wordmark({
  size = "md",
  className,
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-wordmark tracking-[-0.01em] whitespace-nowrap text-logo",
          s.name,
        )}
      >
        {site.name}
      </span>
      {/* w-0 + min-w-full: the descriptor takes the wordmark's width instead of setting it. */}
      <span
        aria-hidden="true"
        className={cn(
          "flex w-0 min-w-full justify-between font-medium text-logo-accent uppercase",
          s.descriptor,
        )}
      >
        {Array.from(site.descriptor).map((ch, i) => (
          <span key={i}>{ch === " " ? " " : ch}</span>
        ))}
      </span>
      <span className="sr-only">{site.descriptor}</span>
    </span>
  );
}
