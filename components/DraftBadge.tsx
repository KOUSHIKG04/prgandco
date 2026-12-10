/** Marks unapproved content in a private preview build (SHOW_DRAFTS=true). */
export function DraftBadge({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const colours = tone === "dark" ? "border-gold text-gold" : "border-gold-deep text-gold-deep";
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] ${colours} ${className}`}
    >
      Draft · not for publication
    </span>
  );
}
