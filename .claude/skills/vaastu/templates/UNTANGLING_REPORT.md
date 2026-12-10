# Untangling report

Use at the end of untangling or reorganization work, and as the plan shown before moving files. Keep it proportional: a one-workflow repair can fill in a few lines per section. Never mark a check as passed unless it ran in this task.

## Summary

- Mode: untangle a workflow / untangle the codebase / reorganize files / review only
- Vaastu version: (from SKILL.md metadata)
- Request in the user's words:
- Outcome in one sentence: (state plainly if folders or boundaries did not change, and why)

## Before and after structure

Show the relevant part of the tree before and after. For review-only work, show the current tree and the proposed target.

```text
before/                      after/
```

## Move table

| Current path | New path | Owner | Consumers | Reason |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

Include renamed files, deleted dead files (with evidence that nothing imports them), and files deliberately left in place with the reason.

## Coupling found and repaired

| Problem | Evidence (file:line or import edge) | Repair | Status |
| --- | --- | --- | --- |
|  |  |  | repaired / deferred / needs decision |

## Styling and load order

List global stylesheets, their import order, cross-feature overrides, and whether the order was preserved. Write "not applicable" when the project has no stylesheets.

## Boundary rules now enforced

Paste the `vaastu.boundaries.json` rules or lint configuration added, and the checker summary line (files scanned, rules applied, violations).

## Checks

| Check | Command or method | Result | Environment / notes |
| --- | --- | --- | --- |
| Boundary checker | `node <skill>/scripts/check-architecture.mjs` | pass / fail / not run |  |
| Typecheck |  |  |  |
| Lint |  |  |  |
| Build |  |  |  |
| Behavior tests |  |  |  |
| Visual comparison |  |  |  |

## Remaining work and decisions

List deferred problems, decisions the user must make, and anything not verified. Keep unrelated findings as follow-up work.
