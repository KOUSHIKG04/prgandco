/** Marks unapproved content in a private preview build (SHOW_DRAFTS=true). */
export function DraftBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center border border-gold-deep px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold-deep ${className}`}
    >
      Draft · not for publication
    </span>
  );
}
