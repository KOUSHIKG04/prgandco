/** Insight categories. No dependencies, so the Keystatic admin bundle can import it. */
export const categories = [
  { slug: "audit-assurance", label: "Audit & Assurance" },
  { slug: "internal-audit-risk", label: "Internal Audit & Risk" },
  { slug: "taxation-gst", label: "Taxation & GST" },
  { slug: "corporate-llp", label: "Corporate & LLP" },
  { slug: "business-advisory", label: "Business Advisory" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
