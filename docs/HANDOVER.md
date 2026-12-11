# Handover: open items before public launch

## Missing firm details (`config/site.ts`)
Confirmed and on the site: firm name (PRG & Co Chartered Accountants), office address, email, two phone numbers, partner (Pratheek RG), FRN 031879S, the seven practice areas supplied by the firm, and LinkedIn pages for the firm (footer, Contact) and the partner (About). Still missing: establishment year · office hours · partner qualifications and membership number (only if approved) · photographs (not supported yet; add only owner-provided, licensed images) · vacancies.

## Draft content needing the proprietor's approval
- Tagline "Precision. Integrity. Perspective." (`site.tagline.approved`)
- Hero copy, the home-page firm paragraph, the "practice in Bengaluru" heading and the ICAI statement (`app/(site)/page.tsx`)
- Home-page "How an engagement begins" steps (`site.engagementSteps.approved`; hidden on the public site until approved)
- Service pages: the seven practice areas and the closing independence line are the firm's own text (published 10 Dec 2026). The earlier draft deliverables and section 144 notes were removed; add them back only if the firm supplies them
- About page, Disclaimer, Privacy notice (privacy has [bracketed] items to fill: hosting, email provider, retention; check against the DPDP Act, 2023 and rules in force)
- Articles (`content/insights/`): 7 placeholders still to be written, reviewed and dated. "Admission and Retirement of LLP Partners" was published through Keystatic on 10 Dec 2026; leftover AI-chat text was removed on 11 Dec, but its cited sources (studocu, scribd, other firms' sites) still need the CA's review and replacement with official sources (LLP Act, MCA)
- Useful links list

## Ethics and compliance checks (ICAI)
- Verify current website, advertisement, logo and social-media clauses (Code of Ethics, 13th edition from 01-04-2026; Council guidelines) against the official text.
- Confirm service descriptions are factual and permitted; confirm the services list matches what the firm is competent and authorised to provide.
- Logo: the concepts in `design/logo-concepts/` are previews only. Confirm ICAI rules on firm logos/monograms before adopting one; a trademark search is also recommended.

## External integrations (none connected)
| Item | Purpose | Cost |
|---|---|---|
| Cloudflare Workers (free plan) | Hosting, SSL, DNS | ₹0 |
| Cloudflare Access | Protect preview until launch | ₹0 up to 50 users |
| Domain (.in) | Address | about ₹700–1,500/yr; check renewal price |
| Resend (or SMTP) | Contact form email | Free tier; needs approval |
| Keystatic (GitHub mode) | Article editor at /keystatic | Free (open source); needs a GitHub App on the firm's repository and a GitHub account per editor |
| Business email (Zoho/Google, optional) | Mailbox | ₹0 forwarding to ~₹1,500+/user/yr |

## Verification status (9 Dec 2026)
- Lint, type check: pass. Unit tests: 17/17 pass.
- `next build` and the Cloudflare (OpenNext) build: pass; all routes returned 200 and unknown routes 404 on the local Workers runtime; security headers and `noindex` confirmed.
- Manual browser check: home at 1440 and 360 px, mobile menu (open, Escape, focus return, navigation), no horizontal overflow on 11 pages at 360 px, contact form disabled state.
- **Not yet run to completion:** the Playwright suite (all 5 widths, axe accessibility, link check). The first run timed out on the slow local Workers runtime, and timeouts have since been raised. The font change (Inter) came after the last build. **Run `npm run check`, `npm run preview` and `npm run test:e2e` before deploying.** Lighthouse scores have not been measured.
- Keystatic (10 Dec 2026): local mode tested (edit and save). GitHub mode signs in on the private Vercel preview; opening articles there needed the editor CSP fix (pushed 10 Dec, result not yet confirmed). Not yet tested on Cloudflare.
- Services and FRN (10 Dec 2026): type check, lint and 20 unit tests pass; checked /services, a service page, About, the footer and the home page in the browser at 375 and 1440 px (no overflow). Full build and e2e not re-run.
- Home hero redesign and LinkedIn links (10 Dec 2026): type check, lint and 20 unit tests pass. Hero checked in the browser at 375, 768, 1024 and 1440 px (no overflow); slider arrows, pause, and reduced-motion behaviour checked. Full build and e2e not re-run.
