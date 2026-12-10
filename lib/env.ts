/**
 * Environment flags. All values are read at build time for static pages.
 * See .env.example for documentation of each variable.
 */
const showDrafts = process.env.SHOW_DRAFTS === "true";

export const env = {
  /** Public origin, e.g. https://example.in. Used for canonical URLs and the sitemap. */
  siteUrl: process.env.SITE_URL?.replace(/\/$/, "") || null,
  /** Show draft content (with a "Draft" label) for private review. Never enable in production. */
  showDrafts,
  /** Allow search engines. Forced off whenever drafts are visible. */
  indexable: process.env.SITE_INDEXABLE === "true" && !showDrafts,
  /** Accept contact-form submissions. Off until email delivery is configured and approved. */
  contactFormEnabled: process.env.CONTACT_FORM_ENABLED === "true",
};
