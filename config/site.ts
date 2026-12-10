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
};

export type Vacancy = {
  title: string;
  location: string;
  description: string;
  /** How to apply, e.g. an approved email address. No public CV uploads. */
  howToApply: string;
};

export type UsefulLink = { label: string; url: string; description: string };

export const site = {
  name: "PRG & Co.",
  descriptor: "Chartered Accountants",

  /** Draft tagline. Shown only once `approved` is true, or in draft preview. */
  tagline: { text: "Precision. Integrity. Perspective.", approved: false },

  heroCopy:
    "A Chartered Accountancy practice providing professional services in accordance with applicable statutory and ethical requirements.",

  registeredName: null as string | null,
  frn: null as string | null, // Firm Registration Number (ICAI)
  establishedYear: null as number | null,

  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    /** Optional link to a map. Plain link only, no embedded map (avoids third-party tracking). */
    mapUrl: null as string | null,
    officeHours: null as string | null,
  },

  /** Approved proprietor/partner profiles only. */
  people: [] as Person[],

  /** Approved vacancies only. Empty list shows a neutral "no current vacancies" notice. */
  vacancies: [] as Vacancy[],

  /** Official public portals (factual, no endorsement implied). */
  usefulLinks: [
    {
      label: "The Institute of Chartered Accountants of India",
      url: "https://www.icai.org/",
      description: "Statutory body regulating the profession of Chartered Accountancy in India.",
    },
    {
      label: "Income Tax Department — e-Filing portal",
      url: "https://www.incometax.gov.in/",
      description: "Official portal for income tax returns, forms and services.",
    },
    {
      label: "Goods and Services Tax portal",
      url: "https://www.gst.gov.in/",
      description: "Official portal for GST registration, returns and payments.",
    },
    {
      label: "Ministry of Corporate Affairs",
      url: "https://www.mca.gov.in/",
      description: "Official portal for company and LLP filings and records.",
    },
    {
      label: "Central Board of Indirect Taxes and Customs",
      url: "https://www.cbic.gov.in/",
      description: "Official source for GST and customs notifications and circulars.",
    },
  ] satisfies UsefulLink[],
};

export type Site = typeof site;
