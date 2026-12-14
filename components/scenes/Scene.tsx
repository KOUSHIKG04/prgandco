import type { ReactNode } from "react";

/**
 * Shared frame for the drawn page illustrations (style taken from the owner's
 * reference designs, 12 Dec 2026): one lit object on a soft teal background,
 * with orbit lines, a chip label and a callout. Decorative only (aria-hidden);
 * every word in a scene repeats something already said on the site. No photos
 * of people (ICAI rules).
 *
 * The object is drawn by `children` around the centre (640, 395), roughly
 * inside x 400–900 and y 200–610. Gradients it can use, by id: `${id}-back`,
 * `${id}-front`, `${id}-paper`, `${id}-edge`, and the filter `${id}-shadow`.
 */
export const sceneBackground = {
  backgroundColor: "#b4d5d1",
  backgroundImage: [
    "linear-gradient(135deg, #cfe4e1 0%, #b4d5d1 50%, #98c3be 100%)",
    "linear-gradient(rgb(11 100 99 / 0.07) 1px, transparent 1px)",
    "linear-gradient(90deg, rgb(11 100 99 / 0.07) 1px, transparent 1px)",
  ].join(", "),
  backgroundSize: "100% 100%, 56px 56px, 56px 56px",
} as const;

/**
 * Put on the part of an object that slides out on hover (the paper, the
 * letter, the pen). CSS `translate` adds to an SVG `transform` attribute.
 */
export const slideOut =
  "transition-[translate] duration-500 ease-out group-hover:-translate-y-[104px]";

/** One line of text printed on a sliding sheet; it fades in on hover. */
export function NoteLine({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      fill="#0b3f3e"
      fontSize="14"
      fontWeight="500"
      fontStyle="italic"
      letterSpacing="0.5"
      wordSpacing="1.5"
      className="opacity-0 transition-opacity delay-150 duration-300 group-hover:opacity-100"
    >
      {children}
    </text>
  );
}

/** Light and line colours used inside the scenes. */
export const ink = {
  light: "#eef3f2",
  dim: "#9fb3b8",
  faint: "#6c8088",
  glow: "#6fd0c9",
  line: "#e9f5f4",
  /** On the light background around the object. */
  text: "#1b2328",
  textDim: "#4b575e",
} as const;

type Props = {
  id: string;
  chip: string;
  callout: { title: string; lines: string[] };
  className?: string;
  children: ReactNode;
};

export function Scene({ id, chip, callout, className, children }: Props) {
  return (
    <svg
      viewBox="100 124 980 560"
      overflow="visible"
      aria-hidden
      className={`group ${className ?? ""}`}
    >
      <defs>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c373c" />
          <stop offset="1" stopColor="#141b1e" />
        </linearGradient>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2=".35" y2="1">
          <stop offset="0" stopColor="#34424a" />
          <stop offset=".55" stopColor="#1f292d" />
          <stop offset="1" stopColor="#161d20" />
        </linearGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f7f6" />
          <stop offset="1" stopColor="#c9d4d2" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset=".45" stopColor="#c9d4d2" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".6" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* Two soft layers, tinted toward the teal background:
            a wide ambient shadow and a tight contact shadow. */}
        <filter
          id={`${id}-shadow`}
          x="-30%"
          y="-30%"
          width="160%"
          height="180%"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation="24" result="wide" />
          <feOffset in="wide" dy="34" result="wideOff" />
          <feFlood floodColor="#0e2b2b" floodOpacity=".32" />
          <feComposite in2="wideOff" operator="in" result="ambient" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="tight" />
          <feOffset in="tight" dy="6" result="tightOff" />
          <feFlood floodColor="#0e2b2b" floodOpacity=".35" />
          <feComposite in2="tightOff" operator="in" result="contact" />
          <feMerge>
            <feMergeNode in="ambient" />
            <feMergeNode in="contact" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Raised chip: light top, darker underside, small shadow */}
        <linearGradient id={`${id}-chip`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dde9e7" />
        </linearGradient>
        <filter
          id={`${id}-chip-shadow`}
          x="-20%"
          y="-40%"
          width="140%"
          height="220%"
        >
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="6"
            floodColor="#0e2b2b"
            floodOpacity=".25"
          />
        </filter>
        <linearGradient id={`${id}-callout`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f0f7f6" />
        </linearGradient>
        <radialGradient id={`${id}-seal`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#3fa9a3" />
          <stop offset="1" stopColor="#0b6463" />
        </radialGradient>
      </defs>

      {/* Object, orbits and backing cards sit on the right */}
      <g transform="translate(110 0)">
        {/* Backing cards behind the object */}
        <rect
          x="420"
          y="150"
          width="450"
          height="470"
          rx="28"
          transform="rotate(7 645 385)"
          fill="#fff"
          fillOpacity=".16"
          stroke="#fff"
          strokeOpacity=".45"
        />
        <rect
          x="372"
          y="176"
          width="536"
          height="458"
          rx="28"
          fill="#fff"
          fillOpacity=".3"
          stroke="#fff"
          strokeOpacity=".75"
        />

        <g fill="none" stroke={ink.text} strokeOpacity=".14">
          <circle cx="640" cy="395" r="170" />
          <circle cx="640" cy="395" r="255" />
          <circle cx="640" cy="395" r="340" strokeOpacity=".08" />
          <path d="M250 395H1030M640 40V690" strokeOpacity=".07" />
        </g>
        <g fill={ink.text}>
          <circle cx="385" cy="395" r="3.5" />
          <circle cx="640" cy="140" r="3.5" />
          <circle cx="880" cy="310" r="3" />
        </g>

        {/* The object, enlarged a little and tilted */}
        <g filter={`url(#${id}-shadow)`}>
          <g transform="rotate(-4 645 411) translate(645 411) scale(1.1) translate(-645 -411)">
            {children}
          </g>
        </g>
      </g>

      <path
        d="M488 420H280Q266 420 266 434V494"
        fill="none"
        stroke="#0b6463"
        strokeOpacity=".7"
        strokeWidth="1.5"
      />
      {/* Highlighted callout card */}
      <g filter={`url(#${id}-chip-shadow)`}>
        <rect
          x="120"
          y="506"
          width="296"
          height="78"
          rx="14"
          fill={`url(#${id}-callout)`}
          stroke="#0b6463"
          strokeOpacity=".14"
          strokeWidth="1"
        />
        {/* Light top edge */}
        <path
          d="M134 507.5H402"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Small teal seal with a tick: agreed in writing */}
        <circle cx="394" cy="530" r="11" fill="#e6f2f1" />
        <circle cx="394" cy="530" r="8.5" fill={`url(#${id}-seal)`} />
        <path
          d="M390 530.2l2.6 2.6 5-5.2"
          fill="none"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <circle
        cx="266"
        cy="500"
        r="6"
        fill="#fff"
        stroke="#0b6463"
        strokeWidth="1.5"
      />
      <circle cx="266" cy="500" r="2.5" fill="#0b6463" />
      <text x="138" y="540" fill={ink.text} fontSize="18" fontWeight="600">
        {callout.title}
      </text>
      {callout.lines.map((line, i) => (
        <text key={line} x="138" y={565 + i * 18} fill="#0b6463" fontSize="15">
          {line}
        </text>
      ))}

      <g transform="translate(330 214)" filter={`url(#${id}-chip-shadow)`}>
        {/* underside gives the pill its depth */}
        <rect
          y="5"
          width={chip.length * 9.6 + 56}
          height="36"
          rx="18"
          fill="#9cc4bf"
        />
        <rect
          width={chip.length * 9.6 + 56}
          height="36"
          rx="18"
          fill={`url(#${id}-chip)`}
          stroke="#fff"
          strokeWidth="1.5"
        />
        <circle cx="22" cy="18" r="6" fill="#0b6463" />
        <circle cx="20.5" cy="16.5" r="2" fill="#fff" fillOpacity=".6" />
        <text
          x="38"
          y="23"
          fill={ink.text}
          fontSize="13"
          fontWeight="600"
          letterSpacing="1.2"
        >
          {chip.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}

/**
 * Quiet geometric shapes for the whole band, drawn behind its content:
 * rings, a turned square, a triangle, plus marks and a dot patch.
 * Place inside a `relative isolate overflow-hidden` box.
 */
export function SceneShapes() {
  return (
    <svg
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    >
      <g fill="none" stroke="#0b6463">
        <circle cx="60" cy="380" r="150" strokeOpacity=".14" />
        <circle cx="60" cy="380" r="96" strokeOpacity=".1" />
        <rect
          x="470"
          y="30"
          width="64"
          height="64"
          rx="6"
          transform="rotate(22 502 62)"
          strokeOpacity=".16"
        />
        <path d="M1110 40l34 58h-68Z" strokeOpacity=".16" />
        <circle cx="1160" cy="400" r="110" strokeOpacity=".12" />
        <path
          d="M300 70v20M290 80h20M720 330v20M710 340h20M980 60v16M972 68h16"
          strokeOpacity=".3"
          strokeLinecap="round"
        />
      </g>
      <g fill="#0b6463" fillOpacity=".22">
        {Array.from({ length: 20 }, (_, i) => (
          <circle
            key={i}
            cx={360 + (i % 5) * 16}
            cy={300 + Math.floor(i / 5) * 16}
            r="2"
          />
        ))}
      </g>
    </svg>
  );
}
