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

The project uses TypeScript 7, Vite 8, Vitest 5, Solid 2, oxlint, and oxfmt.

Node.js 22.12 or newer is required. The test framework does not support the odd-numbered 23 and 25 releases; use 22, 24, or 26. The package manager is pnpm.

```sh
pnpm install      # install dependencies
pnpm dev          # start the dev server at http://127.0.0.1:5173
pnpm test         # run tests
pnpm run lint     # lint
pnpm run fmt      # reformat files to the project's style
pnpm run build    # type-check, then bundle into dist/
```

Lint and format checks run automatically before each commit. The type check and tests run before each push.

## Directory layout

`pd.ignore/` holds upstream repositories that are kept for reference. They are not part of this repository (see `.gitignore`), so clone them again from the addresses below when you move to another machine:

| Directory | Upstream | Notes |
| --- | --- | --- |
| `pixel-dungeon` | <https://github.com/watabou/pixel-dungeon> | The original game. Its engine lives in `PD-classes` |
| `PD-classes` | <https://github.com/watabou/PD-classes> | The game library used by the original (Noosa) |
| `SproutedPixelDungeon` | <https://github.com/dachhack/SproutedPixelDungeon> | Sprouted Pixel Dungeon. The source is on branch `v0.1.1`; `master` is an empty shell |
| `YetAnotherPixelDungeon` | <https://github.com/ConsideredHamster/YetAnotherPixelDungeon> | Yet Another Pixel Dungeon |
| `shattered-pixel-dungeon` | <https://github.com/00-Evan/shattered-pixel-dungeon> | Shattered Pixel Dungeon, libGDX version |
| `remixed-dungeon` | <https://github.com/nyrds/remixed-dungeon> | Remixed Dungeon, libGDX version |
| `espd` | <https://gitlab.com/K.W.W.T/espd> | Easier Sprouted PD, a Chinese edition |

## License

This project is released under the GNU General Public License version 3 or later (GPL-3.0-or-later). See [LICENSE](LICENSE). The 7 upstream repositories above are released under GPL version 3 as well.

## Disclaimer

This is an unofficial fan project. It is not affiliated with Watabou, the author of the original game, or with the authors of any variant. The names Pixel Dungeon and its variants belong to their respective authors.
