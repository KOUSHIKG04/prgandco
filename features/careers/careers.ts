import { z } from "zod";
import { isVisible, loadCollection, statusSchema } from "@/lib/content";

/**
 * Vacancies: content/careers/*.md (edited in Keystatic). The Markdown body is
 * the description. Drafts are hidden on the public site.
 */
const vacancySchema = z.object({
  title: z.string().min(1),
  location: z.string().min(1),
  /** How to apply, e.g. an approved email address. No public CV uploads. */
  howToApply: z.string().min(1),
  status: statusSchema,
});

export function getVacancies() {
  return loadCollection("careers", vacancySchema).filter((v) =>
    isVisible(v.status),
  );
}
