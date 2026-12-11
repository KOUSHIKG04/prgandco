# CLAUDE.md: working on the PRG & Co. website

Read this first. It is the handover for any Claude (or other AI) session that works on this repository, from any account. The owner of the repository decides what gets changed; this file says how.

@AGENTS.md

## What this is

The website of **PRG & Co., Chartered Accountants** (Bengaluru, India). Partner: Pratheek RG. A static, conservative site for an ICAI member firm: Home, About, Services (6), Insights (articles), Useful links, Careers, Contact, Privacy, Disclaimer.

Read next, in this order:
1. [README.md](README.md): commands, folder structure, content editing, Keystatic, environment variables, deployment.
2. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the code is organised and why (dependency rules, decisions).
3. [docs/HANDOVER.md](docs/HANDOVER.md): what is still missing, what is still draft, and what must be approved before launch.

## Rules that are never broken

**ICAI ethics (Chartered Accountants may not advertise).** The site informs; it never sells. No:
- testimonials, client names or client logos
- "Why choose us", rankings, claims of being the best, leading or trusted
- statistics or numbers about the firm (years, clients, success rates)
- pricing, discounts, offers or calls to action like "Get a free consultation"
- stock photos of people

**Never invent firm facts.** Every firm detail lives in `config/site.ts`, and `null` means "not provided, hide it". If something is unknown (establishment year, hours, qualifications, membership number), leave it `null` and say so. Do not guess.

**Draft copy stays marked as draft.** Text written by an AI that the firm has not approved carries an `approved: false` flag or `status: draft`, and shows a "Draft" badge in preview. Only the owner changes it to approved.

**Ask the owner before you:**
- deploy, publish, buy a domain, or connect any paid or external service (email, analytics, forms)
- turn on `SITE_INDEXABLE` or `CONTACT_FORM_ENABLED`
- add a logo to the site (concepts in `design/` are previews only)
- push to `main` or rewrite git history

**Secrets.** `.env` and `.env.local` are git-ignored and must never be committed or pasted anywhere. `.env.example` lists the variable names only.

**Commits.** Plain, descriptive messages in the imperative ("Add …", "Fix …"). **Never add a `Co-Authored-By: Claude` line or any AI attribution.** The owner signs commits with an SSH key that has a passphrase. If your session cannot sign, prepare the commands and let the owner run them.

## Owner's working preferences

- Short, direct answers. Show what changed and how it was checked.
- Do not run the full build or the browser test suite after every small change. Run `npm run check`, `npm run preview` and `npm run test:e2e` **before hosting or deploying**. For small changes, a type check and unit tests are enough.
- Keep the existing design and colours unless asked. Make the smallest change that does the job.
- The shadcn **accordion** is installed (`components/ui/accordion.tsx`) but not used yet. The owner will say where it goes.

## Stack

- **Next.js 16.5** (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4. This Next.js has breaking changes from older versions: check `node_modules/next/dist/docs/` before using an API (see AGENTS.md).
- **shadcn/ui on Base UI** (`@base-ui/react`, style "base-rhea"). Base UI composes with the `render` prop, **not** `asChild`. Components live in `components/ui/`. Add more with `npx shadcn@latest add <name>`.
- **Content:** Markdown in `content/` → `scripts/build-content.mjs` → `generated/content.json` (git-ignored) → validated with Zod in `features/*`. `npm run dev`, `build`, `test` and `typecheck` regenerate it automatically.
- **Keystatic** (`keystatic.config.ts`) edits Insights articles at `/keystatic`.
- **Hosting:** a private preview is on Vercel (`prgandco.vercel.app`). The plan is Cloudflare Workers through OpenNext (`wrangler.jsonc`, `open-next.config.ts`) with the firm's own domain, once approved.
- **Tests:** Vitest (`tests/unit`), Playwright with axe (`tests/e2e`).

## Design system

- Colours (in `app/globals.css` under `@theme`): navy `#10243d`, navy-soft `#2a3d55`, charcoal `#263238` (text), slate `#4a5866`, mist `#f2f4f7`, rule `#d9dee5`, gold `#b49a65` (accents only, never small text on white), gold-deep `#7a6337`, gold-soft `#f3eee3`. The shadcn tokens (`--primary`, `--border` and others) map to these colours. There is no dark mode.
- Square corners everywhere (`--radius: 0`).
- Font: **Inter** for all text. **Libre Baskerville** only for the "PRG & Co." wordmark.
- Accessibility target is WCAG 2.2 AA. Check widths 360, 390, 768, 1024 and 1440 px for overflow. Inputs have visible 3:1 borders, and every control needs an accessible name.

## Where things live

| Change | File |
|---|---|
| Firm details, people, phone numbers, map, LinkedIn, useful links | `config/site.ts` |
| Service pages | `content/services/*.md` |
| Articles | `content/insights/*.md` (or `/keystatic`) |
| About, Privacy, Disclaimer text | `content/pages/*.md` |
| Home page | `app/(site)/page.tsx`, `features/home/` |
| Header, navigation, Services dropdown | `components/SiteNav.tsx`, `components/site-navigation.ts` |
| Footer | `components/Footer.tsx` |
| Contact page and form | `app/(site)/contact/page.tsx`, `features/contact/` |
| Security headers (CSP) | `next.config.ts` |
| Article fields (site and editor) | `features/insights/insights.ts` **and** `keystatic.config.ts`; keep the two in step |

Public pages are in the `app/(site)/` route group, which adds the header and footer. `app/keystatic/` and `app/api/keystatic/` are the editor and sit outside that group.

## Lessons already learned (save yourself the time)

- **After moving or renaming routes**, run `npm run typecheck`. It runs `next typegen`, which refreshes the route types in `.next/types`; plain `tsc` reports stale errors.
- **Windows:** stop the dev server before `git mv` of folders under `app/`, or you get "Permission denied".
- **Keystatic writes empty fields as `""` and cannot read `null`.** The article schema turns `""` into empty values. Do not put `null` in article front matter.
- **Keystatic in GitHub mode moves the local editor from `localhost` to `127.0.0.1`.** That is why `allowedDevOrigins: ["127.0.0.1"]` is in `next.config.ts`. Without it the editor page is blank.
- **The editor has its own CSP** (`editorCsp` in `next.config.ts`). In GitHub mode the browser talks to `api.github.com` and downloads files from `raw.githubusercontent.com`. If the editor shows "Failed to fetch" or empty list columns, check the browser console for a CSP block first. Keystatic hides these errors.
- **In GitHub mode, a Keystatic save is a commit on GitHub `main`, not a local file change.** Vercel rebuilds from it; run `git pull` to see it locally, and pull before committing local work. Articles pasted in from AI chats can carry leftover chat text: check published articles. The "empty string passed to href" console warning in the editor comes from inside Keystatic (development only) and is harmless.
- Keystatic's request for Google Fonts is blocked on purpose (no third-party requests). The editor falls back to a system font.
- **The Keystatic GitHub App secrets are in `.env`** (written by Keystatic's setup screen). `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` is in `.env.local`. Without GitHub mode, a production build switches the editor off (404) on purpose, because local mode has no login.
- **Base UI checkbox:** the `id` moves to a hidden input, so label it with `aria-labelledby`.
- **NavigationMenu** renders its own `<nav>`. Inside the header's `<nav>`, use `render={<div />}`.

## Before you finish a change

1. `npm run typecheck` and `npm test` (and `npx eslint <changed folders>`).
2. Look at the page in a browser at a mobile width and a desktop width if the change is visible.
3. **Before every commit, bring the handover docs up to date** and include them in the same commit:
   - `CLAUDE.md`: new rules, owner preferences, file locations or lessons learned.
   - `docs/HANDOVER.md`: open items closed or added, draft approvals, and the verification status (what was tested, and when).
   - `README.md` and `docs/ARCHITECTURE.md`: if a command, folder, setting or decision changed.

   If nothing in them is affected, say so to the owner instead of skipping silently.
4. Tell the owner what changed, what was checked, and what was not.
