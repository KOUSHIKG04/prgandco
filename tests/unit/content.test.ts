import { describe, expect, it } from "vitest";
import {
  isVisible,
  loadCollection,
  openLinksInNewTab,
  renderMarkdown,
  type RawEntry,
} from "@/lib/content";
import { articleSchema, getArticles } from "@/features/insights/insights";
import { getServices, serviceSchema } from "@/features/services/services";
import { getPeople } from "@/features/people/people";
import { getVacancies } from "@/features/careers/careers";

const draftArticle = {
  title: "A draft article",
  summary: "A summary that is long enough.",
  category: "taxation-gst",
  status: "draft",
};

const entry = (data: unknown, slug = "an-article"): RawEntry => ({
  file: `content/insights/${slug}.md`,
  slug,
  data,
  body: "Body",
});

describe("visibility", () => {
  it("shows published content always and drafts only in preview", () => {
    expect(isVisible("published", false)).toBe(true);
    expect(isVisible("draft", false)).toBe(false);
    expect(isVisible("draft", true)).toBe(true);
  });

  it("shows only published articles in a production build", () => {
    const visible = getArticles(false);
    expect(visible.every((a) => a.status === "published")).toBe(true);
    expect(visible.length).toBeLessThan(getArticles(true).length);
  });

  it("includes the seeded drafts in a preview build", () => {
    expect(getArticles(true).length).toBeGreaterThan(
      getArticles(false).length,
    );
  });

  it("publishes the eight practice areas in the firm's order", () => {
    expect(getServices(false).map((s) => s.slug)).toEqual([
      "audit-assurance",
      "internal-audit",
      "risk-controls-and-governance",
      "taxation-and-cross-border-advisory",
      "strategic-finance-and-transaction-advisory",
      "accounting-and-financial-operations",
      "corporate-and-llp-advisory",
      "payroll-and-employment-compliance",
    ]);
  });
});

describe("loadCollection", () => {
  it("returns validated data with slug and body", () => {
    const [a] = loadCollection("insights", articleSchema, [entry(draftArticle)]);
    expect(a.slug).toBe("an-article");
    expect(a.body).toBe("Body");
    expect(a.author).toBeNull();
  });

  it("treats blank fields saved by the Keystatic editor as empty", () => {
    const [a] = loadCollection("insights", articleSchema, [
      entry({ ...draftArticle, author: "", publishedAt: "", applicableYear: "", seo: { title: "", description: "" } }),
    ]);
    expect(a.author).toBeNull();
    expect(a.publishedAt).toBeNull();
    expect(a.applicableYear).toBeNull();
    expect(a.seo.title).toBeUndefined();
  });

  it("refuses to publish an article whose author was left blank", () => {
    const published = { ...draftArticle, status: "published", author: "", publishedAt: "2026-12-01", lastReviewedAt: "2026-12-01" };
    expect(() => loadCollection("insights", articleSchema, [entry(published)])).toThrow(/author/);
  });

  it("names the file when frontmatter is invalid", () => {
    expect(() => loadCollection("insights", articleSchema, [entry({ ...draftArticle, category: "x" })])).toThrow(
      /content\/insights\/an-article\.md/,
    );
  });

  it("rejects file names that are not lowercase-with-hyphens", () => {
    expect(() => loadCollection("insights", articleSchema, [entry(draftArticle, "Bad_Name")])).toThrow(/file name/);
  });

  it("requires author and dates before an article can be published", () => {
    expect(() =>
      loadCollection("insights", articleSchema, [entry({ ...draftArticle, status: "published" })]),
    ).toThrow(/author is required to publish/);

    const [a] = loadCollection("insights", articleSchema, [
      entry({
        ...draftArticle,
        status: "published",
        author: "Approved Author",
        publishedAt: "2026-04-01",
        lastReviewedAt: "2026-04-15",
      }),
    ]);
    expect(a.publishedAt).toBeInstanceOf(Date);
  });
});

describe("renderMarkdown", () => {
  it("renders Markdown and strips raw HTML", () => {
    const html = renderMarkdown("## Heading\n\n<script>alert(1)</script>\n\n- item");
    expect(html).toContain("<h2>Heading</h2>");
    expect(html).toContain("<li>item</li>");
    expect(html).not.toContain("<script>");
  });
});

describe("article links and LinkedIn post", () => {
  it("opens web links in a new tab and leaves in-page links alone", () => {
    const html = openLinksInNewTab(
      renderMarkdown("[ICAI](https://www.icai.org/) and [notes](#notes)"),
    );
    expect(html).toContain(
      '<a href="https://www.icai.org/" target="_blank" rel="noopener noreferrer">ICAI<span class="sr-only"> (opens in a new tab)</span></a>',
    );
    expect(html).toContain('<a href="#notes">notes</a>');
  });

  it("uses the publication date when Last reviewed is missing", () => {
    const a = articleSchema.parse({ ...draftArticle, status: "published", author: "A", publishedAt: "2026-12-01", lastReviewedAt: "" });
    expect(a.lastReviewedAt).toEqual(a.publishedAt);
  });

  it("uses the title as the cover description when it is missing", () => {
    const a = articleSchema.parse({ ...draftArticle, coverImage: "/images/insights/x.png", coverImageAlt: "" });
    expect(a.coverImageAlt).toBe(draftArticle.title);
  });

  it("accepts a LinkedIn link and rejects other sites", () => {
    const ok = articleSchema.safeParse({
      ...draftArticle,
      linkedinPost: "https://www.linkedin.com/posts/firm_post-123",
    });
    const bad = articleSchema.safeParse({
      ...draftArticle,
      linkedinPost: "https://example.com/post",
    });
    expect(ok.success).toBe(true);
    expect(bad.success).toBe(false);
  });
});

describe("Keystatic-edited collections", () => {
  it("treats an emptied service search description as missing", () => {
    const [service] = loadCollection("services", serviceSchema, [
      {
        file: "content/services/x.md",
        slug: "x",
        data: {
          title: "X",
          summary: "Summary",
          order: 1,
          status: "published",
          scope: ["One"],
          seo: { description: "" },
        },
        body: "",
      },
    ]);
    expect(service.seo.description).toBeUndefined();
  });

  it("loads the people, with the profile as the body", () => {
    const people = getPeople();
    expect(people.map((p) => p.slug)).toEqual(["pratheek-rg", "rudresh-s"]);
    // Only the founder's profile is shown on the home page.
    expect(people.filter((p) => p.homeProfile).map((p) => p.slug)).toEqual([
      "pratheek-rg",
    ]);
    expect(people[0].body.length).toBeGreaterThan(0);
  });

  it("hides draft vacancies", () => {
    expect(getVacancies().every((v) => v.status === "published")).toBe(true);
  });
});
