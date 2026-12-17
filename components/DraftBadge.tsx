/** Marks unapproved content in a private preview build (SHOW_DRAFTS=true). */
export function DraftBadge({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const colours =
    tone === "dark"
      ? "border-white/40 text-white"
      : "border-charcoal text-charcoal";
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 text-label font-medium tracking-normal ${colours} ${className}`}
    >
      Draft · not for publication
    </span>
  );
}
