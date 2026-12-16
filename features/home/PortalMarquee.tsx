import { MarqueeBand } from "./MarqueeBand";
import { PortalChip, portalChips } from "./PortalChip";

/** Copies of the five chips in each half of the track, so it fills wide screens. */
const REPEAT = 3;

/**
 * A light (mist) band under the home hero with the official portals (ICAI, GST, MCA,
 * Income Tax, CBIC) moving slowly sideways as the bento's raised logo chips,
 * a faceted four-point star between them (owner's request after a reference,
 * 16 Dec 2026). Labels only, no links. Screen readers get one plain list; the
 * moving track is hidden from them. The portal logos need the firm's approval
 * before launch, as in the bento.
 */
export function PortalMarquee() {
  if (portalChips.length === 0) return null;
  const half = Array.from({ length: REPEAT }, () => portalChips).flat();

  const group = (key: string) => (
    <div key={key} className="flex shrink-0 items-center gap-7 pr-7">
      {half.map((l, i) => (
        <span key={`${l.url}-${i}`} className="flex items-center gap-7">
          <PortalChip portal={l} className="h-11 px-4 text-ui" />
          <FacetStar />
        </span>
      ))}
    </div>
  );

  return (
    <MarqueeBand label="Official portals">
      <ul className="sr-only">
        {portalChips.map((l) => (
          <li key={l.url}>{l.label}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="marquee-track flex w-max">
        {group("a")}
        {group("b")}
      </div>
    </MarqueeBand>
  );
}

/** Four-point star cut into facets, a light and a dark half on each arm. */
function FacetStar() {
  const light = "#5cc3bc";
  const dark = "#0b6463";
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-7 shrink-0 drop-shadow-[0_2px_2px_rgb(27_35_40/0.25)]"
    >
      <path d="M12 0 8 8 12 12Z" fill={light} />
      <path d="M12 0 16 8 12 12Z" fill={dark} />
      <path d="M24 12 16 8 12 12Z" fill={light} />
      <path d="M24 12 16 16 12 12Z" fill={dark} />
      <path d="M12 24 16 16 12 12Z" fill={dark} />
      <path d="M12 24 8 16 12 12Z" fill={light} />
      <path d="M0 12 8 16 12 12Z" fill={dark} />
      <path d="M0 12 8 8 12 12Z" fill={light} />
    </svg>
  );
}
