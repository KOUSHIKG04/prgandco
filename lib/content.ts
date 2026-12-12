import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import { z } from "zod";
import generated from "@/generated/content.json";
import { env } from "./env";

export const statusSchema = z.enum(["draft", "published"]);
export type Status = z.infer<typeof statusSchema>;

/** Published content is always visible; drafts only in a private preview build. */
export function isVisible(
  status: Status,
  showDrafts: boolean = env.showDrafts,
) {
  return status === "published" || showDrafts;
}

export type RawEntry = {
  file: string;
  slug: string;
  data: unknown;
  body: string;
};
export type Collection = keyof typeof generated;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Validates the entries of one content collection (compiled from content/<name>/*.md
 * by scripts/build-content.mjs) and returns each with its `slug` and Markdown `body`.
 * Invalid content fails the build, naming the file and the problem.
 */
export function loadCollection<S extends z.ZodType>(
  name: Collection,
  schema: S,
  entries: RawEntry[] = generated[name] as RawEntry[],
): Array<z.infer<S> & { slug: string; body: string }> {
  return entries.map(({ file, slug, data, body }) => {
    if (!SLUG.test(slug))
      throw new Error(`${file}: file name must be lowercase-with-hyphens.`);
    const parsed = schema.safeParse(data);
    if (!parsed.success)
      throw new Error(`${file}:\n${z.prettifyError(parsed.error)}`);
    return Object.assign({}, parsed.data as z.infer<S>, { slug, body });
  });
}

/** Converts trusted, repository-authored Markdown to sanitised HTML. */
export function renderMarkdown(markdown: string): string {
  return remark()
    .use(remarkGfm)
    .use(remarkHtml)
    .processSync(markdown)
    .toString();
}

/**
 * Makes every web link (http/https) in rendered HTML open in a new tab, with
 * rel="noopener noreferrer" and a hidden "(opens in a new tab)" for screen
 * readers. Links inside the page (#…) and site paths (/…) are left alone.
 */
export function openLinksInNewTab(html: string): string {
  return html.replace(
    /<a href="(https?:\/\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g,
    (_, href: string, attrs: string, text: string) =>
      `<a href="${href}"${attrs} target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (opens in a new tab)</span></a>`,
  );
}
