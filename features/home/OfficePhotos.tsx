/**
 * The firm's own office photos (supplied by the firm, 19 Dec 2026): the
 * reception wall with the name sign, a workdesk, the meeting room and the
 * meeting desk (added 19 Dec 2026). From 768px four 3:4 tiles in one row; on
 * phones a two-by-two grid of 4:3 tiles: reception
 * above the workdesk on the left, the two meeting-desk photos on the right
 * (owner's request, 19 Dec 2026). Each photo
 * has its name on a dark fade at its foot, as on the founder photo (owner's
 * request, 19 Dec 2026); the label is decorative, the alt text describes it. Files: public/images/office/, 840 × 1120 WebP.
 */
const PHOTOS = [
  {
    src: "/images/office/reception.webp",
    label: "Reception",
    alt: "The reception wall of the PRG & Co. office, with the firm's name sign between two lit bookshelves",
  },
  {
    src: "/images/office/workdesk.webp",
    label: "Workdesk",
    alt: "A workdesk in the office, facing the name sign",
  },
  {
    src: "/images/office/meeting-room.webp",
    label: "Meeting desk",
    alt: "The meeting room, with a long table by the window",
  },
  {
    src: "/images/office/meeting-desk.webp",
    label: "Meeting desk",
    alt: "A meeting desk with four chairs and two potted plants, beside a window and a door to the balcony",
  },
];

export function OfficePhotos({ className = "" }: { className?: string }) {
  return (
    <ul
      className={`grid grid-flow-col grid-cols-2 grid-rows-2 gap-4 md:grid-flow-row md:grid-cols-4 md:grid-rows-1 ${className}`}
    >
      {PHOTOS.map((p) => (
        <li
          key={p.src}
          className="relative aspect-[4/3] overflow-hidden rounded-card ring-1 ring-rule md:aspect-[3/4]"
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
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 bg-linear-to-t from-logo/90 via-logo/50 to-transparent px-4 pt-10 pb-3 text-base font-semibold text-white sm:px-5 sm:pt-16 sm:pb-4 sm:text-lg"
          >
            {p.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
