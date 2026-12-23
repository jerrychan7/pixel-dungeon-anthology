# 许可记录

记录发布物里有哪些别人的东西、各用什么许可、发布时要一起给出什么。这是开发者整理的记录，不是法律意见；标了「没有确认」的地方，公开发布前要找懂的人看。

本项目按 GPL-3.0-or-later 发布，全文见 [LICENSE](../LICENSE)。

## 缝合像素字体

- 来源：[缝合像素字体](https://github.com/TakWolf/fusion-pixel-font) 2026.11.10 版的[发布页](https://github.com/TakWolf/fusion-pixel-font/releases/tag/2026.11.10)。换版本时这里的版本号和校验值一起改，许可文件重新照抄。

| 包 | sha256 |
|---|---|
| `fusion-pixel-font-8px-proportional-otf.woff2-v2026.11.10.zip` | `cb1d435a12f5c7c6037e38542098288672dd08d354020f3ad844b0f1abe5e99a` |
| `fusion-pixel-font-10px-proportional-otf.woff2-v2026.11.10.zip` | `210477df6415e4c87fee126ff185e3dd43116cb52e4fb3cabf604ecc90523101` |
| `fusion-pixel-font-12px-proportional-otf.woff2-v2026.11.10.zip` | `4a0bab32ebb6ca0525f87024f3adbacf409a74b0fc8373d5345c93b1b7cbb075` |

- 版本库里放的是这三个包里的原样文件，在 `assets/fusion-pixel/`，内容和名字都没有改。每个包取 `zh_hans`、`zh_hant`、`ja`、`ko` 四个文件：

| 文件 | sha256 |
|---|---|
| [px8/fusion-pixel-8px-proportional-ja.otf.woff2](../assets/fusion-pixel/px8/fusion-pixel-8px-proportional-ja.otf.woff2) | `3662ae3023bc1a0549ed696accdebbdc460369d77b22cc2b170d64e7b93e526a` |
| [px8/fusion-pixel-8px-proportional-ko.otf.woff2](../assets/fusion-pixel/px8/fusion-pixel-8px-proportional-ko.otf.woff2) | `2fcae456e1fd3a7e377b746b8d16078ebff8151e70f14ba212ec1922cdf91012` |
| [px8/fusion-pixel-8px-proportional-zh_hans.otf.woff2](../assets/fusion-pixel/px8/fusion-pixel-8px-proportional-zh_hans.otf.woff2) | `6fe4e0fdfdf00dd1c8175f68ffa8898298bba467f8259c82663432961074a301` |
| [px8/fusion-pixel-8px-proportional-zh_hant.otf.woff2](../assets/fusion-pixel/px8/fusion-pixel-8px-proportional-zh_hant.otf.woff2) | `e9a0d5f61f0dd751a9f4fafc2d6407cc8280db478e5d94d2aaab15532d2e2fae` |
| [px10/fusion-pixel-10px-proportional-ja.otf.woff2](../assets/fusion-pixel/px10/fusion-pixel-10px-proportional-ja.otf.woff2) | `1b1c53b281356d5e17f047649dff9ebe582d8ad97a05f0b65d31f09a106e6ca2` |
| [px10/fusion-pixel-10px-proportional-ko.otf.woff2](../assets/fusion-pixel/px10/fusion-pixel-10px-proportional-ko.otf.woff2) | `fba5a156ff1e0786ecd9089ad5fae6b672b2da83df2725756caabdeec3fe035f` |
| [px10/fusion-pixel-10px-proportional-zh_hans.otf.woff2](../assets/fusion-pixel/px10/fusion-pixel-10px-proportional-zh_hans.otf.woff2) | `d9c57caf1008bafa9cdfff747c8a3c64818a1edd2494c421c5133e2ca760d544` |
| [px10/fusion-pixel-10px-proportional-zh_hant.otf.woff2](../assets/fusion-pixel/px10/fusion-pixel-10px-proportional-zh_hant.otf.woff2) | `f1265c85c2ade71ba932e13bcef4f45d0b4012d1dc99ce6b5a93e49e0c039ca7` |
| [px12/fusion-pixel-12px-proportional-ja.otf.woff2](../assets/fusion-pixel/px12/fusion-pixel-12px-proportional-ja.otf.woff2) | `076655997e004dc01c66d7589340e89ddf198dc4ffa187fb2a600a8c708f2151` |
| [px12/fusion-pixel-12px-proportional-ko.otf.woff2](../assets/fusion-pixel/px12/fusion-pixel-12px-proportional-ko.otf.woff2) | `63ffafbb012598d43133a8bdabac3c87c93c54904c2634b8084fb2916ed72428` |
| [px12/fusion-pixel-12px-proportional-zh_hans.otf.woff2](../assets/fusion-pixel/px12/fusion-pixel-12px-proportional-zh_hans.otf.woff2) | `4f0ccc75b874c97b79d0cbfa5babcd51d1fdc7da5be4ddc7f2895ccae3bc301d` |
| [px12/fusion-pixel-12px-proportional-zh_hant.otf.woff2](../assets/fusion-pixel/px12/fusion-pixel-12px-proportional-zh_hant.otf.woff2) | `014353cc54e403d63cb64238c5b087f1ecbe62a5ee5b2a15988ddc5ba9704e97` |

- 包里的 `latin` 变体没有放：字母文字用到的字里，它和 `zh_hans` 只有 10、12 像素的 9 个标点点阵不同，这 9 个记在 [latin-punctuation.ts](../scripts/lib/pixel-font/latin-punctuation.ts)，是照抄的字体数据，同样按 OFL。
- 许可：SIL Open Font License 1.1。全文和版权声明在 [OFL.txt](../public/licenses/fusion-pixel/OFL.txt)，它包含的上游字体的许可在同一目录下的各个子目录。
- 发布产物里的字体是改过的版本：打包时只留要用的字，给字形加一圈黑描边，重新编成彩色字体，做法见 [generator.ts](../scripts/lib/pixel-font/generator.ts)。
- 名字：改过的字体不叫 Fusion Pixel，字体内部的名字是 `Pixel Dungeon Pixel 8` 这样的。主 `OFL.txt` 没有声明保留名，但 [boutique-bitmap-9x9 的许可文件](../public/licenses/fusion-pixel/boutique-bitmap-9x9/OFL.txt)里写着 `Reserved Font Name 'Fusion Pixel'`，OFL 第 3 条不允许改过的版本用保留名，所以按有保留名处理。
- OFL 的要点：可以嵌入、修改、随软件一起分发，可以进版本库；每一份都要带版权声明和许可全文；不能把字体单独拿来卖；改过的字体仍然是 OFL，不能改成 GPL。
- 没有确认：OFL 的字体和 GPLv3 的程序一起分发，通常认为是两个独立作品放在一起；本项目的字体是单独的文件，没有编进程序。

| 子目录 | 用在哪个字号 | 许可文件里写的 |
|---|---|---|
| ark-pixel | 10、12 | OFL 1.1 |
| galmuri | 8、10、12 | OFL 1.1 |
| cubic-11 | 12 | OFL 1.1，其中引的 M+ 等写的是「可自由使用、修改、分发」 |
| boutique-bitmap-7x7 | 8 | OFL 1.1，原作者部分写的是「可自由使用、修改、分发，衍生字型的授权相同」 |
| boutique-bitmap-9x9 | 10 | 同上 |
| misaki | 8 | 可自由使用、修改、分发 |
| miseki-bitmap | 8 | OFL 1.1 |

## 原版的代码和素材

- [Pixel Dungeon](https://github.com/watabou/pixel-dungeon) 和它的游戏库 [PD-classes](https://github.com/watabou/PD-classes)，作者 Watabou，GPLv3。本项目的代码是用 TypeScript 按它们重写的，按 GPLv3 的衍生作品对待。钉住的提交见 [upstream.lock.json](../upstream.lock.json)。
- 图片和声音在原版仓库的 `assets/` 里，仓库整体是 GPLv3。界面字体是由原版的字体图生成的，同样对待。
- **源文件在版本库里**（2026-12-23 起）：82 个 PNG 和 49 个 MP3 原样放在 [assets/original/pixel-dungeon/](../assets/README.md)，没有改动。
- **打包产物里有**：图片拼成的大图和坐标表、由字体图生成的界面字体、声音。图片和声音出自 Watabou 的 Pixel Dungeon，按 GPLv3 分发。本项目的改动：82 张 PNG 拼成一张并转成无损 WebP，每张图的像素没有改，PNG 里附带的色彩信息块没有保留（页面载入时再按坐标切回各张）；字体图加黑描边、改成彩色字体；短声音在产物里拼成一个文件，声音数据没有改，也没有重新编码。见[原版的图片和声音从哪里来](architecture/tech-stack.md#原版的图片和声音从哪里来)。
- 没有确认：素材有没有单独的授权约定。原版的关于页单独写了音乐作者 Cube_Code；仓库里没有找到只针对音乐的许可说明。

## 别的版本的译文

简体中文、繁体中文、日语、韩语、俄语、德语、法语、西班牙语、巴西葡萄牙语的译文取自下面三个仓库：简体中文三个都用，其余语言用 Shattered Pixel Dungeon 和 Remixed Dungeon。取来的译文有改动，没有可用来源的由本项目自译；除简体中文外，这些改动和自译没有经过母语者审校。提交见 [upstream.lock.json](../upstream.lock.json)；每个译文文件开头写来源和整理日期，同目录的 `<代码>.sources.ts` 写每一条取自哪里、哪些是改过或自己写的。

| 仓库 | 许可 |
|---|---|
| [Shattered Pixel Dungeon](https://github.com/00-Evan/shattered-pixel-dungeon) | GPLv3 |
| [Easier Sprouted PD](https://gitlab.com/K.W.W.T/espd) | GPLv3 |
| [Remixed Dungeon](https://github.com/nyrds/remixed-dungeon) | GPLv3 |

- GPLv3 第 5 条要求改过的文件写明改了、什么时候改的，词条文件开头的说明就是为这个。
- 没有确认：这些仓库里由社区翻译者贡献的译文是否都按仓库的许可提交；没有查到译者名单。关于页致谢这三个项目。

## npm 依赖

列出方法：`pnpm licenses list --prod` 是进产物的，`pnpm licenses list --dev` 是只在开发时用的。

- 按 `--prod` 列出的有 `solid-js`、`@solidjs/web`、`@solidjs/signals`、`seroval`、`seroval-plugins`、`csstype`，都是 MIT；MIT 要求分发时带上版权声明和许可文本，打包时复制到 `licenses/npm/`。`csstype` 是 `@solidjs/web` 依赖的类型声明，编译后没有任何代码进产物，所以不带它的许可；其余几个不管打包时用到多少都带上。
- 生成大图用的 `sharp`（Apache-2.0，可选依赖）带着 libvips 的预编译包（LGPL-3.0-or-later）；装不上它的平台用系统装的 `cwebp`（libwebp，BSD-3-Clause）。两者都只在开发和打包时运行，不进产物。
- 只在开发时用：大部分是 MIT，另有 Apache-2.0（TypeScript 等）、MPL-2.0（Vite 用的 `lightningcss`）、ISC、BSD-3-Clause、0BSD。它们的代码不进产物。
- 加了进产物的依赖，要在 [licenses.plugin.ts](../scripts/licenses.plugin.ts) 里加上它的许可文件。

## 发布网页时要一起给出什么

打包产物的 `licenses/` 里有：本项目的 GPL 全文、这份记录（`README.txt`，相对链接改指产物里的文件或仓库网址）、npm 依赖的许可；字体的 OFL 和上游字体许可在 `licenses/fusion-pixel/`。

还要做、打包脚本做不了的：

- 页面上让玩家找得到源码和许可：关于页给出仓库地址和这份记录的链接。仓库要是公开的。
- 源码要和发布的版本对得上：给出构建这一版用的提交或标签，并保持可以免费取得。GPLv3 第 6 条 d 项说的是从网络提供目标代码时，以同样方便的方式提供对应源码；网页游戏的代码发到了玩家的浏览器里，按分发对待。
- 对应源码包括构建脚本和 `package.json`、锁文件。
- 产物里带着原版的图片、声音和由原版字体图生成的字体，这份记录（注明原版作者、许可和改动）要跟着发布。
- 不暗示是原版或各变体作者的官方作品。
