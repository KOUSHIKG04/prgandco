/**
 * "CA India" mark redrawn as an SVG, in black and white (`mono`) or in its
 * colours (`color`). Added at the owner's request on 11 Dec 2026. ICAI publishes
 * rules for using the CA logo: the firm must confirm this version is acceptable
 * before launch (see docs/HANDOVER.md).
 */
const palettes = {
  mono: { stroke: "#1b2328", swoosh1: "#4b575e", swoosh2: "#9aa6ac" },
  color: { stroke: "#16679a", swoosh1: "#f58426", swoosh2: "#6cbd45" },
};

export function CaIndiaMark({
  className,
  tone = "mono",
  decorative = false,
  preserveAspectRatio,
}: {
  className?: string;
  tone?: keyof typeof palettes;
  /** Background use: hidden from screen readers. */
  decorative?: boolean;
  preserveAspectRatio?: string;
}) {
  const c = palettes[tone];
  return (
    <svg
      viewBox="100 120 560 460"
      preserveAspectRatio={preserveAspectRatio}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "CA India" })}
      className={className}
    >
      {/* C flowing into the left leg of the A, then the right leg */}
      <path
        d="M350 150 H258 A128 128 0 0 0 258 406 H286 L432 152 L578 432"
        fill="none"
        stroke={c.stroke}
        strokeWidth="40"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fine line inside the right leg */}
      <path
        d="M424 206 L548 446"
        stroke={c.stroke}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Swooshes (orange and green in the original) */}
      <path d="M356 300 L604 244 L432 314 L402 370 Z" fill={c.swoosh1} />
      <path d="M424 332 L644 256 L474 342 L466 390 Z" fill={c.swoosh2} />
      <text
        x="370"
        y="560"
        textAnchor="middle"
        fill={c.stroke}
        fontSize="92"
        fontWeight="500"
        letterSpacing="44"
      >
        INDIA
      </text>
    </svg>
  );
}
