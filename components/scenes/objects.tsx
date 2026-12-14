import { NoteLine, Scene, ink, slideOut } from "./Scene";

type SceneProps = { className?: string };

/**
 * The client file, in the home contact band: a dark two-panel folder after the
 * owner's reference, with a sheet that slides out on hover.
 */
export function ClientFileScene({ className }: SceneProps) {
  const id = "sc-file";
  return (
    <Scene
      id={id}
      className={className}
      chip="Client file"
      callout={{
        title: "Engagement letter",
        lines: ["Scope and terms agreed in writing"],
      }}
    >
      {/* Back panel: tab on the right, silver rim along the top */}
      <path
        d="M414 262H636Q646 262 652 254L676 230Q682 222 692 222H876Q890 222 890 236V586Q890 600 876 600H414Q400 600 400 586V276Q400 262 414 262Z"
        fill={`url(#${id}-back)`}
      />
      <path
        d="M400 276Q400 262 414 262H636Q646 262 652 254L676 230Q682 222 692 222H876Q890 222 890 236V330"
        fill="none"
        stroke={`url(#${id}-rim)`}
        strokeWidth="2.5"
      />
      <path d="M856 250l9-15 9 15Z" fill={ink.light} fillOpacity=".8" />

      {/* Sheet: hidden in the folder, slides out on hover */}
      <g className={slideOut}>
        <rect
          x="452"
          y="330"
          width="386"
          height="230"
          rx="6"
          fill={`url(#${id}-paper)`}
        />
        <g stroke="#0b6463" strokeOpacity=".15" strokeWidth="1.2">
          <path d="M476 368H814M476 394H814M476 420H814M476 446H740" />
        </g>
        <NoteLine x={476} y={361}>
          Engagements follow acceptance procedures,
        </NoteLine>
        <NoteLine x={476} y={387}>
          including independence and conflict checks.
        </NoteLine>
      </g>

      {/* Front panel: step on the left, slightly inset */}
      <path
        d="M420 322H548Q558 322 564 314L584 294Q590 286 600 286H870Q884 286 884 300V586Q884 600 870 600H420Q406 600 406 586V336Q406 322 420 322Z"
        fill={`url(#${id}-front)`}
      />
      <path
        d="M406 336Q406 322 420 322H548Q558 322 564 314L584 294Q590 286 600 286H870Q884 286 884 300"
        fill="none"
        stroke={`url(#${id}-edge)`}
        strokeWidth="1.5"
      />
      {/* Capitals, normal weight, spaced out (owner's request, 14 Dec 2026). */}
      <text
        x="440"
        y="392"
        fill={ink.dim}
        fontSize="13"
        fontWeight="400"
        letterSpacing="2.5"
      >
        AUDIT | TAXATION | ADVISORY
      </text>
      <text
        x="436"
        y="462"
        fill={ink.light}
        fontSize="62"
        className="font-wordmark"
      >
        PRG &amp; Co.
      </text>
    </Scene>
  );
}
