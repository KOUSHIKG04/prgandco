/**
 * Firm details — the single source for facts shown on the site.
 *
 * Rule: leave a value as `null` (or an empty list) until the proprietor has
 * confirmed it. Components hide anything that is null; nothing is invented.
 */

export type Person = {
  name: string;
  role: string;
  qualifications: string | null;
  /** ICAI membership number — publish only if the proprietor approves. */
  membershipNo: string | null;
  bio: string | null;
  /** Public LinkedIn profile, linked from the About page. */
  linkedin: string | null;
};

/** Anchor id for a person on the About page, e.g. "pratheek-rg". */
export function personId(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type Vacancy = {
  title: string;
  location: string;
  description: string;
  /** How to apply, e.g. an approved email address. No public CV uploads. */
  howToApply: string;
};

export type UsefulLink = {
  label: string;
  /** Short name for compact lists (home page portal row). */
  short: string;
  url: string;
  description: string;
  /**
   * The portal's official logo, from its own website (public/images/portals).
   * `crop` shows only part of the file: [x, y, size] of a square, in the
   * file's pixels, plus its full width. Needs the firm's approval before launch.
   */
  logo?: {
    src: string;
    crop?: { x: number; y: number; size: number; width: number };
  };
};

export const site = {
  name: "PRG & Co.",
  descriptor: "Chartered Accountants",

  /** Firm tagline, approved by the owner on 11 Dec 2026. */
  tagline: { text: "Precision. Integrity. Perspective.", approved: true },

  // Previous hero line, kept for later (owner, 12 Dec 2026):
  // "A Chartered Accountancy practice providing professional services in accordance with applicable statutory and ethical requirements."
  // Hidden for now (owner, 12 Dec 2026); a new line will be added later:
  // "A Chartered Accountancy practice in Bengaluru. PRG & Co. is a firm of Chartered Accountants in practice."
  heroCopy: null as string | null,

  /**
   * Copy for the home page "How an engagement begins" section, approved by the owner on 12 Dec 2026.
   * Shown only once `approved` is true, or in draft preview.
   */
  engagementSteps: {
    approved: true,
    items: [
      {
        title: "Initial enquiry",
        text: "Write to or call the office with a brief description of the matter. Please do not send documents at this stage.",
      },
      {
        title: "Acceptance checks",
        text: "Independence and professional requirements are reviewed before an engagement is accepted.",
      },
      {
        title: "Engagement letter",
        text: "Scope, responsibilities and fees are agreed in writing before any work begins.",
      },
    ],
  },

  registeredName: "PRG & Co Chartered Accountants" as string | null,
  frn: "031879S" as string | null, // Firm Registration Number (ICAI)
  establishedYear: null as number | null,

  contact: {
    email: "prgandco2110@gmail.com" as string | null,
    /** Shown in this order; each becomes a tap-to-call link. */
    phones: ["+91 78999 14152", "+91 77600 10039"] as string[],
    address:
      "#75/B, 31st Cross,\nRajajinagar 2nd Block,\nBangalore – 560010" as
        string | null,
    /** Google Maps listing for the office (tracking parameters removed). */
    mapUrl:
      "https://www.google.com/maps/place/PRG+%26+Co/@12.9941556,77.5497105,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae3d1ef6079b0b:0x70dface62b235f92!8m2!3d12.9941556!4d77.5522854!16s%2Fg%2F11zz__9my5" as
        string | null,
    /**
     * Embedded map on the Contact page (Google Maps, no API key). Loads from google.com,
     * so it is allowed in the CSP frame-src and disclosed in the privacy notice.
     */
    mapEmbedUrl:
      "https://maps.google.com/maps?q=12.9941556,77.5522854&z=17&hl=en&output=embed" as
        string | null,
    officeHours: null as string | null,
    /** The firm's LinkedIn page, linked from the footer and the Contact page. */
    linkedin: "https://www.linkedin.com/company/prgandco" as string | null,
  },

  /** Approved proprietor/partner profiles only. */
  people: [
    {
      name: "Pratheek RG",
      role: "Founder & Partner",
      qualifications: null,
      membershipNo: null,
      bio: null,
      linkedin: "https://www.linkedin.com/in/pratheek-r-g/",
    },
    {
      name: "Rudresh S",
      role: "Co-Owner",
      qualifications: null,
      membershipNo: null,
      bio: null,
      linkedin: null,
    },
  ] as Person[],

  /** Approved vacancies only. Empty list shows a neutral "no current vacancies" notice. */
  vacancies: [] as Vacancy[],

  /** Official public portals (factual, no endorsement implied). */
  usefulLinks: [
    {
      label: "The Institute of Chartered Accountants of India",
      short: "ICAI",
      url: "https://www.icai.org/",
      logo: {
        src: "/images/portals/icai.png",
        crop: { x: 35, y: 3, size: 92, width: 165 },
      },
      description:
        "Statutory body regulating the profession of Chartered Accountancy in India.",
    },
    {
      label: "Income Tax Department — e-Filing portal",
      short: "Income Tax",
      url: "https://www.incometax.gov.in/",
      logo: { src: "/images/portals/income-tax.svg" },
      description:
        "Official portal for income tax returns, forms and services.",
    },
    {
      label: "Goods and Services Tax portal",
      short: "GST",
      url: "https://www.gst.gov.in/",
      logo: { src: "/images/portals/gst-emblem.svg" },
      description:
        "Official portal for GST registration, returns and payments.",
    },
    {
      label: "Ministry of Corporate Affairs",
      short: "MCA",
      url: "https://www.mca.gov.in/",
      description: "Official portal for company and LLP filings and records.",
    },
    {
      label: "Central Board of Indirect Taxes and Customs",
      short: "CBIC",
      url: "https://www.cbic.gov.in/",
      logo: {
        src: "/images/portals/cbic.webp",
        crop: { x: 141, y: 1, size: 168, width: 1366 },
      },
      description:
        "Official source for GST and customs notifications and circulars.",
    },
  ] satisfies UsefulLink[],
};

export type Site = typeof site;
