# AGENTS.md

## Project

**let-time-in** is a CDN-first utility that makes your interface age over time.

- Output assets: `let-time-in.css` and `let-time-in.js`
- Primary consumption: direct CDN `<link>` + `<script>`
- npm package is used as distribution transport for CDN networks

## Stack

Monorepo: Bun workspaces

- Library: TypeScript + Bun build
- Website: Svelte 5 + Tailwind CSS v4 + Vite + TypeScript

## Workspace Commands (root)

```bash
bun run dev    # Run packages/web dev server (prebuilds packages/let-time-in)
bun run build  # Build packages/web for production (prebuilds packages/let-time-in)
bun run check  # Type checks for both packages
bun run fix    # Prettier + ESLint fix in both packages
```

## Structure

```text
packages/
├── let-time-in/
│   ├── src/
│   │   ├── let-time-in.css   # Core aging styles
│   │   ├── runtime.ts        # data-born -> --age runtime
│   │   ├── index.ts          # Programmatic API exports
│   │   └── browser.ts        # Auto-init browser entry
│   ├── scripts/build.ts      # Builds dist assets
│   ├── dist/                 # Generated publish artifacts
│   └── package.json
└── web/
    ├── src/
    │   ├── App.svelte
    │   ├── app.css
    │   └── lib/components/
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

## CDN Convention

- Use major-pinned URLs in docs/site snippets:
  - `https://unpkg.com/let-time-in@1/let-time-in.css`
  - `https://unpkg.com/let-time-in@1/let-time-in.js`

## Data Attributes Contract

- `data-ages-as="paper|metal|plastic"`
- `data-born="<date or timestamp>"`

Runtime behavior:

- Parses `data-born`
- Calculates normalized age `0..1`
- Writes inline `--age`
- Empty `data-born` is left untouched for manual `--age`

## Svelte 5 + Tailwind v4 Rules (web package)

- Use runes (`$state`, `$derived`) and native DOM attrs (`onclick`, `oninput`)
- Tailwind v4 via `@import 'tailwindcss'`
- Keep semantic OKLCH theme variables and existing visual language

## Editing Guide

- Library effect/runtime changes: `packages/let-time-in`
- Landing content/design/docs snippets: `packages/web`
- Cross-package docs and commands: repo root

## Session Resume Checklist

1. Run `bun install`.
2. Run `bun run check`.
3. If changing visuals in web, run `bun run dev`.
4. If changing library behavior, run `bun run build` and verify generated `packages/let-time-in/dist`.

## Release Checklist (library)

1. Update `packages/let-time-in` version.
2. Run `bun run build` and verify `packages/let-time-in/dist` outputs.
3. Validate website snippets still match current CDN paths.
4. Publish package to npm (enables unpkg/jsDelivr delivery).
