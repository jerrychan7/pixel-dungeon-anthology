# Pixel Dungeon Anthology: Web Edition

English | [简体中文](README.md)

Pixel Dungeon Anthology: Web Edition brings Pixel Dungeon and its variants to the browser as a single collection.

## What it is

- Our goal is to make every Pixel Dungeon variant playable in one place, directly in the browser.
- The game rules are being rewritten from scratch in TypeScript, without relying on the original Java code.
- The original game has a built-in wiki. We would also like to add plugin support.

## Play online

Web Edition v0.1.0 is live. Visit the [collection home page](https://jerrychan7.github.io/pixel-dungeon-anthology/), [play the original game](https://jerrychan7.github.io/pixel-dungeon-anthology/original/), or [browse the wiki](https://jerrychan7.github.io/pixel-dungeon-anthology/wiki/original/).

## Status

The first release includes the original Pixel Dungeon 1.9.2a with a game interface in 26 languages. No source code was ever published for 1.9.2a: what it changed relative to 1.9.1 was taken from the bytecode of the official APK in `upstream/`, with the third-party pixel-dungeon-gdx used only as a reference.

## Development

The project uses TypeScript 7, Vite 8, Vitest 5, Solid 2, oxlint, oxfmt, and codegraph (which builds code indexes for the upstream Java repositories).

The game images are packed with the `sharp` npm package. On platforms it has no prebuilt binary for (Termux, for example), install `cwebp` yourself (`pkg install libwebp`); the error message lists the commands for other systems.

Node.js 26 or newer is required, and the `engines` field in `package.json` requires the same (`scripts/check-refs.ts` runs TypeScript directly, which Node 26 supports by default). The package manager is pnpm. With nvm, run `nvm install` in the repository root to install and switch to the version in `.nvmrc`; after that, `nvm use` switches to it.

```sh
pnpm install      # install dependencies
pnpm dev          # start the dev server: http://127.0.0.1:5173 is the home page, /original/ the game (plus https addresses on the LAN, see below)
pnpm test         # run all tests
pnpm run test:src # run only the tests under src/; test:scripts runs only those under scripts/
pnpm run test:quick # run only the tests under src/ that run in Node, without the UI tests
pnpm run test:sweep # run only the UI sweeps over all screens
pnpm run lint     # lint (oxlint, import checks for the game logic, and reference checks)
pnpm run fmt      # reformat files to the project's style
pnpm run logic-imports # check how the files under src/logic/ import each other
pnpm run refs     # check references in docs and source comments
pnpm run refs -- coverage <repo>     # list the Java files in one repo not yet referenced by research docs, and the members of referenced files not yet pointed to
pnpm run md-graph # query docs section by section (md-graph subcommands)
pnpm run build    # type-check, then bundle into dist/
pnpm run fonts    # report the pixel font subsets the build will cut, and any missing characters
```

### Opening it from another device on the LAN

After `pnpm dev` or `pnpm preview` starts, every LAN IPv4 address of this machine (`10.*`, `172.16.*` to `172.31.*`, `192.168.*`) accepts `https` connections on the same port and forwards them unchanged to the local server. They are listed as the `Network:` lines. On this machine, keep using `http`.

- While this is on, **anyone on the same network can open the game**. With `pnpm dev` they can also read the version-controlled files in the project directory (source, docs, assets), `node_modules/`, and any uncommitted files whose names are not in the list below. Use it only on networks you trust. Set `PD_LAN=off` to turn it off, for example `PD_LAN=off pnpm dev`.
- The dev server does not serve these to anyone, including this machine: files and directories with `.ignore` in their names (`pd.ignore/`, `plans.ignore/` and so on), `.claude/`, `.git/`, `.env*`, certificate and key files, `.npmrc`, `.yarnrc.yml`, `.vitest/`, `.vscode/settings.json`, `*.tsbuildinfo`, `coverage/`, `dist/`.
- `/__open-in-editor`, which makes this machine's editor open a file, answers 403 to requests from the LAN. It still works locally.
- Private addresses on VPN interfaces and Docker bridges are listened on too, so people on those networks can also open it. On a cloud host whose public address is mapped to a private one, people on the internet may be able to open it.
- It has to be `https`: saving needs `navigator.locks`, which browsers do not provide on `http` LAN addresses.
- The certificate is generated on this machine with `openssl` on first use and kept in `.lan-cert.ignore/` (not committed). It is regenerated when the machine gets an address that the certificate does not list, or when it has expired. The new one also lists earlier addresses (8 at most), so switching between networks does not require trusting it again each time. The browser warns that it is not trusted the first time; choose to continue.
- Saves belong to the address: `localhost` and each LAN address have their own. After this machine's LAN address changes, saves made under the old address are not visible under the new one.
- Without `openssl`, a message is printed and LAN access stays off. With `--host`, Vite listens on the network itself: there is no `https` forwarding, and `/__open-in-editor` is not blocked.
- Only tried on macOS. Linux, Windows and Termux are untested. On Windows `openssl` must be on `PATH`; on Termux, if Node cannot read the network interfaces, only a message is printed.

The original images and sounds are committed under `assets/original/pixel-dungeon/`, and the source pixel fonts under `assets/fusion-pixel/`. The sprite atlas, the sound pack, the UI fonts and the pixel font subsets are generated from them by the build and the dev server and are not committed (see [tech-stack.md](docs/architecture/tech-stack.md#原版的图片和声音从哪里来), in Chinese), so development, tests and builds do not need `pd.ignore/`.

Lint (oxlint, import checks for the game logic, and reference checks) and format checks run automatically before each commit. The type check and the tests under `src/` that run in Node (`pnpm run test:quick`) run before each push. The hook does not run the UI tests or the tests under `scripts/`: run `pnpm test` yourself before merging into `main`; CI will take this over later. The reference check needs the codegraph index; when it is missing, the check fails and prints how to build it.

To query the docs, use `pnpm run refs -- find <path>`, `pnpm run refs -- explore <keyword>`, `pnpm run refs -- unused`, or `pnpm run refs -- coverage <repo>`. See [references.md](docs/conventions/references.md) for details.

## Directory layout

`pd.ignore/` holds repositories that are kept for reference. They are not part of this repository (see `.gitignore`), so clone them again from the addresses below when you move to another machine, then follow the steps under the table. The first column is the directory relative to `pd.ignore/`.

| Directory | Upstream | Notes |
| --- | --- | --- |
| `original/pixel-dungeon` | <https://github.com/watabou/pixel-dungeon> | The original game's code, pinned at 1.9.1 (no source code was published for 1.9.2a) |
| `original/PD-classes` | <https://github.com/watabou/PD-classes> | The game library used by the original (Noosa), that is, its engine |
| `SproutedPixelDungeon` | <https://github.com/dachhack/SproutedPixelDungeon> | Sprouted Pixel Dungeon. The source is on branch `v0.1.1`; `master` is an empty shell |
| `YetAnotherPixelDungeon` | <https://github.com/ConsideredHamster/YetAnotherPixelDungeon> | Yet Another Pixel Dungeon |
| `shattered-pixel-dungeon` | <https://github.com/00-Evan/shattered-pixel-dungeon> | Shattered Pixel Dungeon, libGDX version |
| `remixed-dungeon` | <https://github.com/nyrds/remixed-dungeon> | Remixed Dungeon, libGDX version |
| `espd` | <https://gitlab.com/K.W.W.T/espd> | Easier Sprouted PD, a Chinese edition |
| `pixel-dungeon-gdx` | <https://github.com/gnojus/pixel-dungeon-gdx> | A third-party port of the original game to libGDX, matching 1.9.2a. Not an upstream. It is reference code for porting what 1.9.2a changed relative to 1.9.1, and the cited source of some of the English sentences changed or added in 1.9.2a. The official APK is the authority: where the two differ, the APK wins |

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

   Each index lives in the `.codegraph/` directory inside the repository's own directory and records the file contents at the time it was built. After switching a repository to another commit, for example after updating [`upstream.lock.json`](upstream.lock.json), run `pnpm exec codegraph sync` in that same directory so the index catches up with the new content. `init` only builds an index the first time and does nothing to an index that already exists. If an index is broken, delete its `.codegraph/` directory and build it again with the command above.

## License

This project is released under the GNU General Public License version 3 or later (GPL-3.0-or-later). See [LICENSE](LICENSE). The 7 upstream repositories above are released under GPL version 3 as well. `pixel-dungeon-gdx` has no license file of its own; most of its source files keep the GPL header of the original game.

The game graphics and sounds are from Watabou's [Pixel Dungeon](https://github.com/watabou/pixel-dungeon) and are distributed under GPLv3; the build packs the images into one and converts it to lossless WebP, and concatenates the short sounds into one file without re-encoding them. What each part is licensed under, and what has not been confirmed, is recorded in [docs/licenses.md](docs/licenses.md) (in Chinese).

## Disclaimer

This is an unofficial fan project. It is not affiliated with Watabou, the author of the original game, or with the authors of any variant. The names Pixel Dungeon and its variants belong to their respective authors.
