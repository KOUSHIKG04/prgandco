# PRG & Co. — Website

Statically generated Next.js 16 site for PRG & Co., Chartered Accountants, deployed to Cloudflare Workers.

> **Launch gate.** Do not make this site public until the proprietor has approved the ICAI compliance, the factual content and the privacy notice. See [docs/HANDOVER.md](docs/HANDOVER.md).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 22+) |
| `npm run dev` | Local dev server at http://localhost:3000; rebuilds content when Markdown changes |
| `npm run check` | Lint, type check, unit tests and production build |
| `npm test` | Unit tests (content rules, contact form, rate limiter) |
| `npm run preview` | Build for Cloudflare and run on the local Workers runtime (http://localhost:8787) |
| `npm run test:e2e` | Browser tests (5 widths, accessibility, links, menu, form state) against the Workers preview. Uses installed Edge; set `PW_CHANNEL=chrome` for Chrome |
| `npm run deploy` | Build and deploy to Cloudflare (only after approval) |

Copy `.env.example` to `.env.local` first. Locally `SHOW_DRAFTS=true` shows draft content with a "Draft" label.

## Structure

```
app/                 Routes only (thin): pages, sitemap.ts, robots.ts
components/          Site-wide UI: Header, Footer, PageLayout, Breadcrumb, navigation
features/
  insights/          Article schema, loader, ArticleCard, CategoryFilter
  services/          Service schema, loader, ServiceDirectory, independence note
  pages/             About / Privacy / Disclaimer loader and TextPage
  contact/           Enquiry form, server action, validation, spam checks, rate limit, email delivery
config/site.ts       Firm details (FRN, address, people, vacancies…). null = hidden
content/             Markdown content (edit here)
scripts/             build-content.mjs: compiles content/ to generated/content.json
lib/                 env flags, content helpers, SEO, formatting
tests/unit, tests/e2e
docs/                Architecture and handover notes
design/              Logo concepts (preview only, not used by the site)
```

## Editing content

All content is Markdown with a header block. Files are checked when the site builds; a missing or wrong field stops the build with the file name and the problem.

- **Firm details:** edit `config/site.ts`. Leave a value `null` until confirmed; it then appears automatically.
- **Articles:** `content/insights/<slug>.md`. File name = URL (lowercase-with-hyphens). Required fields: `title`, `summary`, `category` (`audit-assurance`, `internal-audit-risk`, `taxation-gst`, `corporate-llp`, `business-advisory`), `status`. To publish, set `status: published` **and** `author`, `publishedAt`, `lastReviewedAt` (YYYY-MM-DD). Optional: `applicableYear`, `references` (list of `label` + `url`), `seo`.
- **Services:** `content/services/<slug>.md` with `title`, `summary`, `order`, `status`, `scope`, `deliverables`; the body is the applicability note.
- **About / Privacy / Disclaimer:** `content/pages/*.md`.
- **Drafts** (`status: draft`) never appear on a production build and are never indexed. A section with nothing published is hidden from the menu.

Workflow: edit the file → `npm run dev` to check → commit and push → Cloudflare rebuilds. For a non-technical editor later, a Git-based CMS (Keystatic or Decap) can be added on top of these files without moving content.

## Environment variables

See `.env.example`. Pages are prerendered, so on Cloudflare set `SITE_URL`, `SITE_INDEXABLE`, `SHOW_DRAFTS`, `CONTACT_FORM_ENABLED` as **build** variables. `CONTACT_FORM_ENABLED` and the `RESEND_*` values are also needed at **runtime**; store `RESEND_API_KEY` as an encrypted secret. Never commit `.env.local`.

## Deployment (Cloudflare Workers)

1. Create a Cloudflare account and a GitHub organisation/account owned by the firm, both with two-factor login.
2. Push this repository to the firm's GitHub.
3. Cloudflare → Workers & Pages → Create → Import a repository. Build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`.
4. Set the build variables (production: `SHOW_DRAFTS=false`, `SITE_INDEXABLE=false` until launch approval).
5. Protect the `*.workers.dev` and preview URLs with Cloudflare Access (Zero Trust → Access → Applications) until launch.
6. **Before the first deploy run** `npm run check`, `npm run preview` and `npm run test:e2e`, and fix any failure.
7. Domain: add the domain to Cloudflare, change the registrar's nameservers to Cloudflare's, then Settings → Domains & Routes → Add custom domain. Set `SITE_URL`, then `SITE_INDEXABLE=true` only after approval.

### Contact form
It stays disabled until all of these are true: a Resend account (or replacement) is approved and its sending domain is verified (SPF/DKIM records in Cloudflare DNS); `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` are set; the privacy notice is approved and published; then set `CONTACT_FORM_ENABLED=true`. The built-in rate limit is per Worker instance; add a Cloudflare WAF rate-limiting rule for `POST /contact` before enabling.

## Security, backup and rollback

- Secrets only in Cloudflare environment settings; `.env*` is git-ignored.
- Security headers (CSP, frame denial, nosniff, referrer policy, HSTS) are set in `next.config.ts`.
- No analytics, cookies or trackers. Enquiry content is never logged.
- **Backup:** the Git repository is the complete backup of code and content. Keep a second remote or a periodic `git bundle create prgandco.bundle --all`. Firm emails are held by the email provider.
- **Restore:** clone the repository, `npm install`, set environment variables, deploy.
- **Rollback:** Cloudflare → Workers & Pages → (site) → Deployments → select an earlier version → Rollback. Or `git revert` the bad commit and push.
