/**
 * The firm's own office photos (supplied by the firm, 19 Dec 2026): for now
 * only the reception wall with the name sign and the meeting desk, two 4:3
 * tiles side by side, with no labels (owner's request, 19 Dec 2026). The dark
 * fade at the foot of each photo stays. workdesk.webp and meeting-desk.webp
 * are kept in public/images/office/ for later. Files: 840 × 1120 WebP.
 */
const PHOTOS = [
  {
    src: "/images/office/reception.webp",
    alt: "The reception wall of the PRG & Co. office, with the firm's name sign between two lit bookshelves",
  },
  {
    src: "/images/office/meeting-room.webp",
    alt: "The meeting desk, with a long table by the window",
  },
];

export function OfficePhotos({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-4 ${className}`}>
      {PHOTOS.map((p) => (
        <li
          key={p.src}
          className="relative aspect-[4/3] overflow-hidden rounded-card ring-1 ring-rule"
        >
          {/* Plain <img>: the files are already sized. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.src}
            alt={p.alt}
            width={840}
            height={1120}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-[50%_40%]"
          />
          {/* Light forest-green grade, so the photos sit with the theme (owner's request, 19 Dec 2026). */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-ink/20 mix-blend-color"
          />
          {/* Dark fade at the foot, as on the founder photo. */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-logo/90 via-logo/50 to-transparent"
          />
        </li>
      ))}
    </ul>
  );
}
