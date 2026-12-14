/**
 * Loading state for slow pages: the owner's doodles shown one at a time on a
 * raised tile (CSS only, `.doodle-loader` in app/globals.css). Used by the
 * `loading.tsx` files, which Next.js wraps around the page in a Suspense
 * boundary. Owner's request, 13 Dec 2026.
 */
const DOODLES = ["ledger", "calculator", "audit-stamp", "pie-chart", "coins"];

export function DoodleLoader({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-5 py-20"
    >
      <span className="doodle-tile doodle-loader relative grid size-24 place-items-center rounded-card">
        {DOODLES.map((name) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={name}
            src={`/doodles/${name}.svg`}
            alt=""
            aria-hidden="true"
            className="absolute size-16"
          />
        ))}
      </span>
      <span className="text-sm text-slate">{label}</span>
    </div>
  );
}
