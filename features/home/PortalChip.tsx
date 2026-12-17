import { site } from "@/config/site";

type Portal = (typeof site.usefulLinks)[number];

/** Portal chips in reading order: ICAI, GST, MCA, then Income Tax beside CBIC. */
const CHIP_ORDER = ["ICAI", "GST", "MCA", "Income Tax", "CBIC"];
export const portalChips = [...site.usefulLinks].sort((a, b) => {
  const rank = (s: string) =>
    CHIP_ORDER.includes(s) ? CHIP_ORDER.indexOf(s) : CHIP_ORDER.length;
  return rank(a.short) - rank(b.short);
});

/**
 * A raised label for an official portal: its logo (when set) and short name,
 * the full name for screen readers. Used in the bento's portal tile and the
 * moving band under the hero.
 */
export function PortalChip({
  portal: l,
  className = "",
}: {
  portal: Portal;
  className?: string;
}) {
  return (
    <span
      className={`portal-chip flex items-center justify-center gap-2 rounded-btn px-3 font-medium whitespace-nowrap text-charcoal ${className}`}
    >
      {l.logo &&
        (l.logo.crop ? (
          <span className="relative size-5 shrink-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={l.logo.src}
              alt=""
              className="absolute max-w-none"
              style={{
                width: `${(l.logo.crop.width / l.logo.crop.size) * 100}%`,
                left: `${(-l.logo.crop.x / l.logo.crop.size) * 100}%`,
                top: `${(-l.logo.crop.y / l.logo.crop.size) * 100}%`,
              }}
            />
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={l.logo.src} alt="" className="h-5 w-auto shrink-0" />
        ))}
      {l.short}
      <span className="sr-only">: {l.label}</span>
    </span>
  );
}
