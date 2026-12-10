# Codebase untangling

Use this reference when code responsibilities or dependencies are difficult to follow. Apply Vaastu's [architecture principles](architecture-principles.md), [dependency rules](dependency-rules.md), and [remediation guidance](architecture-failure-remediation.md). Keep the current stack and the simplest structure that meets the requirements.

## Pick the path

| Request | Path |
| --- | --- |
| One workflow, screen, endpoint or bug ("untangle checkout", "why does saving X break Y") | [Workflow path](#workflow-path) |
| The whole project ("untangle the codebase", "clean up the architecture", "restructure") | [Whole-codebase path](#whole-codebase-path), which includes file organization |
| Folder layout only ("group these files", "fix the folder structure") | [File organization](file-organization.md) |

If the request says "untangle" without naming a workflow, treat it as the whole-codebase path and say so. A review request on either path produces evidence and a plan; it does not edit files.

## Whole-codebase path

The aim is a codebase where each feature's code, state, styles and data have one visible owner, dependencies flow one way, and rules stop the tangle from returning. Splitting large files is one possible step, not the outcome.

### 1. Establish the baseline

- Record the stack, framework conventions, entry points, routes, and how the project is built, tested and run.
- Run the existing type, lint, build and test commands. Record existing failures separately from anything you change.
- Note uncommitted or unrelated changes; keep restructuring separable from them.
- Capture behavior to preserve: public routes, API contracts, persisted data, permissions, visual output of key pages.

### 2. Inventory the repository

- Run the [boundary checker](../scripts/check-architecture.mjs) with `--graph` to list files, resolved internal imports, cycles and unresolved imports. Use resolver-aware tooling where the language provides it.
- For each source, style and data file record its owner (feature, app-wide, framework-required) and its consumers.
- Choose the target structure level with the [structure selection guide](structure-selection.md) and record the deciding signals.

### 3. Find the problems

Look for both kinds of problems. Report each with file evidence.

| Kind | Examples |
| --- | --- |
| Code coupling | A feature importing another feature's internals; shared code importing a feature or route; routes holding business rules; runtime cycles; duplicate sources of truth; client code reaching privileged modules; validation or authorization only in UI |
| File placement | Several features' files mixed in one folder; feature-only code in app-wide folders; a feature's styles, hooks or data far from it; files named after a different owner; dead files; global stylesheets that override several features |

File length or a flat directory alone is not evidence of a code-coupling defect, but a folder that mixes several features' files is a placement problem on this path.

### 4. Rank and plan

Rank problems by risk to behavior and by how many future changes they slow down: trust and data boundaries first, then cycles and cross-feature internals, then placement. Group them into stages, each small enough to verify on its own (usually one feature or one boundary per stage).

Present one plan:

- target tree and structure level with reasons;
- [move table](../templates/UNTANGLING_REPORT.md#move-table) and coupling repairs per stage;
- styling load-order notes from the [file organization guide](file-organization.md#styling-ownership);
- boundary rules to enforce afterwards;
- checks per stage.

Wait for approval unless the request already authorized this restructure.

### 5. Repair in stages

For each stage: repair the coupling first (using the workflow path for anything involving state, trust or persistence), then move files following the [file organization guide](file-organization.md#move-safely), then run the stage's checks. Do not change behavior, text, styles or contracts. Stop and report if a check fails in a way you cannot fix within scope.

### 6. Enforce and report

- Add the agreed rules to `vaastu.boundaries.json` (or the project's lint configuration) and run the boundary checker. Its summary must show the expected files and rules and zero violations.
- Run type, lint, build, behavior and visual checks.
- Finish with the [untangling report](../templates/UNTANGLING_REPORT.md), including the before/after tree. If any stage was skipped or folders did not change, say so in the summary.

## Workflow path

Use this path for an existing workflow whose responsibilities or dependencies are difficult to follow.

### Establish the behavior to preserve

Choose the user action or backend operation within the requested scope. Record its entry point, inputs, permitted actor, affected data, successful result, and relevant failure behavior. Include navigation, drafts, subscriptions, and resource cleanup when they belong to the workflow.

Identify checks that exercise that behavior before editing. Record existing failures and environment limits separately. A review request produces evidence and recommendations; an implementation request permits the stated repair. Missing permission or persistence requirements remain explicit.

### Trace responsibility through the operation

Follow the operation from input to its final result. Use the repository's actual structure to answer the applicable questions below; these are responsibilities to locate, not layers to create.

| Responsibility               | What to establish                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------- |
| Entry point                  | Where input is parsed and passed to the feature that owns the operation           |
| Feature behavior             | Which module makes the domain decisions and exposes a public contract             |
| State                        | Who owns local interaction, URL state, fetched data, durable drafts, and sessions |
| Trusted access               | Where identity, resource scope, validation, and authoritative writes are enforced |
| Persistence and integrations | Which owner commits changes, handles failures, and supplies the confirmed result  |
| Consumers                    | Which screens or operations depend on the result and how they refresh or recover  |
| Files                        | Whether the workflow's files sit with their owner                                 |

Resolve imports and public exports for the affected modules. Check runtime compatibility at browser, server, native, or worker boundaries when relevant. Use file locations and a concrete execution path to support each finding.

### Select the boundary that needs repair

Describe the observed problem, the responsible owner, and the behavior at risk. Examples include a feature reading another feature's private state, a shared package importing an application, a screen enforcing a rule that must be authoritative on the server, or an edit that updates one copy of fetched data while another remains stale.

Refer to the corresponding decision in the remediation guide. Decide whether the existing owner can expose a deliberate operation, whether misplaced behavior should return to its feature, or whether consumers genuinely need a shared contract. Keep feature-specific policy local. Add an interface, package, or service only when its responsibility and consumers justify it. Moving the workflow's own files to their owner is in scope; reorganizing unrelated folders is not.

For a significant decision, use the project's existing decision record or the [ADR template](../templates/ADR.md). Capture the evidence, chosen owner, affected contracts, alternatives, preservation constraints, acceptance checks, and conditions for revisiting the choice. A small fix can keep the same information in its task notes.

### Example: an expense edit leaves a stale total

Consider an illustrative browser-local expense tracker. A list, a detail editor, and a summary each keep their own authoritative copy of saved expenses. An edit changes one copy, while the displayed total still uses another. Demonstrate the state-ownership problem by editing a saved amount and returning to the list.

Inspect the existing persistence and update path. A scoped repair can make one app-owned expense store authoritative, route the editor's save through its existing operation, and derive the summary from the confirmed records. Keep unsaved form input local until a successful save. Preserve record identifiers, storage format, navigation, and existing data. This workflow does not require introducing a backend or workspace package.

Check that editing updates the record and total, invalid input is rejected, failed persistence is reported without discarding the draft, and saved changes survive a reload. The example illustrates the reasoning; use the actual project's accepted behavior when applying it.

### Implement and verify the slice

Within the authorized scope, update the owning operation and its affected consumers together. Retain a deliberate compatibility path if migration must be staged. Preserve public routes, input/output shapes, user data, permissions, and lifecycle behavior. Persistence changes use the project's migration and recovery process.

Check changed imports against the approved dependency rules with the [boundary checker](../scripts/check-architecture.mjs) and exercise every affected consumer. Run the relevant type, build, behavior, contract, and integration checks. Exercise browser, device, persistence, and hosted behavior separately when affected. Preserve regression coverage while changing module ownership.

Finish when the agreed workflow behaves correctly and its identified boundary problem is resolved, or report the concrete blocker. Keep unrelated cleanup and additional findings as follow-up work unless they are already authorized. Report with the [untangling report](../templates/UNTANGLING_REPORT.md), scaled to the task.

## Example requests

Whole codebase, review first:

```text
Read the installed Vaastu SKILL.md and references/codebase-untangling.md.
Untangle this codebase: both code coupling and file organization.
Do not change files yet. Give me the current tree, each file's owner and
consumers, the problems with file evidence, the target tree, the move table,
CSS load-order notes, and the boundary rules to enforce. Wait for approval.
```

One workflow:

```text
Read the installed Vaastu SKILL.md and references/codebase-untangling.md.
Review [workflow] using this project's existing stack. Do not change files yet.
Trace input, feature behavior, state ownership, trusted access, persistence,
and the result consumed by the UI or caller, where applicable.
For each boundary problem, give file evidence, the affected behavior,
the owning module, and the smallest repair with acceptance checks.
Preserve routes, contracts, data, permissions, drafts, and lifecycle cleanup.
```
