/**
 * Decorative line elevation of a colonnade: plain geometry, no imagery of
 * people or premises. Hidden from assistive technology.
 */
export function ArchitecturalMark({ className = "", accent = true }: { className?: string; accent?: boolean }) {
  const columns = [60, 132, 204, 276, 348, 420];
  return (
    <svg
      viewBox="0 0 480 380"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`arch-mark ${className}`}
    >
      {/* Cornice and entablature */}
      <path className="arch-line" d="M20 40 H460 M32 54 H448 M32 70 H448" stroke="currentColor" strokeWidth="1" />
      {/* Gold architrave accent */}
      {accent && <path className="arch-line arch-accent" d="M32 86 H448" stroke="var(--color-gold)" strokeWidth="1.25" />}
      {/* Columns: shaft lines with capital and base */}
      {columns.map((x) => (
        <g key={x}>
          <path
            className="arch-line"
            d={`M${x - 16} 98 H${x + 16} M${x - 12} 106 H${x + 12} M${x - 10} 106 V318 M${x + 10} 106 V318 M${x - 12} 318 H${x + 12} M${x - 16} 326 H${x + 16}`}
            stroke="currentColor"
            strokeWidth="1"
          />
          <path className="arch-line arch-faint" d={`M${x} 112 V312`} stroke="currentColor" strokeWidth="0.75" />
        </g>
      ))}
      {/* Stylobate steps */}
      <path className="arch-line" d="M20 340 H460 M8 356 H472 M0 372 H480" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
