const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const parts = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

/** "10 Dec 2026": day, three-letter month, year (Indian time). */
export function formatDate(date: Date) {
  const p = Object.fromEntries(
    parts.formatToParts(date).map((x) => [x.type, x.value]),
  );
  return `${p.day} ${MONTHS[Number(p.month) - 1]} ${p.year}`;
}
