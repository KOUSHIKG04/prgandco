import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { ArchitecturalMark } from "@/components/ArchitecturalMark";
import { DraftBadge } from "@/components/DraftBadge";
import { buttonVariants } from "@/components/ui/kgcraft-button-variants";
import { cn } from "@/components/ui/kgcraft-utils";
import { site } from "@/config/site";
import { HeroSlides } from "@/features/home/HeroSlides";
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
  const descriptorWords = site.descriptor.split(" ");
  const descriptorLast = descriptorWords.pop();
  const descriptorHead = descriptorWords.join(" ");

  return (
    <>
      {/* Hero: full-width navy panel (statement slider, large headline, copy and scroll cue) */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <HeroBackdrop />
        <div className="container-page flex min-h-[40rem] flex-col pt-12 pb-8 sm:pt-16 lg:min-h-[calc(100svh-4.5rem)]">
          <HeroSlides
            slides={services.map((s) => ({
              href: `/services/${s.slug}`,
              title: s.title,
            }))}
          />

          <div className="mt-auto grid gap-10 pt-16 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <h1 className="text-[3rem] leading-[0.98] font-semibold tracking-[-0.04em] text-white sm:text-[4.5rem] lg:text-[5.5rem]">
              <span className="block text-white/60">{site.name}</span>
              <span className="block">
                {descriptorHead}{" "}
                <em className="font-semibold text-gold">{descriptorLast}.</em>
              </span>
            </h1>

            <div className="lg:pb-3 lg:text-right">
              {showTagline && (
                <p className="flex flex-wrap items-center gap-3 font-medium text-gold lg:justify-end">
                  {site.tagline.text}
                  {!site.tagline.approved && <DraftBadge tone="dark" />}
                </p>
              )}
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/80 lg:ml-auto lg:max-w-[42ch]">
                {site.heroCopy}
              </p>
              <div className="mt-7 flex items-center gap-6 lg:justify-end">
                {about && (
                  <Link
                    href="/about"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-11 gap-3 bg-white/10 px-5 text-white ring-white/20 hover:bg-white/20 hover:text-white",
                    )}
                  >
                    <span className="eyebrow">Firm profile</span>
                    <ArrowRight aria-hidden size={16} strokeWidth={1.5} />
                  </Link>
                )}
                <a
                  href="#home-next"
                  className="group flex items-center gap-3 text-white/70 hover:text-white"
                >
                  <span className="eyebrow">Scroll</span>
                  <span className="grid size-10 place-items-center border border-white/30 transition-transform group-hover:translate-y-0.5">
                    <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Facts strip */}
          <div className="mt-12 grid border-t border-white/15 pt-5 text-sm text-white/75 sm:grid-cols-2">
            {services.length > 0 && (
              <Link
                href="/services"
                className="group flex items-center gap-3 py-2 hover:text-white"
              >
                <span className="text-2xl font-light text-white tabular-nums">
                  {String(services.length).padStart(2, "0")}
                </span>
                <span className="eyebrow">Practice areas</span>
                <ArrowUpRight
                  aria-hidden
                  size={16}
                  strokeWidth={1.5}
                  className="text-gold transition-transform group-hover:-translate-y-0.5"
                />
              </Link>
            )}
            {site.contact.address && (
              <Link
                href="/contact"
                className="group flex items-center gap-3 py-2 hover:text-white sm:justify-end"
              >
                <span className="eyebrow text-gold">Office</span>
                <span>
                  {site.contact.address.split("\n").slice(-2).join(" ")}
                </span>
                <ArrowRight
                  aria-hidden
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            )}
          </div>
        </div>
      </section>
      <div id="home-next" className="scroll-mt-20 pt-16 md:pt-24" />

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
              className={cn(
                buttonVariants({ variant: "primary", size: "md" }),
                "mt-8 gap-3 px-4",
              )}
            >
              <span className="text-[0.8125rem]">Contact the office</span>
              <ArrowRight aria-hidden size={15} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="md:border-l md:border-rule md:pl-10">
            <p className="eyebrow inline-block bg-gold-soft px-2 py-1 text-gold-deep">
              The firm
            </p>
            <p className="mt-5 max-w-[48ch] leading-relaxed text-charcoal">
              {site.name} is a firm of Chartered Accountants in practice.
              Engagements are undertaken in accordance with the Code of Ethics
              and the Standards issued by the Institute of Chartered Accountants
              of India.
            </p>
            <Link
              href="/about"
              className="link mt-5 inline-block text-sm font-medium"
            >
              About the firm
            </Link>
          </div>
        </section>
      )}

      {/* Services scroller */}
      {services.length > 0 && (
        <section
          aria-labelledby="home-services"
          className="container-page pb-20 md:pb-28"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="home-services" className="eyebrow text-slate">
              Services
            </h2>
            <Link href="/services" className="link text-sm font-medium">
              All services
            </Link>
          </div>
          <ServiceScroller
            services={services.map((s) => ({
              slug: s.slug,
              title: s.title,
              summary: s.summary,
            }))}
          />
        </section>
      )}

      {/* Statement + official portals */}
      <section className="container-page pb-20 text-center md:pb-28">
        <p className="mx-auto max-w-[30ch] bg-linear-to-b from-navy from-30% to-[#8a95a3] bg-clip-text text-[1.75rem] leading-[1.25] tracking-[-0.02em] text-transparent md:text-[2.25rem]">
          Work is carried out in accordance with the Code of Ethics and the
          Standards issued by the Institute of Chartered Accountants of India.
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
                <span
                  aria-hidden="true"
                  className="text-rule transition-colors group-hover:text-gold"
                >
                  [
                </span>
                <span className="decoration-gold underline-offset-4 group-hover:underline">
                  {l.short}
                </span>
                <span className="sr-only">
                  : {l.label} (opens in a new tab)
                </span>
                <span
                  aria-hidden="true"
                  className="text-rule transition-colors group-hover:text-gold"
                >
                  ]
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* How an engagement begins (draft copy) */}
      {showSteps && (
        <section
          aria-labelledby="home-steps"
          className="container-page pb-20 md:pb-28"
        >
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
                <h3 className="mt-2 text-lg font-normal text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate">
                  {step.text}
                </p>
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
              <h2 className="text-[1.75rem] leading-tight md:text-[2rem]">
                Knowledge &amp; Insights
              </h2>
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
/** Decorative hero background: a faint column grid and the firm's colonnade mark. */
function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_85%_110%,rgb(180_154_101/0.18),transparent_60%)]" />
      <div className="container-page grid h-full grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "border-l border-white/[0.06]",
              i >= 4 && "hidden lg:block",
            )}
          />
        ))}
      </div>
      <ArchitecturalMark
        accent={false}
        className="absolute -right-24 -bottom-16 w-[40rem] text-white/[0.06] lg:right-0 lg:w-[56rem]"
      />
    </div>
  );
}
