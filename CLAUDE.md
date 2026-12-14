# CLAUDE.md: working on the PRG & Co. website

Read this first. It is the handover for any Claude (or other AI) session that works on this repository, from any account. The owner of the repository decides what gets changed; this file says how.

@AGENTS.md

## What this is

The website of **PRG & Co., Chartered Accountants** (Bengaluru, India). Founder & Partner: Pratheek RG; Head – Tax Litigation & Regulatory Practice: Rudresh S. A static, conservative site for an ICAI member firm: Home, About, Services (7 practice areas), Insights (articles), Useful links, Careers, Contact, Privacy, Disclaimer.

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

**Never invent firm facts.** Every firm detail lives in `config/site.ts` (people and vacancies: `content/people/` and `content/careers/`, edited in Keystatic), and `null` means "not provided, hide it". If something is unknown (establishment year, hours, qualifications, membership number), leave it `null` and say so. Do not guess.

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
- The shadcn **accordion** (`components/ui/accordion.tsx`) is used on the Services page (`features/services/ServiceAccordion.tsx`), at the owner's request on 11 Dec 2026; two columns side by side on desktop (12 Dec 2026).
- The shadcn **dropdown menu** (`components/ui/dropdown-menu.tsx`, installed 11 Dec 2026) drives the About and Services menus in the header on desktop (opens on hover). In the mobile menu the same sections open inline below their row (`MobileSection` in `SiteNav.tsx`). `components/ui/navigation-menu.tsx` is no longer used.

## Stack

- **Next.js 16.5** (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4. This Next.js has breaking changes from older versions: check `node_modules/next/dist/docs/` before using an API (see AGENTS.md).
- **shadcn/ui on Base UI** (`@base-ui/react`, style "base-rhea"). Base UI composes with the `render` prop, **not** `asChild`. Components live in `components/ui/`. Add more with `npx shadcn@latest add <name>`.
- **Content:** Markdown in `content/` → `scripts/build-content.mjs` → `generated/content.json` (git-ignored) → validated with Zod in `features/*`. `npm run dev`, `build`, `test` and `typecheck` regenerate it automatically.
- **Keystatic** (`keystatic.config.ts`) edits Insights articles, Services, the About page text, People and Careers (vacancies) at `/keystatic` (14 Dec 2026). Each collection has a zod schema in `features/*`; keep the two in step.
- **Hosting:** a private preview is on Vercel (`prgandco.vercel.app`). The plan is Cloudflare Workers through OpenNext (`wrangler.jsonc`, `open-next.config.ts`) with the firm's own domain, once approved.
- **Tests:** Vitest (`tests/unit`), Playwright with axe (`tests/e2e`).

## Design system

- Colours: the **Charcoal & Teal** theme, chosen by the owner on 11 Dec 2026 (in `app/globals.css` under `@theme`): ink `#1b2328` (hero, dark panels, headings), ink-soft `#2e3a40`, charcoal `#2b3338` (body text), slate `#4b575e` (secondary text), mist `#f4f6f7`, rule `#dde3e6`, teal `#3fa9a3` (rules, marks, and text on ink only, never text on white), teal-deep `#0b6463` (teal text on white, 7:1), teal-soft `#e6f2f1` (pale surfaces). Use them as Tailwind classes such as `bg-ink`, `text-teal-deep`. Do not name a colour `accent`: that name belongs to a shadcn token. The shadcn tokens (`--primary`, `--border` and others) map to these colours. There is no dark mode.
- Square corners everywhere (`--radius: 0`), **except buttons**: every button and button-like control (filters, icon links) uses `rounded-btn` (6px, `--radius-btn` in `app/globals.css`), at the owner's request on 11 Dec 2026. Cards use `rounded-card` (also 6px, `--radius-card`) and `shadow-card` (`--shadow-card`: a light top edge and a soft, short shadow, so they look slightly raised; owner's request 12 Dec 2026). Use it on every new content card; not on menus, the header or photos. The Contact page form fields, notice and map also use `rounded-card` (owner's request 14 Dec 2026); the shadcn `Input`/`Textarea` default `rounded-2xl` scales from `--radius` and is 0, so pass `rounded-card` where they are used. Do not use `rounded-md` for either: it scales from `--radius` and is 0.
- **Buttons are always the KG Craft button** (`components/ui/kgcraft-button.tsx`, or `buttonVariants` from `kgcraft-button-variants.tsx` on links), never the shadcn `components/ui/button.tsx` or hand-styled links (owner's request, 11 Dec 2026). On dark backgrounds use the `outline` variant with `bg-white/10 text-white ring-white/20`.
- Type: use the named scale in `app/globals.css` (`text-label` 13px, `text-ui` 15px, Tailwind `base`/`lg`/`xl`, `text-lead`, `text-h3`, `text-h2`, `text-h1`, `text-display`, `text-figure`), not one-off sizes like `text-[0.9rem]`. Labels are sentence case, never uppercase with wide tracking (unslop pass, 12 Dec 2026); the logo, the chips in the drawn illustrations ("CLIENT FILE", raised 3D pills, owner's request 12 Dec 2026) and the "AUDIT | TAXATION | ADVISORY" line on the client file folder (owner's request 14 Dec 2026) are the only exceptions.
- Every section on the home page has a visible heading in the large style: `text-h3 leading-tight md:text-h2` (36 px on desktop), as "Services", "How an engagement begins" and "Knowledge & Insights" do (owner's request, 12 Dec 2026). No small grey labels as section titles. The home page order is Hero, Services, Our practice (bento), How an engagement begins, Knowledge & Insights, contact band (owner's choice, 14 Dec 2026); the bento has the visible heading "Our practice" (not "About the firm", so it is not mistaken for the About page; owner's request 14 Dec 2026).
- Text selection is light grey (`--color-rule` background, ink text; `::selection` in `app/globals.css`), owner's request 12 Dec 2026.
- Icons: use chevrons (`ChevronRight`, `ChevronDown`), never arrow icons (owner's request, 11 Dec 2026).
- Scrollbar: a thin light-grey line with no arrow buttons (end of `app/globals.css`).
- Font: **Manrope** for all text (owner's choice, 11 Dec 2026). The "PRG & Co." wordmark (logo) stays in **Libre Baskerville**, regular weight: the owner wants the logo in its original font. "PRG & Co." in the home hero heading uses the same font (the "Chartered Accountants." line below stays in Manrope) (`font-wordmark`), owner's request 12 Dec 2026. Both are loaded with `next/font` in `app/layout.tsx`.
- Accessibility target is WCAG 2.2 AA. Check widths 360, 390, 768, 1024 and 1440 px for overflow. Inputs have visible 3:1 borders, and every control needs an accessible name.

## Where things live

| Change | File |
|---|---|
| Firm details, phone numbers, map, LinkedIn, useful links (portal logos: `usefulLinks[].logo`, files in `public/images/portals/`; need firm approval before launch) | `config/site.ts` |
| People: the About page has the text on the left and "Firm details" (registered name, office, FRN on one line) in a 20rem right-hand column, then one centred "Team" section (`#team`; one heading, owner's request 14 Dec 2026) with the founder (Pratheek RG) and then the leadership team (Rudresh S) side by side (stacked on narrow screens), with photo cards (`features/people/ProfileCard.tsx`; on the About page `variant="below"`: the photo alone in the card, 208 px wide, with the name and designation as text below it (no LinkedIn icon), owner's request 14 Dec 2026; the home page Founder section uses the "overlay" card described below); `group` (founder / leadership) in each person's file sets the order in the Team section (founder first). There are no separate profile pages: people with `homeProfile: true` (Pratheek RG) have their photo and profile in the "Founder" section of the home page (`features/home/FounderSection.tsx`, `#founder`, after the bento; after the owner's reference: a large photo on the left (5/12, sticky on desktop) as the "overlay" profile card, with the name, designation and LinkedIn on the photo, and "Founder" and the profile on the right), and the /about/<slug> page was removed (owner's request 14 Dec 2026); About page cards do not link anywhere. Each person is `content/people/<slug>.md` (front matter: name, role, order, group, homeProfile, menuLabel, optional qualifications, membership number, LinkedIn, photo + photoAlt; the body is the profile). Photos: `public/images/people/<slug>/photo.webp`, 4:5 portrait (720 × 900), firm-supplied only (the home page Founder section shows the uncropped `photoFull`, `full.webp`, 720 px wide, when set; owner's request 14 Dec 2026); shown as a profile card (`rounded-card shadow-card` with a faint `ring-1 ring-rule` outline, as the photos have white backgrounds: the photo alone, with the name and designation on a dark fade at its foot and a large plain white LinkedIn icon (32 px, no button frame) at the bottom right, inside the photo; owner's request 14 Dec 2026) beside the profile on desktop (card 16rem wide, right column; made smaller at the owner's request 14 Dec 2026) and above it on mobile; every person gets the card: without a photo, their initials (Libre Baskerville, teal) on a dark ink panel take the photo's place. Key phrases in a profile are bold (`**…**` in the Markdown); profiles use the About page's `prose-about` style, so a bulleted list (the principles) sits on one line, loaded by `features/people/people.ts` | `app/(site)/about/page.tsx`, `features/home/FounderSection.tsx` |
| Service pages | `content/services/*.md` |
| Articles | `content/insights/*.md` (or `/keystatic`) |
| About, Privacy, Disclaimer text | `content/pages/*.md` |
| Home page | `app/(site)/page.tsx`, `features/home/` (scroll-revealed hero: `features/home/ScrollHero.tsx`; "PRG & Co." shimmers on load with the KG Craft shimmer text (`components/ui/kgcraft-shimmer-text.tsx`, uses `framer-motion`) and stops at the first scroll; with the hand-drawn ledger doodle `public/doodles/ledger.svg` after "Chartered Accountants."; bento grid: `features/home/FirmBento.tsx` (five tiles: the firm tile, a dark "Why?" tile linking to About and a principles tile ("The principles / that guide our practice.", then Precision, Integrity and Perspective shown one at a time as plain text, no card (`features/home/PrincipleRotator.tsx`, framer-motion; pauses on hover or focus, the dots below show one and stop the rotation for WCAG 2.2.2, no rotation with reduced motion, all three in an sr-only list)) (both worded from the approved `content/pages/about.md`; keep them in step if that text changes), the Code of Ethics tile and the official portals; the Areas of practice and ICAI registration tiles were removed at the owner's request, 12 Dec 2026; five of the owner's doodles, checklist, calculator, audit stamp, pie chart and rupee coins, spread evenly across the top of the firm tile; the scales doodle is the icon of the Code of Ethics tile, with a faded copy behind; the official-portal tile has the GST emblem as a faded background (State Emblem of India: needs the firm's approval before launch); its chips are plain labels (not links), raised (`.portal-chip` in `app/globals.css`), each row filled so MCA ends in line with CBIC (chip widths still follow their labels), ordered ICAI, GST, MCA, then Income Tax beside CBIC (`CHIP_ORDER`); `DOODLES` in the file; the CA India mark, `components/CaIndiaMark.tsx` (mono), is a large faded background in the principles tile (7% opacity, bottom right, tilted -12° and set lower, like the scales in the ethics tile; moved from the firm tile), owner's request 13 Dec 2026; needs the firm's confirmation under ICAI's CA-logo rules before launch); engagement steps: `features/home/EngagementSteps.tsx`, four simple cards after the owner's reference (Bili service cards), 12 Dec 2026: a "Contact the office" card with the contact band's mint background (`sceneBackground` from `components/scenes/Scene.tsx`, ink text; owner's request 13 Dec 2026) with a small white chevron tile (24 px) beside "Enquiries by email or phone" at the bottom, and three light (mist) step cards with the title top left, a small round badge (`.step-badge` in `app/globals.css`: lit ink gradient, white ring, layered shadow; the number only, 14 px; the raised "st/nd/rd" was removed at the owner's request 14 Dec 2026) centred on the top-right corner (half outside the card; it sits on the `li`, outside the card's `overflow-hidden`) and the text at the bottom; cards 208 px (`min-h-52`). Each card has one of the owner's doodles only as a large faded background (12% opacity, bottom right, no icon tile): advisor on the Contact card (`public/doodles/advisor.svg`, owner's choice), then `STEP_DOODLES` review, checklist, signature (a dark panel with isometric drawings was tried and dropped as too complex); services row: `features/home/ServiceScroller.tsx`, pinned to page scroll on desktop; each card shows the owner's doodle for its practice area (`doodles` in the file) on a raised `.doodle-tile` (in `app/globals.css`, also used for the bento doodles) at the top and a large faded copy (12% opacity) in the bottom-right corner; on hover the card turns light teal (`bg-teal-soft`), never dark) |
| Dithered hand illustration (not used on the site at present; was the home hero image) | `public/hero-hand.png`, made by `scripts/render-hero-hand.py` (numpy + Pillow) |
| Header, navigation, About and Services dropdowns (items and the "All services" link are in `site-navigation.ts`; the people in the About menu are listed by their place, not their name: "About the partner" → the Founder section of the home page (`/#founder`) and "About the leadership team" → the Team section of /about (`/about#team`, `personHref`); "Partner" / "Leadership team" in the mobile menu; from each person's `menuLabel` in `content/people/`, owner's request 14 Dec 2026; the desktop About card fits its content (`w-max`, the two people side by side in `auto` columns), owner's request 14 Dec 2026) | `components/SiteNav.tsx`, `components/site-navigation.ts` |
| Footer (simple: logo left and one row of links right, giant "PRG & Co." with a grey-to-white gradient fill, sized to the content width (container query, `19.4cqw` inside `.container-page`) so it lines up with the logo and links, cut off at the bottom edge; bottom row over the wordmark's faded foot: FRN on the left, copyright and "Designed by KOUSHIK G" (links to kousshiikg.vercel.app; the name in charcoal, medium weight, ink with an underline on hover, followed by a 16 px animated face icon, `public/images/credit/winkfold-curious-tilt.svg`, from Winkfold, supplied by the owner 13 Dec 2026) on the right, over the wordmark's faded foot) | `components/Footer.tsx` |
| Contact band above the footer (home page only; soft teal band with the "client file" illustration on the right) | `components/ContactBand.tsx`, placed at the end of `app/(site)/page.tsx` |
| Drawn illustration in the home contact band (the "client file": a dark two-panel folder after the owner's reference (tab right, silver rim), on a soft teal band with hairline orbits, backing cards, geometric shapes, a 3D chip and a callout (white-to-mint card with a fine teal outline and a small teal seal with a tick; no left bar, owner's request 13 Dec 2026); style from the owner's reference designs, 12 Dec 2026; every corner rounded; on hover the sheet slides out with two italic lines printed on it; text only repeats facts already on the site). Page headers have no illustrations (removed at the owner's request, 12 Dec 2026) | `components/scenes/Scene.tsx` (frame, backing cards, colours, background, `SceneShapes`, `NoteLine`, `slideOut`), `components/scenes/objects.tsx` (`ClientFileScene`) |
| Header (full-width white band at the top; a floating bar once scrolled, via `data-scrolled` set in `HeaderFrame`; on the home page the header is fixed over the scroll hero, hidden until the first scroll, and floats only once the hero (`data-scroll-hero`) has passed. Logo left, links centred, Contact right; full links from 1024px, menu button below) | `components/Header.tsx`, `components/HeaderFrame.tsx`, `components/SiteNav.tsx` |
| Logo lockup ("PRG & Co." + "Chartered Accountants" spread to the same width; `sm` in the header, `md` in the footer) | `components/Wordmark.tsx` |
| Loading state for slow pages (the owner's doodles shown one at a time on a raised tile, CSS only, "Loading insights"; owner's request 13 Dec 2026; Next.js wraps the page in Suspense through `loading.tsx`) | `components/DoodleLoader.tsx`, `.doodle-loader` and `@keyframes doodle-cycle` in `app/globals.css`, `app/(site)/insights/loading.tsx` and `app/(site)/insights/[slug]/loading.tsx` |
| Contact page and form | `app/(site)/contact/page.tsx`, `features/contact/` |
| Security headers (CSP) | `next.config.ts` |
| Vacancies (Careers page; none = "No current vacancies") | `content/careers/<slug>.md` (title, location, howToApply, status; body = description), `features/careers/careers.ts`, `app/(site)/careers/page.tsx` |
| Article fields (site and editor) | `features/insights/insights.ts` **and** `keystatic.config.ts`; keep the two in step |
| Article photos (cover: `coverImage` + `coverImageAlt`; photos between paragraphs via the editor's image button); LinkedIn summary link (`linkedinPost`, button at the bottom right of the article); web links in articles open in a new tab (`openLinksInNewTab` in `lib/content.ts`) | files in `public/images/insights/`; shown by `app/(site)/insights/[slug]/page.tsx` and `features/insights/ArticleCard.tsx`, styled by `.prose-firm img` in `app/globals.css` |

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
- **NavigationMenu** renders its own `<nav>`. Inside the header's `<nav>`, use `render={<div />}` (it is no longer used in the header).
- **Base UI menu on hover:** `DropdownMenuTrigger` takes `openOnHover`, `delay` and `closeDelay`. Menu items that navigate use `render={<Link … />}`. A menu opened on hover does not always move focus into it, so style item highlight with `hover:` and `data-highlighted:`, not `focus:` alone.
- **Agent skills (`.claude/skills`, `.agents/skills`) are third-party code.** They are excluded in `eslint.config.mjs` and `tsconfig.json`; keep it that way, or `npm run lint` and the build fail on code that is not the site's.
- **The dev server's Tailwind CSS can go stale** after many quick edits: new classes appear in the HTML but not in the CSS. If a class has no effect, restart `npm run dev` before debugging the code.

## Before you finish a change

1. `npm run typecheck` and `npm test` (and `npx eslint <changed folders>`).
2. Look at the page in a browser at a mobile width and a desktop width if the change is visible.
3. **Before every commit, bring the handover docs up to date** and include them in the same commit:
   - `CLAUDE.md`: new rules, owner preferences, file locations or lessons learned.
   - `docs/HANDOVER.md`: open items closed or added, draft approvals, and the verification status (what was tested, and when).
   - `README.md` and `docs/ARCHITECTURE.md`: if a command, folder, setting or decision changed.

   If nothing in them is affected, say so to the owner instead of skipping silently.
4. Tell the owner what changed, what was checked, and what was not.
