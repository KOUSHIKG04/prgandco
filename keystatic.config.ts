import { collection, config, fields, singleton } from "@keystatic/core";
import { categories } from "./features/insights/categories";

/**
 * Keystatic: the editing screen at /keystatic for Insights articles, services,
 * the About page, people and careers (vacancies).
 *
 * - Local mode (default): edits the Markdown files on this computer. Used in development.
 * - GitHub mode (NEXT_PUBLIC_KEYSTATIC_STORAGE=github): every save is a commit to the
 *   GitHub repository, which triggers a Cloudflare rebuild. See README "Editing articles".
 *
 * The front matter written here is validated again at build time by the zod
 * schemas in features/* (insights, services, pages, people, careers); keep
 * each collection here in step with its schema there.
 */
const storage =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github"
    ? ({
        kind: "github",
        repo: { owner: "KOUSHIKG04", name: "prgandco" },
        // Branches created from the editor (for review before publishing) start with this.
        branchPrefix: "content/",
      } as const)
    : ({ kind: "local" } as const);

function statusField(description: string) {
  return fields.select({
    label: "Status",
    description,
    options: [
      { label: "Draft", value: "draft" },
      { label: "Published", value: "published" },
    ],
    defaultValue: "draft",
  });
}

export default config({
  storage,
  ui: {
    brand: { name: "PRG & Co." },
    navigation: {
      Content: ["insights", "services", "about"],
      Firm: ["people", "careers"],
    },
  },
  singletons: {
    about: singleton({
      label: "About page",
      path: "content/pages/about",
      format: { contentField: "body" },
      entryLayout: "content",
      schema: {
        title: fields.text({
          label: "Title",
          validation: { length: { min: 1 } },
        }),
        description: fields.text({
          label: "Description",
          description:
            "One sentence for search engines and the About menu in the header.",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        status: statusField("Draft hides the About page on the public site."),
        lastUpdated: fields.date({ label: "Last updated" }),
        body: fields.markdoc({
          label: "Page text",
          description:
            "Facts about the firm only: no testimonials, client names, rankings or claims (ICAI rules). Firm details (FRN, address) come from the site settings, not this text.",
          extension: "md",
        }),
      },
    }),
  },
  collections: {
    services: collection({
      label: "Services",
      path: "content/services/*",
      slugField: "title",
      format: { contentField: "body" },
      columns: ["order", "status"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { length: { min: 1 } } },
          slug: {
            label: "Web address",
            description:
              "Lowercase words joined by hyphens. Changing it later breaks existing links.",
          },
        }),
        summary: fields.text({
          label: "Summary",
          description:
            "One sentence shown in the Services list, menu and search results.",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        order: fields.integer({
          label: "Order",
          description: "Position in the Services list (1 comes first).",
          validation: { isRequired: true },
        }),
        status: statusField("Draft services never appear on the public site."),
        scope: fields.array(
          fields.text({ label: "Item", validation: { length: { min: 1 } } }),
          {
            label: "Scope",
            description: "What the practice area covers. At least one item.",
            itemLabel: (props) => props.value || "Item",
            validation: { length: { min: 1 } },
          },
        ),
        deliverables: fields.array(
          fields.text({ label: "Item", validation: { length: { min: 1 } } }),
          {
            label: "Typical deliverables",
            description: "Optional. Shown under the scope when filled in.",
            itemLabel: (props) => props.value || "Item",
          },
        ),
        seo: fields.object(
          {
            description: fields.text({
              label: "Search description",
              description: "Optional. Defaults to the summary.",
              multiline: true,
            }),
          },
          { label: "Search engines" },
        ),
        body: fields.markdoc({
          label: "Applicability notes",
          description:
            'Optional. Shown under "Applicability and independence" on the service page, above the standard independence line.',
          extension: "md",
        }),
      },
    }),
    people: collection({
      label: "People",
      path: "content/people/*",
      slugField: "name",
      format: { contentField: "body" },
      columns: ["role", "order"],
      schema: {
        name: fields.slug({
          name: { label: "Name", validation: { length: { min: 1 } } },
          slug: {
            label: "Web address",
            description:
              "The page is /about/<this>. Changing it later breaks existing links.",
          },
        }),
        role: fields.text({
          label: "Designation",
          description: "e.g. Founder. Shown beside the name.",
          validation: { length: { min: 1 } },
        }),
        order: fields.integer({
          label: "Order",
          description: "Position in the About menu (1 comes first).",
          validation: { isRequired: true },
        }),
        group: fields.select({
          label: "About page section",
          options: [
            { label: "Founder", value: "founder" },
            { label: "Leadership team", value: "leadership" },
          ],
          defaultValue: "leadership",
        }),
        homeProfile: fields.checkbox({
          label: "Profile on the home page",
          description:
            "On: the photo and profile text are shown in the Founder section of the home page. Off: shown only as a card on the About page.",
          defaultValue: false,
        }),
        menuLabel: fields.text({
          label: "Menu label",
          description:
            'The person\'s place in the About menu, e.g. "Founder" shows as "About the founder".',
          validation: { length: { min: 1 } },
        }),
        qualifications: fields.text({
          label: "Qualifications",
          description: "Optional. Only if the firm has approved them.",
        }),
        membershipNo: fields.text({
          label: "ICAI membership number",
          description: "Optional. Publish only if the proprietor approves.",
        }),
        linkedin: fields.text({
          label: "LinkedIn profile",
          description:
            "Optional. Full address, e.g. https://www.linkedin.com/in/…",
        }),
        photo: fields.image({
          label: "Photo",
          description:
            "Optional. Only a photo the firm supplies and may publish. Portrait (4:5, about 720 × 900) works best.",
          directory: "public/images/people",
          publicPath: "/images/people/",
        }),
        photoFull: fields.image({
          label: "Full photo (home page)",
          description:
            "Optional. The uncropped photo shown in the Founder section of the home page (720 px wide). Without it, the photo above is used.",
          directory: "public/images/people",
          publicPath: "/images/people/",
        }),
        shortProfile: fields.text({
          label: "Short profile (Leadership team page)",
          description:
            "Optional. A shorter profile shown on the Leadership team page. Leave a blank line between paragraphs. Without it, the full profile below is used.",
          multiline: true,
        }),
        photoAlt: fields.text({
          label: "Photo description",
          description:
            "What the photo shows, for people who cannot see it. Required when there is a photo.",
        }),
        body: fields.markdoc({
          label: "Profile",
          description: "Approved by the person and the firm.",
          extension: "md",
        }),
      },
    }),
    careers: collection({
      label: "Careers (vacancies)",
      path: "content/careers/*",
      slugField: "title",
      format: { contentField: "body" },
      columns: ["location", "status"],
      schema: {
        title: fields.slug({
          name: { label: "Position", validation: { length: { min: 1 } } },
          slug: { label: "File name" },
        }),
        location: fields.text({
          label: "Location",
          validation: { length: { min: 1 } },
        }),
        howToApply: fields.text({
          label: "How to apply",
          description:
            "e.g. an approved email address. No public CV uploads; ask applicants not to send PAN, Aadhaar or bank details.",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        status: statusField(
          "Draft vacancies never appear on the public site. With no published vacancy, the Careers page says there are none.",
        ),
        body: fields.markdoc({
          label: "Description",
          extension: "md",
        }),
      },
    }),
    insights: collection({
      label: "Insights articles",
      path: "content/insights/*",
      slugField: "title",
      format: { contentField: "body" },
      entryLayout: "content",
      columns: ["category", "status"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { length: { min: 5 } } },
          slug: {
            label: "Web address",
            description:
              "Lowercase words joined by hyphens. Changing it later breaks existing links.",
          },
        }),
        summary: fields.text({
          label: "Summary",
          description:
            "One or two sentences shown in article lists and search results.",
          multiline: true,
          validation: { length: { min: 10 } },
        }),
        category: fields.select({
          label: "Category",
          options: categories.map((c) => ({ label: c.label, value: c.slug })),
          defaultValue: "taxation-gst",
        }),
        coverImage: fields.image({
          label: "Cover photo",
          description:
            "Optional. Shown at the top of the article and in the article list. Wide images work best (about 1600 × 900). No stock photos of people and no client logos (ICAI rules).",
          directory: "public/images/insights",
          publicPath: "/images/insights/",
        }),
        coverImageAlt: fields.text({
          label: "Cover photo description",
          description:
            "What the photo shows, for people who cannot see it. If left empty, the article title is used.",
        }),
        linkedinPost: fields.text({
          label: "LinkedIn summary post",
          description:
            "Optional. Link to the firm's LinkedIn post that summarises this article, e.g. https://www.linkedin.com/posts/… Shown at the end of the article.",
        }),
        status: fields.select({
          label: "Status",
          description:
            "Draft articles never appear on the public site. To publish, also fill in Author, Published on and Last reviewed on.",
          options: [
            { label: "Draft", value: "draft" },
            { label: "Published", value: "published" },
          ],
          defaultValue: "draft",
        }),
        author: fields.text({
          label: "Author",
          description: "Approved author name. Required to publish.",
        }),
        publishedAt: fields.date({
          label: "Published on",
          description: "Required to publish.",
        }),
        lastReviewedAt: fields.date({
          label: "Last reviewed on",
          description:
            "Date the content was last checked against current law. If left empty, the Published on date is used.",
        }),
        applicableYear: fields.text({
          label: "Applicable year",
          description:
            'Only for year-specific content, e.g. "FY 2025-26 / AY 2026-27".',
        }),
        references: fields.array(
          fields.object({
            label: fields.text({
              label: "Source",
              validation: { length: { min: 1 } },
            }),
            url: fields.url({
              label: "Link",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "References",
            description:
              "Official sources cited in the article (Acts, notifications, circulars).",
            itemLabel: (props) => props.fields.label.value || "Reference",
          },
        ),
        seo: fields.object(
          {
            title: fields.text({
              label: "Search title",
              description: "Optional. Defaults to the article title.",
            }),
            description: fields.text({
              label: "Search description",
              description: "Optional. Defaults to the summary.",
              multiline: true,
            }),
          },
          { label: "Search engines" },
        ),
        body: fields.markdoc({
          label: "Article",
          description:
            "To add a photo between paragraphs, use the image button in the toolbar (or type /image) and fill in its description (alt text).",
          extension: "md",
          options: {
            image: {
              directory: "public/images/insights",
              publicPath: "/images/insights/",
            },
          },
        }),
      },
    }),
  },
});
