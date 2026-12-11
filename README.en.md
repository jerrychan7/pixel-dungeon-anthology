# Pixel Dungeon Anthology: Web Edition

English | [简体中文](README.md)

Pixel Dungeon Anthology: Web Edition brings Pixel Dungeon and its variants to the browser as a single collection.

## What it is

- Every Pixel Dungeon variant in one place, playable directly in the browser.
- The game rules are being rewritten from scratch in TypeScript, without relying on the original Java code.
- We would like to add plugin support and a built-in wiki.

## Status

The project has just started: the development toolchain is set up, but there is nothing to play yet.

## Development

The project uses TypeScript 7, Vite 8, Vitest 5, Solid 2, oxlint, oxfmt, and codegraph (which builds code indexes for the upstream Java repositories).

Node.js 22.18 or newer is required (`scripts/check-refs.ts` runs TypeScript directly, which is supported by default since 22.18). The test framework does not support the odd-numbered 23 and 25 releases; use 22, 24, or 26. The package manager is pnpm.

```sh
pnpm install      # install dependencies
pnpm dev          # start the dev server at http://127.0.0.1:5173
pnpm test         # run tests
pnpm run lint     # lint (oxlint and reference checks)
pnpm run fmt      # reformat files to the project's style
pnpm run refs     # check references in docs and source comments
pnpm run refs -- coverage <repo>     # list the Java files in one repo not yet covered by research docs
pnpm run md-graph # query docs section by section (md-graph subcommands)
pnpm run build    # type-check, then bundle into dist/
```

Lint (oxlint and reference checks) and format checks run automatically before each commit. The type check and tests run before each push. The reference check needs the codegraph index; when it is missing, the check fails and prints how to build it.

To query the docs, use `pnpm run refs -- find <path>`, `pnpm run refs -- explore <keyword>`, `pnpm run refs -- unused`, or `pnpm run refs -- coverage <repo>`. See [references.md](docs/conventions/references.md) for details.

## Directory layout

`pd.ignore/` holds repositories that are kept for reference. They are not part of this repository (see `.gitignore`), so clone them again from the addresses below when you move to another machine, then follow the steps under the table. The first column is the directory relative to `pd.ignore/`.

| Directory | Upstream | Notes |
| --- | --- | --- |
| `original/pixel-dungeon` | <https://github.com/watabou/pixel-dungeon> | The original game's code; version 1.9.1 is the reference |
| `original/PD-classes` | <https://github.com/watabou/PD-classes> | The game library used by the original (Noosa), that is, its engine |
| `SproutedPixelDungeon` | <https://github.com/dachhack/SproutedPixelDungeon> | Sprouted Pixel Dungeon. The source is on branch `v0.1.1`; `master` is an empty shell |
| `YetAnotherPixelDungeon` | <https://github.com/ConsideredHamster/YetAnotherPixelDungeon> | Yet Another Pixel Dungeon |
| `shattered-pixel-dungeon` | <https://github.com/00-Evan/shattered-pixel-dungeon> | Shattered Pixel Dungeon, libGDX version |
| `remixed-dungeon` | <https://github.com/nyrds/remixed-dungeon> | Remixed Dungeon, libGDX version |
| `espd` | <https://gitlab.com/K.W.W.T/espd> | Easier Sprouted PD, a Chinese edition |
| `pixel-dungeon-gdx` | <https://github.com/gnojus/pixel-dungeon-gdx> | A third-party port of the original game to libGDX, matching 1.9.2a. Not an upstream; it is only used to compare what 1.9.2a changed relative to 1.9.1 |

The commands below use `pnpm exec`; run `pnpm install` first to install the dependencies.

Setup steps:

1. Clone each repository from the address above into the directory in the first column, then check out the commit recorded in [`upstream.lock.json`](upstream.lock.json).
2. Turn off codegraph's anonymous usage statistics. They are on by default; do this once per machine: `pnpm exec codegraph telemetry off`.
3. Build the code indexes. Reading upstream code relies on them; see [AGENTS.md](AGENTS.md) for how to use them. There are 7 index locations in total: one under `original/` (shared by the original game's two repositories) and one for each of the other six. The `original` in the loop refers to the directory `pd.ignore/original/`. `--local-only` keeps the index directory out of version control.

   ```sh
   for d in original SproutedPixelDungeon YetAnotherPixelDungeon shattered-pixel-dungeon remixed-dungeon espd pixel-dungeon-gdx; do
     (cd "pd.ignore/$d" && pnpm exec codegraph init --yes --local-only)
   done
   ```

## License

This project is released under the GNU General Public License version 3 or later (GPL-3.0-or-later). See [LICENSE](LICENSE). The 7 upstream repositories above are released under GPL version 3 as well. `pixel-dungeon-gdx` has no license file of its own; most of its source files keep the GPL header of the original game.

## Disclaimer

This is an unofficial fan project. It is not affiliated with Watabou, the author of the original game, or with the authors of any variant. The names Pixel Dungeon and its variants belong to their respective authors.
