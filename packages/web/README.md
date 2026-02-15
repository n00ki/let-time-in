# @let-time-in/web

Marketing site and interactive playground for **let-time-in**.

## Development

From repo root:

```bash
bun run dev
```

This root command builds `packages/let-time-in` first so CDN styles/runtime are available locally.

Or directly in this package:

```bash
bun run dev
bun run build
bun run check
bun run fix
```

`dev` and `build` in this package both prebuild `../let-time-in` first.

## Notes

- Svelte 5 + Tailwind CSS v4
- Imports library styles from `let-time-in/let-time-in.css` (workspace alias)
- CDN snippets are pinned to major version (`@1`)
