import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DraftBadge } from "@/components/DraftBadge";
import { site } from "@/config/site";
import { EngagementSteps } from "@/features/home/EngagementSteps";
import { FirmBento } from "@/features/home/FirmBento";
import { FounderSection } from "@/features/home/FounderSection";
import { ScrollHero } from "@/features/home/ScrollHero";
import { PortalMarquee } from "@/features/home/PortalMarquee";
import { ServiceScroller } from "@/features/home/ServiceScroller";
import { ArticleCard } from "@/features/insights/ArticleCard";
import { getArticles } from "@/features/insights/insights";
import { ContactBand } from "@/components/ContactBand";
import { getServices } from "@/features/services/services";
import { env } from "@/lib/env";

export default function HomePage() {
  const services = getServices();
  const articles = getArticles().slice(0, 3);
  const showTagline = site.tagline.approved || env.showDrafts;
  const showSteps = site.engagementSteps.approved || env.showDrafts;

  return (
    <>
      {/* Hero: one line per scroll step (name, descriptor, tagline, copy) */}
      <ScrollHero
        name={site.name}
        descriptor={site.descriptor}
        tagline={
          showTagline && (
            <>
              {site.tagline.text}
              {!site.tagline.approved && <DraftBadge />}
            </>
          )
        }
        copy={site.heroCopy ?? undefined}
      />

      {/* Moving band of the official portals under the hero (16 Dec 2026) */}
      <PortalMarquee />

      {/* Order: Hero, Our practice, Founder, Services, How an engagement
          begins, Insights, contact band (owner's choice, 14 Dec 2026). */}
      <FirmBento />

      {/* Founder: photo and profile (replaces the old profile page) */}
      <FounderSection />

      {/* Services scroller */}
      {services.length > 0 && (
        <section
          aria-labelledby="home-services"
          className="container-page pb-20 md:pb-28"
        >
          <ServiceScroller
            header={
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <h2
                  id="home-services"
                  className="text-h3 leading-tight md:text-h2"
                >
                  Services
                </h2>
              </div>
            }
            services={services.map((s) => ({
              slug: s.slug,
              title: s.title,
              summary: s.summary,
            }))}
          />
        </section>
      )}

      {/* How an engagement begins (draft copy) */}
      {showSteps && <EngagementSteps />}

      {/* Knowledge & Insights — hidden when no article is visible */}
      {articles.length > 0 && (
        <section>
          <div className="container-page pb-16 md:pb-20">
            <h2 className="text-h3 leading-tight md:text-h2">
              Knowledge &amp; Insights
            </h2>
            <div className="mt-8 grid gap-4">
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} headingLevel={3} />
              ))}
            </div>
            <div className="mt-6 flex justify-end pr-2">
              <Link
                href="/insights"
                className="group inline-flex items-center gap-1 text-sm font-medium text-ink"
              >
                All insights
                <ChevronRight
                  aria-hidden
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>
        </section>
      )}
      <ContactBand />
    </>
  );
}
