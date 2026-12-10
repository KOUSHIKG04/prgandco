import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ArchitecturalMark } from "@/components/ArchitecturalMark";
import { DraftBadge } from "@/components/DraftBadge";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import { cn } from "@/components/ui/kgcraft-utils";
import { site } from "@/config/site";
import { ServiceScroller } from "@/features/home/ServiceScroller";
import { ArticleCard } from "@/features/insights/ArticleCard";
import { getArticles } from "@/features/insights/insights";
import { getPage } from "@/features/pages/pages";
import { getServices } from "@/features/services/services";
import { env } from "@/lib/env";

export default function HomePage() {
  const about = getPage("about");
  const services = getServices();
  const articles = getArticles().slice(0, 3);
  const showTagline = site.tagline.approved || env.showDrafts;
  const showSteps = site.engagementSteps.approved || env.showDrafts;

  return (
    <>
      {/* Hero: dark panel + two tiles */}
      <section className="container-page grid gap-3 pt-6 pb-16 md:pb-24 lg:grid-cols-[1fr_20rem]">
        <div className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden bg-navy p-7 sm:p-10 lg:min-h-[38rem]">
          <ArchitecturalMark accent={false} className="pointer-events-none absolute -right-16 -bottom-10 -z-10 w-[34rem] text-white/[0.07]" />

          {/* Thin rules with practice-area tags (decorative) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
            <span className="absolute top-0 left-[30%] h-14 w-px bg-white/20" />
            <span className="eyebrow absolute top-14 left-[30%] -translate-x-1/2 bg-gold-soft px-2 py-1 text-navy">
              Audit
            </span>
            <span className="absolute top-0 right-[14%] h-24 w-px bg-white/20" />
            <span className="eyebrow absolute top-24 right-[14%] translate-x-1/2 border border-white/30 px-2 py-1 text-white/80">
              Taxation
            </span>
            <span className="absolute top-32 right-[14%] bottom-0 w-px bg-white/10" />
          </div>

          <h1 className="text-[2.75rem] leading-[1.02] font-normal tracking-[-0.03em] sm:text-[4rem] lg:text-[4.75rem]">
            <span className="block text-white/55">{site.name}</span>{" "}
            <span className="block text-white">{site.descriptor}</span>
          </h1>
          {showTagline && (
            <p className="mt-6 flex flex-wrap items-center gap-3 font-medium text-gold">
              {site.tagline.text}
              {!site.tagline.approved && <DraftBadge tone="dark" />}
            </p>
          )}
          <p className="mt-5 max-w-[46ch] text-[0.9375rem] leading-relaxed text-white/75">{site.heroCopy}</p>
          {about && (
            <Link
              href="/about"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "mt-8 h-11 gap-3 self-start bg-white/10 px-5 text-white ring-white/20 hover:bg-white/20 hover:text-white",
              )}
            >
              <span className="eyebrow">Firm profile</span>
              <ArrowRight aria-hidden size={16} strokeWidth={1.5} />
            </Link>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
          {/* Practice areas tile */}
          <Link
            href={services.length > 0 ? "/services" : "/useful-links"}
            className="group relative isolate flex min-h-60 flex-col justify-between overflow-hidden bg-gold-soft p-6"
          >
            <DiamondPattern />
            <div className="flex items-start justify-between gap-4">
              <p className="text-xl leading-tight text-navy">
                {services.length > 0 ? (
                  <>
                    Practice
                    <br />
                    areas
                  </>
                ) : (
                  <>
                    Official
                    <br />
                    portals
                  </>
                )}
              </p>
              <ArrowUpRight
                aria-hidden
                size={26}
                strokeWidth={1.25}
                className="text-navy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
            <p className="self-end text-6xl font-light tracking-tight text-navy">
              {String(services.length > 0 ? services.length : site.usefulLinks.length).padStart(2, "0")}
            </p>
          </Link>

          {/* Office tile */}
          <Link href="/contact" className="group relative isolate flex min-h-60 flex-col overflow-hidden bg-mist">
            <ArchitecturalMark accent={false} className="pointer-events-none absolute -top-6 left-1/2 -z-10 w-[26rem] -translate-x-1/2 text-navy/15" />
            <div className="mx-4 mt-auto mb-4 bg-white p-5 shadow-[0_10px_30px_-18px_rgb(16_36_61/0.35)]">
              <p className="eyebrow text-gold-deep">Office</p>
              <p className="mt-2 text-[0.9375rem] leading-snug text-charcoal">
                {site.contact.address ? site.contact.address.split("\n").slice(-2).join(" ") : "Contact the office"}
              </p>
              <span className="mt-4 grid size-7 place-items-center bg-navy text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight aria-hidden size={14} strokeWidth={1.75} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Intro row */}
      {about && (
        <section className="container-page grid gap-10 pb-16 md:grid-cols-[1.2fr_1fr] md:gap-16 md:pb-20">
          <div>
            <h2 className="text-[2rem] leading-[1.15] font-normal tracking-[-0.02em] md:text-[2.5rem]">
              A Chartered Accountancy
              <br className="hidden sm:block" /> practice in Bengaluru.
            </h2>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-8 gap-3 px-4")}
            >
              <span className="text-[0.8125rem]">Contact the office</span>
              <ArrowRight aria-hidden size={15} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="md:border-l md:border-rule md:pl-10">
            <p className="eyebrow inline-block bg-gold-soft px-2 py-1 text-gold-deep">The firm</p>
            <p className="mt-5 max-w-[48ch] leading-relaxed text-charcoal">
              {site.name} is a firm of Chartered Accountants in practice. Engagements are undertaken in accordance
              with the Code of Ethics and the Standards issued by the Institute of Chartered Accountants of India.
            </p>
            <Link href="/about" className="link mt-5 inline-block text-sm font-medium">
              About the firm
            </Link>
          </div>
        </section>
      )}

      {/* Services scroller */}
      {services.length > 0 && (
        <section aria-labelledby="home-services" className="container-page pb-20 md:pb-28">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="home-services" className="eyebrow text-slate">
              Services
            </h2>
            <Link href="/services" className="link text-sm font-medium">
              All services
            </Link>
          </div>
          <ServiceScroller services={services.map((s) => ({ slug: s.slug, title: s.title, summary: s.summary }))} />
        </section>
      )}

      {/* Statement + official portals */}
      <section className="container-page pb-20 text-center md:pb-28">
        <p className="mx-auto max-w-[30ch] bg-linear-to-b from-navy from-30% to-[#8a95a3] bg-clip-text text-[1.75rem] leading-[1.25] tracking-[-0.02em] text-transparent md:text-[2.25rem]">
          Work is carried out in accordance with the Code of Ethics and the Standards issued by the Institute of
          Chartered Accountants of India.
        </p>
        <h2 className="eyebrow mt-14 text-slate">Official portals</h2>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 md:gap-x-6">
          {site.usefulLinks.map((l) => (
            <li key={l.url}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                title={l.label}
                className="group flex items-center gap-3 px-1 py-2 text-[0.9375rem] font-medium text-navy"
              >
                <span aria-hidden="true" className="text-rule transition-colors group-hover:text-gold">
                  [
                </span>
                <span className="decoration-gold underline-offset-4 group-hover:underline">{l.short}</span>
                <span className="sr-only">: {l.label} (opens in a new tab)</span>
                <span aria-hidden="true" className="text-rule transition-colors group-hover:text-gold">
                  ]
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* How an engagement begins (draft copy) */}
      {showSteps && (
        <section aria-labelledby="home-steps" className="container-page pb-20 md:pb-28">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <h2 id="home-steps" className="eyebrow text-slate">
              How an engagement begins
            </h2>
            {!site.engagementSteps.approved && <DraftBadge />}
          </div>
          <ol className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4 lg:items-end lg:gap-0 lg:bg-transparent">
            <li className="lg:h-72">
              <Link
                href="/contact"
                className="group flex h-full min-h-48 flex-col justify-between bg-gold-soft p-6 transition-colors hover:bg-[#ece4d2]"
              >
                <ArrowUpRight
                  aria-hidden
                  size={34}
                  strokeWidth={1}
                  className="self-end text-navy transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span className="text-lg text-navy">Contact the office</span>
              </Link>
            </li>
            {site.engagementSteps.items.map((step, i) => (
              <li
                key={step.title}
                className={cn(
                  "flex min-h-40 flex-col justify-end border-rule bg-mist p-6 lg:border-l",
                  ["lg:h-44", "lg:h-56", "lg:h-64"][i],
                )}
              >
                <span className="eyebrow text-gold-deep">Step {i + 1}</span>
                <h3 className="mt-2 text-lg font-normal text-navy">{step.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Knowledge & Insights — hidden when no article is visible */}
      {articles.length > 0 && (
        <section className="border-t border-rule">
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

/** Pale gold diamond grid, fading toward the top (decorative). */
function DiamondPattern() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/4 w-full text-gold [mask-image:linear-gradient(to_top,black,transparent)]"
    >
      <defs>
        <pattern id="diamonds" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect x="11" y="3" width="11" height="11" transform="rotate(45 11 3)" fill="currentColor" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#diamonds)" />
    </svg>
  );
}
