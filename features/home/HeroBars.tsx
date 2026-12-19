/**
 * Drawn version of the owner's glass-bars picture (19 Dec 2026): five ribbed
 * metal bars rising to the right, each with a glass slab floating above it
 * (three teal, two clear). `raised` says how many bars are up; each new one
 * rises from below and its slab settles a moment later. Decorative only.
 */
const BARS = [0, 1, 2, 3, 4].map((i) => ({
  cx: 290 + i * 120,
  top: 330 - i * 64,
  teal: i < 3,
}));
/** Half the width of a bar, and half the height of its top diamond. */
const S = 70;
const D = 35;
const H = 760;
const GAP = 16;
const T = 12;

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

export function HeroBars({
  raised,
  className = "",
}: {
  raised: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="200 0 660 400"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="hb-left" x1="0" x2="1">
          <stop offset="0" stopColor="#0a1c16" />
          <stop offset="1" stopColor="#10251e" />
        </linearGradient>
        <linearGradient id="hb-right" x1="0" x2="1">
          <stop offset="0" stopColor="#9aa39f" />
          <stop offset="0.55" stopColor="#5d6764" />
          <stop offset="1" stopColor="#2f3a36" />
        </linearGradient>
        <pattern
          id="hb-ribs"
          width="3.4"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="1.5" height="10" fill="rgb(8 20 16 / 0.6)" />
        </pattern>
        <linearGradient id="hb-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f362a" stopOpacity="0" />
          <stop offset="0.6" stopColor="#0f362a" stopOpacity="0.85" />
        </linearGradient>
        <filter id="hb-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {[...BARS].reverse().map(({ cx, top, teal }, r) => {
        const i = BARS.length - 1 - r;
        const up = i < raised;
        const glass = teal ? "92 196 151" : "255 255 255";
        const edge = teal
          ? "rgb(200 255 230 / 0.85)"
          : "rgb(255 255 255 / 0.85)";
        const y0 = top - GAP - T;
        const L = `${cx - S},${top}`;
        const F = `${cx},${top + D}`;
        const R = `${cx + S},${top}`;
        const B = `${cx},${top - D}`;
        return (
          <g
            key={i}
            style={{
              transform: `translateY(${up ? 0 : 440}px)`,
              transition: `transform 1s ${ease}`,
            }}
            className="motion-reduce:transform-none! motion-reduce:transition-none!"
          >
            {/* The bar: dark left face, ribbed metal right face, dark top. */}
            <path
              d={`M${L} L${F} L${cx},${top + D + H} L${cx - S},${top + H}Z`}
              fill="url(#hb-left)"
            />
            <path
              d={`M${F} L${R} L${cx + S},${top + H} L${cx},${top + D + H}Z`}
              fill="url(#hb-right)"
            />
            <path
              d={`M${F} L${R} L${cx + S},${top + H} L${cx},${top + D + H}Z`}
              fill="url(#hb-ribs)"
            />
            <path
              d={`M${L} L${F} L${R} L${cx + S},${top + H} L${cx - S},${top + H}Z`}
              fill="url(#hb-fade)"
            />
            <path d={`M${L} L${F} L${R} L${B}Z`} fill="#16241f" />
            {/* The slab's light reflected on the bar top. */}
            <path
              d={`M${L} L${F} L${R} L${B}Z`}
              fill={`rgb(${glass} / ${teal ? 0.55 : 0.3})`}
              filter="url(#hb-blur)"
            />

            {/* The glass slab, settling just after the bar arrives. */}
            <g
              style={{
                transform: `translateY(${up ? 0 : -28}px)`,
                opacity: up ? 1 : 0,
                transition: `transform 0.8s ${ease} 0.35s, opacity 0.6s ease 0.35s`,
              }}
              className="motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:transition-none!"
            >
              <path
                d={`M${cx - S},${y0} L${cx},${y0 + D} L${cx},${y0 + D + T} L${cx - S},${y0 + T}Z`}
                fill={`rgb(${glass} / ${teal ? 0.5 : 0.32})`}
                stroke={edge}
                strokeWidth="0.8"
              />
              <path
                d={`M${cx},${y0 + D} L${cx + S},${y0} L${cx + S},${y0 + T} L${cx},${y0 + D + T}Z`}
                fill={`rgb(${glass} / ${teal ? 0.38 : 0.22})`}
                stroke={edge}
                strokeWidth="0.8"
              />
              <path
                d={`M${cx - S},${y0} L${cx},${y0 + D} L${cx + S},${y0} L${cx},${y0 - D}Z`}
                fill={`rgb(${glass} / ${teal ? 0.2 : 0.1})`}
                stroke={edge}
                strokeWidth="0.8"
              />
              {/* Bright front edge and a small glint at the back corner. */}
              <path
                d={`M${cx},${y0 + D} V${y0 + D + T}`}
                stroke="white"
                strokeWidth="1.2"
              />
              <path
                d={`M${cx - 6},${y0 - D} H${cx + 6} M${cx},${y0 - D - 6} V${y0 - D + 6}`}
                stroke="white"
                strokeWidth="0.8"
              />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
