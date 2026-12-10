import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchitecturalMark } from "@/components/ArchitecturalMark";
import { DraftBadge } from "@/components/DraftBadge";
import { site } from "@/config/site";
import { ArticleCard } from "@/features/insights/ArticleCard";
import { getArticles } from "@/features/insights/insights";
import { getPage } from "@/features/pages/pages";
import { getServices } from "@/features/services/services";
import { env } from "@/lib/env";

export default function HomePage() {
  const about = getPage("about");
  const hasServices = getServices().length > 0;
  const articles = getArticles().slice(0, 3);
  const showTagline = site.tagline.approved || env.showDrafts;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-rule">
        <div className="container-page grid items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:py-24 lg:py-28">
          <div>
            <h1 className="text-[2.5rem] leading-[1.08] sm:text-[3.25rem] lg:text-[4rem]">
              {site.name}{" "}
              <span className="mt-3 block text-[1.375rem] font-normal tracking-[0.01em] text-slate sm:text-[1.625rem]">
                {site.descriptor}
              </span>
            </h1>
            {showTagline && (
              <p className="mt-8 flex flex-wrap items-center gap-3 text-lg font-medium text-gold-deep">
                {site.tagline.text}
                {!site.tagline.approved && <DraftBadge className="" />}
              </p>
            )}
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-charcoal">{site.heroCopy}</p>
            {about && (
              <Link
                href="/about"
                className="mt-10 inline-flex min-h-12 items-center gap-2 border border-navy px-6 text-sm font-medium tracking-wide text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Firm profile
                <ArrowRight aria-hidden size={16} strokeWidth={1.5} />
              </Link>
            )}
          </div>
          <ArchitecturalMark className="mx-auto w-full max-w-md text-navy/70 md:max-w-none" />
        </div>
      </section>

      {/* Firm profile + neutral services link */}
      {(about || hasServices) && (
        <section className="bg-mist">
          <div className="container-page grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-20">
            {about && (
              <div>
                <h2 className="text-[1.75rem] leading-tight md:text-[2rem]">The firm</h2>
                <p className="mt-5 max-w-[56ch] leading-relaxed text-charcoal">
                  {site.name} is a firm of Chartered Accountants in practice. Engagements are undertaken in
                  accordance with the Code of Ethics and the Standards issued by the Institute of Chartered
                  Accountants of India.
                </p>
                <Link href="/about" className="link mt-6 inline-block text-sm font-medium">
                  About the firm
                </Link>
              </div>
            )}
            {hasServices && (
              <div>
                <h2 className="text-[1.75rem] leading-tight md:text-[2rem]">Services</h2>
                <p className="mt-5 max-w-[56ch] leading-relaxed text-charcoal">
                  Factual information on the areas in which the firm practises, including scope and applicable
                  independence considerations, is available in the Services section.
                </p>
                <Link href="/services" className="link mt-6 inline-block text-sm font-medium">
                  View services
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Knowledge & Insights — hidden when no article is visible */}
      {articles.length > 0 && (
        <section>
          <div className="container-page py-16 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[1.75rem] leading-tight md:text-[2rem]">Knowledge &amp; Insights</h2>
              <Link href="/insights" className="link text-sm font-medium">
                All insights
              </Link>
            </div>
            <div className="mt-8 border-b border-rule">
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} headingLevel={3} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
