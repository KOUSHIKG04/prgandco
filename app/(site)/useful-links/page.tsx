import { ExternalLink } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Useful Links",
  description:
    "Official government and regulatory portals for tax and corporate compliance in India.",
  path: "/useful-links",
});

export default function UsefulLinksPage() {
  return (
    <PageLayout
      title="Useful Links"
      crumbs={[{ label: "Useful Links" }]}
      intro="Official portals of regulators and government departments. These are external websites; the firm is not responsible for their content."
    >
      <ul className="max-w-3xl border-t border-rule">
        {site.usefulLinks.map((l) => (
          <li key={l.url} className="border-b border-rule py-6">
            <a
              href={l.url}
              rel="noopener noreferrer"
              target="_blank"
              className="inline-flex items-center gap-2 text-lg font-medium text-charcoal underline decoration-charcoal/30 underline-offset-4 hover:decoration-charcoal"
            >
              {l.label}
              <ExternalLink
                aria-hidden
                size={15}
                strokeWidth={1.5}
                className="text-charcoal"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <p className="mt-1.5 text-sm text-slate">{l.description}</p>
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
