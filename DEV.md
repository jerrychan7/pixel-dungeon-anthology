# 像素地牢合集·网页版开发指南

[返回项目介绍](README.md)

游戏规则用 TypeScript 从零重写，运行时不依赖原来的 Java 代码。网站根目录是合集首页，`original/` 是原版游戏，`wiki/original/` 是原版 Wiki。

第一款移植的是原版 Pixel Dungeon 1.9.2a。官方没有公开 1.9.2a 的源码：1.9.2a 相对 1.9.1 的改动取自版本库 `upstream/` 里官方安装包的字节码，第三方的 pixel-dungeon-gdx 只作参考。

## 开发

用到的工具是 TypeScript 7、Vite 8、Vitest 5、Solid 2、oxlint、oxfmt 和 codegraph（给上游的 Java 仓库建代码索引）。

拼游戏图片用 npm 依赖 `sharp`。它没有预编译包的平台（例如 Termux）要自己装 `cwebp`，例如 `pkg install libwebp`；别的系统的命令在缺它时的报错里。

需要 Node.js 26 或更高版本，`package.json` 的 `engines` 字段也是这样要求的（`scripts/check-refs.ts` 直接跑 TypeScript，Node 26 默认支持）。包管理器用 pnpm。用 nvm 的话，在仓库根目录运行 `nvm install` 会按 `.nvmrc` 装好并切到合适的版本，以后用 `nvm use` 切换。

```sh
pnpm install      # 安装依赖
pnpm dev          # 启动开发服务器：http://127.0.0.1:5173 是首页，/original/ 是游戏（局域网里另有 https 地址，见下）
pnpm test         # 跑全部测试；界面测试要用本机装好的 Chrome，没装时跳过它们并说明原因
pnpm run test:src # 只跑 src/ 的测试；test:scripts 只跑 scripts/ 的
pnpm run test:quick # 只跑 src/ 下在 Node 里跑的测试，不含界面测试
pnpm run test:node # 只跑在 Node 里跑的测试（src/ 和 scripts/）
pnpm run test:sweep # 只跑界面扫描
pnpm run test:queue # 完整测试、打包等命令整台机器同时只跑一个，看谁在跑、谁在排队
pnpm run lint     # 静态检查（oxlint、规则代码的 import 检查与引用核对）
pnpm run fmt      # 按项目配置自动排版
pnpm run logic-imports # 检查 src/logic/ 的文件怎么互相 import
pnpm run refs     # 核对文档与源码注释里的引用
pnpm run refs -- coverage --variant original --scope actors/hero # 查原版英雄包的调研缺漏
pnpm run md-graph # 按小节查询文档（md-graph 子命令）
pnpm run build    # 类型检查加打包，产物在 dist/
pnpm run preview  # 先打包，再打开产物看：http://127.0.0.1:4173 。站点地图、离线缓存这些只有打包后才有；不想重新打包时用 pnpm exec vite preview
pnpm run analyze  # 看 JS 由哪些模块组成、各占多大：另外打包一次，完成后打开报告，不动 dist/
pnpm run check:subpath # 打包以后，查产物放在子目录下能不能用
pnpm run fonts    # 报告打包时会切出哪些像素字体、有没有缺字
```

让 AI 在浏览器里玩或验证游戏见 [docs/operations/webmcp.md](docs/operations/webmcp.md)，在命令行里玩见 [docs/operations/play-cli.md](docs/operations/play-cli.md)。

### 从局域网的别的设备打开

`pnpm dev` 和 `pnpm preview` 启动后，会在本机每个局域网 IPv4 地址（`10.*`、`172.16.*` 到 `172.31.*`、`192.168.*`）的同一端口接 `https` 连接，原样转给本机的服务，地址列表里的 `Network:` 行就是。本机仍然用 `http` 打开。

- 开着时，**同一网络里的人都能打开**。`pnpm dev` 下他们还能读到项目目录里进版本库的文件（源码、文档、素材）、`node_modules/`，以及名字不在下面这些里的未提交文件。只在信得过的网络用。不想开放时设环境变量 `PD_LAN=off`，例如 `PD_LAN=off pnpm dev`。
- 开发服务器不给任何人（本机也一样）经网址读这些：名字带 `.ignore` 的文件和目录（`pd.ignore/`、`plans.ignore/` 等）、`.claude/`、`.git/`、`.env*`、证书和密钥文件、`.npmrc`、`.yarnrc.yml`、`.vitest/`、`.vscode/settings.json`、`*.tsbuildinfo`、`coverage/`、`dist/`。
- 让本机编辑器打开文件的 `/__open-in-editor`，从局域网访问返回 403，本机照常能用。
- 虚拟专用网（VPN）网卡、Docker 网桥上的私有地址也会监听，连到那些网络的人同样能打开。云主机把公网地址映射到私有地址时，公网上的人也可能打开。
- 必须是 `https`：存档要用的 `navigator.locks` 在局域网的 `http` 地址上没有。
- 证书第一次用时用 `openssl` 在本机生成，放在 `.lan-cert.ignore/`（不进版本库）。本机出现证书里没写的地址、或者证书过期时重新生成，新证书连以前的地址一起写（最多 8 个），在几个网络之间来回换不用每次重新信任。浏览器第一次打开会提示证书不受信任，选“继续访问”。
- 存档跟着网址走：`localhost`、每个局域网地址各有各的存档，本机换了局域网地址以后，原来地址下的存档在新地址看不到。
- 找不到 `openssl` 时只打印一句说明，不开局域网访问。用 `--host` 启动时由 Vite 自己对外监听，这时没有 `https` 转发，`/__open-in-editor` 也不拦。
- 只在 macOS 上实际试过。Linux、Windows 和 Termux 没有实测；Windows 要让 `openssl` 在 `PATH` 里，Termux 上 Node 读不到网卡地址时只打印说明。

原版的图片和声音源文件在 `assets/original/pixel-dungeon/`，像素字体的源文件在 `assets/fusion-pixel/`。大图、声音包、界面字体和像素字体子集在打包和开发时由它们生成，不提交（见 [tech-stack.md](docs/architecture/tech-stack.md#原版的图片和声音从哪里来)）；开发、测试、打包都不需要 `pd.ignore/`。

提交时会自动跑 lint（oxlint、规则代码的 import 检查与引用核对）和格式检查，推送前会自动跑类型检查和 `src/` 下在 Node 里跑的测试（`pnpm run test:quick`）。钩子不跑界面测试和 `scripts/` 的测试：合入 `main` 前自己跑一次 `pnpm test`。推送 `main`、开 PR 和发布时 CI 会再跑完整检查，见[检查、发布和回退](docs/operations/releasing.md)。引用核对要用到 codegraph 的索引，没建索引时会报错并提示建法。

查文档用 `pnpm run refs -- find <路径>`、`pnpm run refs -- explore <关键词>`、`pnpm run refs -- unused`，详细见 [references.md](docs/conventions/references.md#查询)。

### 按变体查调研和移植进度

正式调研写在 `docs/research/<变体>/`，例如 [original/](docs/research/original/) 对应原版游戏和引擎两个仓库。只统计从这里指到这个变体源码的链接。跨变体比较放 [shared/](docs/research/shared/)，技术调研放 [technical/](docs/research/technical/)，都不代替[移植前的调研](docs/operations/porting-a-unit.md#2-写调研文档)。

```sh
pnpm run refs -- coverage                          # 所有仓库的调研汇总，含只作参考的 gdx
pnpm run refs -- coverage original/PD-classes       # 只查原版引擎
pnpm run refs -- coverage --variant espd --scope Hero.java
pnpm run porting generate --variant espd           # 生成简单发芽的清单
pnpm run porting status --variant espd             # 统计移植进度，核对是否先做了调研
pnpm run porting pending --variant espd --scope actors/hero
```

`porting` 不指定变体时只看原版；`--all` 查所有要移植的变体，不含 `gdx`。查一个包或文件可加 `--scope`。加了它，`generate` 只预览，`status` 只统计，不会更新清单和进度文件。详见[调研覆盖率](docs/conventions/references.md#按变体查调研覆盖率)和[移植清单](docs/porting/README.md)。

## 目录

`pd.ignore/` 放参考用的仓库。它们不进版本库（已被 `.gitignore` 忽略），换机器时按下面的地址 clone，再按表后的步骤准备。第一列是相对于 `pd.ignore/` 的目录。

| 目录                      | 上游                                                          | 说明                                                                                                                                                                                          |
| ------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `original/pixel-dungeon`  | <https://github.com/watabou/pixel-dungeon>                    | 原版的游戏代码，钉在 1.9.1（官方没有公开 1.9.2a 的源码）                                                                                                                                      |
| `original/PD-classes`     | <https://github.com/watabou/PD-classes>                       | 原版用的游戏库（Noosa），也就是引擎                                                                                                                                                           |
| `SproutedPixelDungeon`    | <https://github.com/dachhack/SproutedPixelDungeon>            | Sprouted Pixel Dungeon，源码在分支 `v0.1.1`（`master` 是空壳）                                                                                                                                |
| `YetAnotherPixelDungeon`  | <https://github.com/ConsideredHamster/YetAnotherPixelDungeon> | Yet Another Pixel Dungeon                                                                                                                                                                     |
| `shattered-pixel-dungeon` | <https://github.com/00-Evan/shattered-pixel-dungeon>          | Shattered Pixel Dungeon，libGDX 版                                                                                                                                                            |
| `remixed-dungeon`         | <https://github.com/nyrds/remixed-dungeon>                    | Remixed Dungeon，libGDX 版                                                                                                                                                                    |
| `espd`                    | <https://gitlab.com/K.W.W.T/espd>                             | Easier Sprouted PD（简单发芽），中文版                                                                                                                                                        |
| `pixel-dungeon-gdx`       | <https://github.com/gnojus/pixel-dungeon-gdx>                 | 第三方把原版搬到 libGDX 的移植，内容对应 1.9.2a。不是上游。移植 1.9.2a 相对 1.9.1 的改动时作参考代码，1.9.2a 改过或新增的部分英文句子也以它为出处；依据是官方安装包，两者不一致时以安装包为准 |

下面的命令用 `pnpm exec`，先运行 `pnpm install` 装依赖。

准备步骤：

1. 按上表的地址 clone 到第一列的目录，再切到 [`upstream.lock.json`](upstream.lock.json) 里记录的提交。
2. 关掉 codegraph 的匿名使用统计。它默认开启，每台机器关一次：`pnpm exec codegraph telemetry off`。
3. 建代码索引。读上游代码时靠这些索引，用法见 [AGENTS.md](AGENTS.md)。一共 7 个索引位置：`original/` 一个（原版的两个仓库共用），其余六款各一个。循环里的 `original` 指的是 `pd.ignore/original/` 这个目录。`--local-only` 让索引目录不进版本控制。

   ```sh
   for d in original SproutedPixelDungeon YetAnotherPixelDungeon shattered-pixel-dungeon remixed-dungeon espd pixel-dungeon-gdx; do
     (cd "pd.ignore/$d" && pnpm exec codegraph init --yes --local-only)
   done
   ```

   索引建在各仓库自己目录下的 `.codegraph/` 里，记的是建索引时文件的内容。以后把某个仓库切到别的提交，例如更新 [`upstream.lock.json`](upstream.lock.json) 之后，要在同一个目录里运行 `pnpm exec codegraph sync`，让索引跟上新的内容。`init` 只管第一次建索引，对已经建好的索引不做任何事。索引坏了就删掉那个 `.codegraph/` 目录，再按上面的命令建一次。

版本库里还有查原版 1.9.2a 用的两样东西：`upstream/` 放官方安装包（许可情况见 [docs/licenses.md](docs/licenses.md#原版-192a-的安装包)），`scripts/apk/` 放反汇编和比较它的脚本（用法见[调研文档](docs/research/original/version-1-9-2a.md#怎样重跑反汇编和比较)）。

## 许可证

本项目以 GNU General Public License version 3 or later（GPL-3.0-or-later，GNU 通用公共许可证第 3 版或更新版本）发布，全文见 [LICENSE](LICENSE)。上面 7 个上游仓库也都以 GPL 第 3 版发布。`pixel-dungeon-gdx` 没有单独的许可证文件，它的源码大多保留原版的 GPL 头。

游戏的图片和声音出自 Watabou 的 [Pixel Dungeon](https://github.com/watabou/pixel-dungeon)，按 GPLv3 分发；打包时本项目把图片拼成一张并转成无损 WebP，把短声音原样接成一个文件。各部分的许可和还没有确认的地方见 [docs/licenses.md](docs/licenses.md)。

## 声明

这是非官方的粉丝作品，与原作作者 Watabou 及各变体作者无关。Pixel Dungeon 及各变体的名称归其各自作者所有。
