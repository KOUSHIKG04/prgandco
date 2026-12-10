# Structure selection

Use this guide to choose a repository and folder structure from the project's actual requirements. The goal is that two agents given the same project reach the same structure for the same reasons. Pick the smallest level that fits the evidence, record the signals that chose it, and name the signal that would move the project to the next level.

## Gather the signals

Record each signal as known, assumed or unknown. Do not invent numbers.

| Signal | Question |
| --- | --- |
| Runtimes and clients | How many independently built or deployed apps (web, native, admin, API, worker) exist or are committed in requirements? |
| Product areas | How many distinct user-facing areas or domains exist (for example: checkout, catalog, account; or hero, pricing, contact on a marketing site)? |
| Size | Roughly how many source files, and how many per area? |
| Team | How many people or teams change the code, and do they own different areas? |
| Trust boundaries | Is there a backend, privileged data, multi-tenant access, or background work? |
| Framework | Which framework conventions already decide file placement? |
| Change pattern | Do changes usually touch one area, or many areas at once? |

## Choose a level

| Level | Choose when | Structure | Move up when |
| --- | --- | --- | --- |
| 1. Flat | One app, one area, roughly under 15 source files, one person | Framework defaults; a single `components/` is fine | A second product area appears, or one folder mixes files from several areas |
| 2. Feature folders | One app, two or more product areas, or roughly 15+ source files | `features/<area>/` holding that area's components, hooks, styles, data and tests; thin route files; app-wide folders only for real cross-feature code | Areas need separate owners, or a second runtime/client is committed |
| 3. Feature folders with enforced boundaries | Level 2 plus several contributors, or areas that must not depend on each other | Level 2 plus public entry points (`index.ts`) and boundary rules in `vaastu.boundaries.json` or lint | A second deployable app needs shared code |
| 4. Multi-app workspace | Two or more independently built/deployed apps that genuinely share code | `apps/*` each with level 2 or 3 inside; `packages/*` for shared contracts, UI primitives, tokens or data access with real consumers | Measured operational need for separate services (see the [scalability guide](scalability-guide.md)) |
| 5. Separate services | Independent scaling, isolation, release or ownership is required by evidence | Separate deployables with explicit contracts; each internally at level 2 or 3 | — |

Level thresholds are starting points, not rules. A 12-file site with five distinct sections already benefits from level 2; a 40-file single-purpose CLI may stay flat. State which signal decided the level.

Feature folders are the default for any application with more than one product area. A flat folder that mixes several areas' components and styles is a placement problem even when no import is wrong.

## Respect framework conventions

Keep framework-owned folders where the framework expects them, and put feature code beside them rather than fighting the convention.

| Framework | Framework-owned | Feature code |
| --- | --- | --- |
| Next.js App Router | `app/` routes, layouts, metadata, route handlers; `public/` | `features/` (or `src/features/`); route files compose features. Colocated private folders such as `app/(group)/_components` are acceptable for route-only UI |
| React Router / Remix | `routes/` or `app/routes/` | `features/` beside routes |
| Vite or CRA single-page app | `src/main.*`, `index.html` | `src/features/` |
| Expo / React Native | `app/` (Expo Router) | `features/` or `src/features/` |
| NestJS | `main.ts`, `app.module.ts` | One Nest module per feature; modules are the feature boundary |
| Express / Fastify / Hono | Server bootstrap | `features/<area>/` with routes, handlers, schemas, data access |
| Django | Project settings | Django apps are the feature boundary |
| Rails / Laravel | Framework MVC folders | Follow the framework; use namespaces, engines or modules for domains instead of a parallel `features/` tree |
| Go | `cmd/` for binaries | `internal/<domain>/` packages |
| Python packages | Package root | One subpackage per domain |

When the existing project already uses a coherent convention, keep it and fix only the places that violate it.

## Shared folders

Keep app-wide folders only for code with real cross-feature consumers.

| Folder | Holds | Does not hold |
| --- | --- | --- |
| `components/ui/` | Design-system primitives (button, dialog) | Product sections |
| `components/shared/` or `components/` | Presentational pieces used by two or more features | Anything one feature uses |
| `hooks/` | Hooks used by two or more features | A feature's own hooks |
| `lib/` | Framework setup, small generic helpers, app-wide content or config | Feature business rules |
| `app/` global styles | Tokens, resets, typography, cross-section layout rules | One section's styles |

Promote code upward only when a second real consumer appears. Move it back down when it ends with one consumer.

## Record the choice

State the chosen level, the deciding signals, assumptions, framework conventions kept, and the trigger for the next level. For a significant change of level, use an [ADR](../templates/ADR.md) or the project's decision log.
