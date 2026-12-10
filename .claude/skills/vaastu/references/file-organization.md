# File organization

Use this guide when the user asks to reorganize files or folders, and as the file-placement half of a whole-codebase untangling. It moves files so that ownership is visible, without changing behavior, text or visual output. Choose the target level with the [structure selection guide](structure-selection.md) first.

Splitting a large file into smaller files is not reorganization. If the new files still sit in one mixed folder, report that the folder structure has not changed.

## Placement rules

1. **Owner decides location.** Find who uses each file. One feature uses it: it lives in that feature. Two or more features use it: it lives in the narrowest shared folder that covers them. The framework requires it somewhere: it stays there.
2. **Colocate by feature, not by file type.** A feature's component, its stylesheet, its hook, its data and its tests sit together in `features/<area>/`. Do not create parallel `css/`, `tsx/`, `hooks/` trees that split one feature across the repository.
3. **Sub-folders only when a feature grows.** Keep a feature flat until it has enough files that grouping helps (roughly 8+). Then group by sub-area or by role (`components/`, `hooks/`, `server/`). Create only folders that have files.
4. **Name files after what they are.** A file whose name points to another feature (for example `hero-atom.tsx` used only by the process section) is renamed or explained in the move table.
5. **One public entry per feature when others consume it.** Add `index.ts` exporting only what routes or other features use. Routes and other features import the entry, not internal files.
6. **Dead code is reported, not silently moved.** A file nothing imports, or a commented-out usage, is listed with evidence. Delete it only with the user's approval.
7. **Non-code files follow their owner.** Notes, fixtures, mocks and stories that belong to a feature move with it; stray planning notes are listed for the user to keep, move to `docs/`, or delete.

## Styling ownership

Stylesheets have owners like any other file, and they also have load order, which can change the rendered result when moved.

| Stylesheet | Owner | Location |
| --- | --- | --- |
| Tokens, resets, typography, base elements | App | `app/globals.css` or the framework's global entry |
| Cross-section layout rules (page grid, viewport fitting) | App | Global stylesheet next to the layout, with a comment naming the sections it touches |
| One section or component | That feature | Next to the component, imported by that component |
| CSS Modules / scoped styles | The component | Next to the component |
| Design-system primitives | Shared UI | With the primitive |

Before moving any stylesheet:

- Record every global import and its order (for example in `app/layout.tsx`). Moving a file must keep its position in that order, or the move table must say why the order changed.
- Find cross-feature overrides: selectors in one stylesheet that target another feature's classes. Keep them in a clearly named global stylesheet, or move each rule to the feature it styles when specificity and order allow. Never change selectors or values during a move.
- Prefer importing a feature's stylesheet from its own component. Leave a global import in place when moving it would change cascade order, and record it as a known coupling.
- For Tailwind, CSS-in-JS or utility frameworks, apply the same ownership rule to config, tokens and shared variants.

## Plan the moves

1. **Inventory.** List every source, style, data and test file in scope with its importers. Use the [boundary checker](../scripts/check-architecture.mjs) or the language server to find importers; resolve path aliases.
2. **Assign owners.** For each file record owner and consumers. Mark files whose owner is unclear and ask rather than guess.
3. **Target tree.** Draw the proposed structure. Every folder has a stated responsibility.
4. **Move table.** Fill the table in the [untangling report](../templates/UNTANGLING_REPORT.md): current path, new path, owner, consumers, reason. Include files deliberately left in place.
5. **Boundary rules.** Write the rules the new structure should enforce (see [dependency rules](dependency-rules.md)) as `vaastu.boundaries.json` or lint configuration.
6. **Approval.** Show the target tree, move table and rules. Wait for approval before moving files unless the request already authorized the specific restructure.

## Move safely

- Start from a clean or committed working tree so the move is reviewable on its own. If unrelated changes are present, tell the user and keep the moves separate.
- Move one feature at a time. Use the version-control move command (`git mv`) so history follows the file.
- Update every import, including dynamic imports, re-exports, stylesheet `@import`/`url()`, test mocks, story files, config globs (Tailwind `content`, test `include`), and documentation links.
- Do not change component code, text, class names, selectors or values in the same step. Renames that are required for clarity are listed in the move table.
- Keep a temporary re-export at the old path only when external consumers need a staged migration, and list it for removal.

## Verify

After each feature and at the end:

- Boundary checker with the new rules: zero violations, and its summary shows the expected files and rules.
- Typecheck, lint and build.
- Behavior tests that cover the moved features.
- Visual comparison of affected pages before and after, at the viewport sizes the project supports. A build that passes does not prove the cascade is unchanged.
- No file left in the old folder unless the move table says why.

Report results with the [untangling report](../templates/UNTANGLING_REPORT.md).

## When not to move files

- The project is at structure level 1 and the user did not ask for reorganization.
- The request is a feature or bug fix; note placement problems as follow-up instead.
- The framework or language requires the current location.
- Owners cannot be determined and the user is unavailable; report the inventory instead.
