# Dependency Rules

## Preferred Direction

```text
Transport / Route
      ↓
Feature / Application Capability
      ↓
Portable Contracts / Domain Concepts
      ↓
Data Access
      ↓
Database / External Systems
```

This is conceptual. Small projects do not need a physical abstraction for every line.

## Usually Avoid
- package → application
- application A → application B source
- feature → route
- feature A → feature B internals
- shared UI → product feature
- app-wide hooks/lib → product feature
- portable contracts → UI framework
- data access → UI/navigation framework
- untrusted client → privileged server implementation

Stylesheets follow the same direction: a shared or global stylesheet should not `@import` a feature's stylesheet, and one feature's stylesheet should not import another's.

## Cycles
Do not hide cycles. Reconsider ownership, extract a smaller neutral capability, or orchestrate from a higher boundary. Type-only imports do not create runtime cycles, but a type cycle between features still signals unclear ownership.

## Enforcement

Express the approved rules where they run on every change: lint rules, restricted imports, package `exports`, architecture tests, or CI.

The bundled [boundary checker](../scripts/check-architecture.mjs) works without dependencies:

```sh
node .agents/skills/vaastu/scripts/check-architecture.mjs           # auto-detected rules
node .agents/skills/vaastu/scripts/check-architecture.mjs --graph   # also print the import graph
node .agents/skills/vaastu/scripts/check-architecture.mjs --json    # machine-readable result
```

Without configuration it detects `apps/*`, `packages/*`, `features/*` (at the root, in `src/`, or inside each app), route folders (`app/`, `pages/`, `routes/`), and shared folders (`components/`, `hooks/`, `lib/`, `utils/`), and applies the rules above. It reads `compilerOptions.paths` from `tsconfig.json` or `jsconfig.json`, ignores commented-out imports, and checks stylesheet `@import`.

Add `vaastu.boundaries.json` at the project root for project-specific rules:

```json
{
  "include": ["app", "features", "components", "hooks", "lib"],
  "exclude": ["**/*.test.ts"],
  "aliases": { "@/*": ["./*"] },
  "autoDetect": true,
  "noCycles": true,
  "rules": [
    { "name": "Features stay independent", "isolate": "features/*", "allowPublicEntry": true },
    { "name": "Shared UI stays generic", "from": "components/**", "disallow": ["features/**", "app/**"] },
    { "name": "Process may use the hero entry", "from": "features/process/**", "disallow": ["features/hero/**"], "except": ["features/hero/index.ts"] }
  ]
}
```

- `isolate`: files in one matched folder may not import another matched folder, except its `index.*` entry when `allowPublicEntry` is true.
- `from` / `disallow` / `except`: glob patterns on project-relative paths (`*` one segment, `**` any depth).
- `aliases`: overrides or adds to tsconfig paths.
- `autoDetect: false`: use only the listed rules.

Exit codes: `0` rules applied and no violations; `1` violations or cycles; `2` nothing was enforced (no files, or no boundary rule matched any file) or the configuration is invalid. Treat `2` as "not checked", never as a pass. The checker does not follow package `exports` maps or bundler-specific resolution, so keep typecheck and build in the same CI job.
