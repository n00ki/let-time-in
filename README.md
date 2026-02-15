# let-time-in

**Software doesn't age. Maybe it should.**

A tiny utility that makes your interface age over time.

## Quick start

```html
<link rel="stylesheet" href="https://unpkg.com/let-time-in@1/let-time-in.css" />
<script src="https://unpkg.com/let-time-in@1/let-time-in.js" defer></script>
```

```html
<div data-ages-as="paper" data-born="2007-06-29">
  This card has been aging since the iPhone launched.
</div>
```

Done. Let time do its thing.

## Materials

Three flavors of entropy:

| Material  | Effect                                                 |
| --------- | ------------------------------------------------------ |
| `paper`   | Yellows and foxes. Documents left in afternoon sun.    |
| `metal`   | Tarnishes with verdigris. The noble rot of interfaces. |
| `plastic` | Yellows aggressively. A GameBoy left on the dashboard. |

## How it works

1. `data-ages-as` sets the material
2. `data-born` sets the birthday (ISO date or timestamp)
3. The runtime calculates elapsed time and sets `--age` (0–1)
4. CSS applies material-specific weathering based on `--age`

Materials cascade. Set `data-ages-as="paper"` on `<body>`, and every `data-born` element inside ages as paper. Override on specific elements as needed.

## Manual control

Leave `data-born` empty and set `--age` yourself:

```html
<div data-ages-as="metal" data-born style="--age: 0.5">Halfway through its lifespan</div>
```

## JS API

For programmatic use:

```ts
import { init, refresh, calculateAge } from 'let-time-in';

const controller = init({ observe: true, lifespanYears: 20 });
controller.refresh();
controller.disconnect();

const age = calculateAge(new Date('2007-06-29')); // 0..1
```

## Development

This is a Bun workspace monorepo:

- `packages/let-time-in` — the library
- `packages/web` — landing page and playground

```bash
bun install
bun run dev      # run dev server
bun run build    # build everything
bun run check    # type check
bun run fix      # format + lint
```

## Release

1. Update `packages/let-time-in/package.json` version and `CHANGELOG.md`.
2. Run `bun run fix`, `bun run check`, `bun run build`.
3. Commit, tag, and push (`git tag vX.Y.Z && git push --tags`).
4. Verify CDN assets:
   - `https://unpkg.com/let-time-in@1/let-time-in.css`
   - `https://unpkg.com/let-time-in@1/let-time-in.js`
