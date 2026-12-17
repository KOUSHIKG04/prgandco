# Architecture

Framed with the project's `vaastu` skill (Design mode): the simplest structure that meets the brief, with explicit ownership.

## Shape
One Next.js application, statically generated. The only server code is the contact-form server action. No database, CMS service, analytics or third-party scripts.

```
content/*.md ──build-content.mjs──▶ generated/content.json ──zod──▶ features/* ──▶ app/ routes (static HTML)
config/site.ts ────────────────────────────────────────────────▶ components / pages
Contact form ─▶ features/contact/actions.ts (server) ─▶ validate, spam check, rate limit ─▶ Resend (when enabled)
```

## Ownership and dependency rules
- `app/` routes are thin: they load data from a feature and render it.
- `features/<name>` owns its schema, loader and components. Features do not import each other.
- `components/` holds site-wide UI only; `components/site-navigation.ts` composes features to build menus.
- `lib/` is the lowest layer (env, content helpers, SEO, formatting) and imports no feature.
- `config/site.ts` is the single source of firm facts, except people and vacancies, which are content (`content/people/`, `content/careers/`) so they can be edited in Keystatic.

## Decisions
1. **Markdown in git, edited through Keystatic.** Content stays in versioned, reviewable Markdown files. Keystatic (open source, no hosted service) adds an editing screen for non-technical staff on top of the same files; in GitHub mode each save is a commit, so Cloudflare rebuilds the static site. Editable there: Insights articles, Services, the About page text, People and Careers (vacancies); Privacy, Disclaimer and `config/site.ts` stay code-edited. The editor is off in any production build that is not in GitHub mode, because local mode has no login. Public pages live in the `(site)` route group so the editor renders without the site layout.
2. **Cache Components off; classic static generation.** With Cache Components, a dynamic route must prerender at least one page, but at launch there may be zero published articles. Static generation with `dynamicParams = false` is simpler and lets unknown URLs return 404. *Revisit if* personalised or frequently changing content appears.
3. **Content compiled to JSON at build time.** Cloudflare Workers has no filesystem, and the worker can render the layout per request, so runtime `fs` calls failed in testing. The build script removes runtime file access on any host.
4. **Cloudflare Workers via OpenNext, static-assets cache.** No revalidation is needed, so no R2/KV is required. The free plan allows commercial use.
5. **Draft visibility is a build flag.** `SHOW_DRAFTS=true` for private review; it forces `noindex`. Production shows only `status: published`.
6. **Contact delivery is honest.** Disabled by default; with no provider configured it reports failure, never success.
7. **Typography and colour.** Inter for text (16 Dec 2026, after rogo.com; earlier Manrope); Libre Baskerville for the "PRG & Co." wordmark and, from 17 Dec 2026, for h1/h2 headings. Forest palette (ink `#0f362a`, greens `#135b45` / `#5cc497`, dark panels `bg-ink-glow`), replacing Charcoal & Teal on 16 Dec 2026 (which replaced navy and gold on 11 Dec 2026). Fonts are self-hosted through `next/font`, so no request goes to Google.

## Known limits
- In-memory rate limit is per Worker instance (add a WAF rule before enabling the form).
- The form needs JavaScript (the spam timing field is set in the browser); without JS submissions are rejected with a clear message.
- CSP allows inline scripts, because Next.js static pages need them without nonces.
