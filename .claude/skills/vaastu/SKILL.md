---
name: vaastu
license: MIT
description: Plan, review, or restructure software architecture from product requirements, including untangling coupled code and reorganizing files and folders by ownership. Use for frontend, backend, and full-stack design, feature boundaries, folder structure, state ownership, API contracts, data access, shared code, styling ownership, and dependency rules. Adapt to the existing stack and keep layers proportional to the project.
metadata:
  version: "1.2.1"
---

# Vaastu Skill

Turn requirements into justified boundaries and prove them with a real workflow. Adapt to the project's stack, existing conventions, team, deployment constraints, and scale. Architecture is a decision system, not a fixed folder template.

## Choose the mode first

Identify which of these the user asked for before inspecting deeply. State the mode in your first reply. When the wording fits more than one mode and the choice changes what you would edit, ask once.

| Mode | Typical request | Scope | Main guide |
| --- | --- | --- | --- |
| Design | "plan the architecture", "start a new project", "scaffold" | New system or new major area | This workflow, [structure selection](references/structure-selection.md), [proposal template](templates/ARCHITECTURE_PROPOSAL.md) |
| Feature | "add/build/fix [feature]" | One workflow inside the current structure | [Feature delivery](references/feature-delivery.md) |
| Untangle a workflow | "untangle the checkout flow", "why does X break Y" | One operation's ownership, state and boundaries | [Codebase untangling](references/codebase-untangling.md), workflow path |
| Untangle the codebase | "untangle the codebase", "clean up the architecture", "restructure the project" | Code coupling **and** file organization across the repository | [Codebase untangling](references/codebase-untangling.md), whole-codebase path |
| Reorganize files | "group these files", "fix the folder structure", "this folder is a mess" | File placement only; no behavior changes | [File organization](references/file-organization.md) |
| Review | "review", "audit", "is this architecture OK" | Evidence and recommendations; no edits | The guide for the matching mode |

A whole-codebase untangling request includes file organization. Finishing with code split into more files while ownership is still invisible in the folders does not complete it. Feature mode does not expand into repository-wide cleanup.

## Workflow

1. Inspect the existing repository and the user's requirements. Identify users, clients, workflows, deployment units, trust boundaries, data ownership, and operational constraints. Capture measurable non-functional acceptance criteria, including workload, performance, availability, security/privacy, operating budget and recovery when relevant. Mark unknown targets instead of inventing them. State assumptions; ask only for missing information that materially changes the design.
2. Choose the simplest topology and folder structure that meets those requirements, using the [structure selection guide](references/structure-selection.md). Explain the concrete responsibility of every proposed application, package, service, global store, cache, queue, layer, and top-level folder. Remove speculative abstractions.
3. Present an architecture brief before scaffolding a new system or moving many files. Cover decisions and trade-offs, ownership, allowed dependencies, critical request/data flows, security, state, persistence, deployment, verification, and the first implementation slice. For a restructure, include the current-to-target move table. Scale detail to the task; a focused change does not require a full-system proposal. Record architecturally significant decisions in ADRs or the project’s equivalent decision log, including alternatives, consequences and revisit conditions. Use the [proposal template](templates/ARCHITECTURE_PROPOSAL.md) as a checklist, not a required document for every task.
4. Work within the user's authorization. Preserve existing behavior, data, routes, permissions, visual output and unrelated changes during restructuring. If the user requested only a proposal or review, stop there; an implementation request permits the agreed implementation work.
5. Implement one end-to-end vertical slice before expanding the structure. Trace input through the owning feature, validation, authorization, domain behavior, persistence/integration, and response/UI state where those layers apply. For a restructure, move one area first, verify it, then continue. Use explicit acceptance criteria and the feature Definition of Done; revisit significant decisions when requirements or evidence change.
6. Verify the boundaries and behavior with checks appropriate to the change. Configure and run the [boundary checker](scripts/check-architecture.mjs) for structural work, and include applicable type, lint, build, behavior, visual, security/data-lifecycle, CI, release/recovery and operational checks; keep their depth proportional to the risk and delivery stage. Distinguish implementation, tested behavior, deployment and operational acceptance. Source inspection or an import scanner does not establish production correctness or security.
7. Finish with a report proportional to the task. For untangling and reorganization, use the [untangling report](templates/UNTANGLING_REPORT.md): mode, Vaastu version (from this file's metadata), before/after structure, what changed, checks with pass/fail/not-run status, and what remains. Say plainly when folders or boundaries did **not** change.

## Essential constraints

- Keep applications independently owned; applications must not import another application's source. Shared packages must not depend on applications.
- Keep routes and transport adapters thin. Feature-specific behavior belongs to the owning feature; lower layers must not import routes.
- Make ownership visible in the file layout of a growing codebase. Feature-specific components, hooks, styles, data and tests sit with their feature; app-wide folders hold only code with real cross-feature consumers.
- Share stable capabilities with real consumers. Keep public APIs deliberate and dependencies acyclic. Separate web and native UI primitives when their platforms require it.
- Validate untrusted runtime inputs and enforce identity, authorization, resource scope, and domain invariants at trusted boundaries. Never expose privileged credentials to clients.
- Make important multi-step state changes atomic; consider idempotency for retryable operations. Use reproducible persistence changes and verify permissions where applicable.
- Give server/query state, local UI state, URL state, durable drafts, and sessions explicit ownership. Avoid duplicate sources of truth.
- Add infrastructure or independently deployed services only when requirements or measurements justify the cost.

## Read supporting resources when needed

Paths below are relative to this skill folder.

- [Structure selection](references/structure-selection.md): choose a repository and folder structure from the project's size, runtimes, team, framework conventions and growth evidence.
- [File organization](references/file-organization.md): place components, hooks, styles, data, tests and shared code by owner; plan and verify file moves; handle CSS ownership and load order.
- [Codebase untangling](references/codebase-untangling.md): workflow path for one coupled operation, and whole-codebase path that inventories the repository, ranks coupling and file-placement problems, and repairs them in approved stages.
- [Untangling report](templates/UNTANGLING_REPORT.md): finish report and move table for untangling and reorganization work.
- [Architecture principles](references/architecture-principles.md): review ownership, boundaries, state, and security decisions.
- [Frontend architecture](references/frontend-architecture.md): for screens, components, forms, rendering boundaries, state, accessibility, responsiveness, and UI performance; select only affected concerns.
- [Backend architecture](references/backend-architecture.md): for trusted operations, domain ownership, persistence, concurrency, integrations, and jobs; keep layers proportional to the workflow.
- [Frontend-backend integration](references/frontend-backend-integration.md): for contracts, error mapping, pagination, cache/session isolation, retries, and API evolution when a workflow crosses this boundary.
- [Create-order walkthrough](examples/create-order.md): trace form-to-persistence behavior, failure recovery, acceptance evidence, and growth from one app to multiple clients.
- [Detailed architecture playbook](references/architecture-playbook.md): consult the relevant sections for application/backend/data design, guardrails, review checklists, and construction guidance. Its full proposal outline applies to substantial new-system work; scale it to the user's task.
- [Dependency rules](references/dependency-rules.md): define allowed imports and express them in the boundary checker or the project's lint rules.
- [Architecture failure prevention and remediation](references/architecture-failure-remediation.md): for an affected architecture decision, use its Detect / Prevent / Fix / Verify guidance during design or authorized repair. Select relevant decisions; this is not an automatic audit or a requirement to redesign all 14 areas.
- [Feature delivery and evolution](references/feature-delivery.md): define per-feature completion, review architectural impact and revisit significant decisions during incremental work.
- [Security and data lifecycle](references/security-checklist.md): turn affected trust boundaries, permissions and sensitive-data risks into verifiable acceptance cases.
- [Deployment readiness](references/deployment-readiness.md): assess CI, migrations, recovery, observability and operational ownership for releases.
- [ADR template](templates/ADR.md): record a significant decision when no project decision-log format exists; preserve history with superseding records.
- [Feature specification](templates/FEATURE_SPEC.md): document a substantial workflow’s scope, contracts and evidence; small changes do not need a separate specification.
- [Scalability guide](references/scalability-guide.md): evaluate measured pressure and triggers for caches, workers, or service extraction.
- [Requirements template](templates/REQUIREMENTS.md): gather product requirements when starting a new system; reuse existing requirements where available.
- [Full-project implementation prompt](templates/PROJECT_IMPLEMENTATION_PROMPT.md): use when the user wants a substantial architecture-and-implementation task with a project brief, explicit scope, acceptance criteria, and verified vertical slices. Keep the normal workflow concise for focused work.
- [Architecture proposal template](templates/ARCHITECTURE_PROPOSAL.md): structure a substantial proposal without inventing missing requirements.
- [Small and large project examples](examples/using-vaastu.md): choose the right depth of planning and verification, with copyable focused-task, untangling and full-project requests.
- [Simple SaaS](examples/simple-saas.md), [multi-app platform](examples/multi-app-platform.md), and [realtime platform](examples/realtime-platform.md): read the closest example only when a concrete comparison helps. Examples are illustrative, not mandatory layouts.
- [Boundary checker](scripts/check-architecture.mjs): resolver-aware import and stylesheet scanner. Run `node <skill>/scripts/check-architecture.mjs` from the target project. It auto-detects common boundaries (apps, packages, features, shared folders, routes), reads `tsconfig`/`jsconfig` path aliases, finds runtime cycles, and accepts project rules in `vaastu.boundaries.json`. It reports what it scanned and exits 2 when no boundary rule applied, so a pass is never silent about coverage. It does not replace typecheck, build, behavior tests, visual checks or security review.
