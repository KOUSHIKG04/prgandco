import { collection, config, fields } from "@keystatic/core";
import { categories } from "./features/insights/categories";

/**
 * Keystatic: the editing screen at /keystatic for Insights articles.
 *
 * - Local mode (default): edits the Markdown files on this computer. Used in development.
 * - GitHub mode (NEXT_PUBLIC_KEYSTATIC_STORAGE=github): every save is a commit to the
 *   GitHub repository, which triggers a Cloudflare rebuild. See README "Editing articles".
 *
 * The front matter written here is validated again at build time by
 * `articleSchema` in features/insights/insights.ts; keep the two in step.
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

export default config({
  storage,
  ui: { brand: { name: "PRG & Co. — Insights" } },
  collections: {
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
            "What the photo shows, for people who cannot see it. Required when there is a cover photo.",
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
            "Date the content was last checked against current law. Required to publish.",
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
