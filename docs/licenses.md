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

## Pixelated Elegance

希伯来语界面和画布里希伯来字母用的像素字体。这两处的数字、符号和拉丁字母用上面缝合像素字体的 10 像素字号。

- 来源：<https://ggbot.itch.io/pixelated-elegance-font> 的 0.4 版（2026-02-26 更新，这一版起有希伯来字母），2026-12-24 下载。换版本时这里的版本号和校验值一起改。
- 作者：GGBotNet；希伯来字母是 Niv Baehr（blooperz）画的。
- 许可：CC0 1.0，作者放弃著作权，不要求署名。发布包里的 `License.txt` 是 CC0 全文，原样放在 [assets/pixelated-elegance/](../assets/README.md) 和 [public/licenses/pixelated-elegance/](../public/licenses/pixelated-elegance/License.txt)。发布页和包里的说明没有提到用了别人的字体；拉丁字母和希伯来字母是不是全由这两位原创，没有别的办法核实。

| 文件 | sha256 |
|---|---|
| `PixelatedElegance_Font_0_4.zip`（下载的包，不进版本库） | `743c09dd7c2289d7436bb40ea26e0d5a5c6f4843eee3e4ea7a4ee7e046aea453` |
| [Pixelated Elegance.ttf](../assets/pixelated-elegance/Pixelated%20Elegance.ttf) | `1f253be437d5264d6d55904d50f282185dafe476163aa85fe78b1ff0d405057d` |
| [License.txt](../assets/pixelated-elegance/License.txt) | `f4e7f373b9b996950337e8d41a4a2939c2d90b7725e9baf3d5084a22717ad328` |

- 版本库里的两个文件是包里的原样文件。包里另有设计工程文件 `.pxf` 和指向作者网站的链接，没有放。
- 发布产物里的字体和缝合像素字体一样是改过的版本：只留要用的字，给字形加黑描边，重新编成彩色字体，只取它的希伯来文部分，另补了字体里没有的希伯来语连接号 `־`（本项目画的三个像素的横线）。

## 原版的代码和素材

- [Pixel Dungeon](https://github.com/watabou/pixel-dungeon) 和它的游戏库 [PD-classes](https://github.com/watabou/PD-classes)，作者 Watabou，GPLv3。本项目的代码是用 TypeScript 按它们重写的，按 GPLv3 的衍生作品对待。钉住的提交见 [upstream.lock.json](../upstream.lock.json)。
- 图片和声音在原版仓库的 `assets/` 里，仓库整体是 GPLv3。界面字体是由原版的字体图生成的，同样对待。
- **源文件在版本库里**（2026-12-23 起）：82 个 PNG 和 49 个 MP3 原样放在 [assets/original/pixel-dungeon/](../assets/README.md)，没有改动；其中 9 张图取自官方 1.9.2a 安装包，见下面校验值一节。每个文件的 sha256 见本文末尾的[原版素材的校验值](#原版素材的校验值)。
- **打包产物里有**：图片拼成的大图和坐标表、由字体图生成的界面字体、声音。图片和声音出自 Watabou 的 Pixel Dungeon，按 GPLv3 分发。本项目的改动：82 张 PNG 拼成一张并转成无损 WebP，每张图的像素没有改，PNG 里附带的色彩信息块和 Photoshop、ImageReady 写的说明信息没有保留（页面载入时再按坐标切回各张）；字体图加黑描边、改成彩色字体；短声音在产物里拼成一个文件，点击声另外内嵌在主程序脚本里，声音数据都没有改，也没有重新编码。见[原版的图片和声音从哪里来](architecture/tech-stack.md#原版的图片和声音从哪里来)。
- **wiki 另外单独带一份**：页面用到的物品图、角色和怪物图、状态图标、地形图这些整张 PNG，原样（没有改动像素和数据）放在产物的 `assets/wiki-<原文件名>.<内容哈希>.png`。wiki 的英文标题字体由 `font2x.png` 生成，加黑描边、改成彩色字体；别的语言的标题字体是从缝合像素字体、Pixelated Elegance、Arabixel Adventure 里切出标题用到的字，放在 `fonts/wiki-title-*.woff2`，各自的许可同上面几节。
- 没有确认：素材有没有单独的授权约定。原版的关于页单独写了音乐作者 Cube_Code；仓库里没有找到只针对音乐的许可说明。

## 网站图标

- 浏览器标签页、主屏幕和安装用的图标取自原版素材：`assets/dashboard.png` 里标题页「关于」按钮的宝箱（第二个 32×32 的格子）。和上面的图片一样，作者 Watabou，GPLv3。
- 改动：按整数倍放大，不插值；苹果主屏和可裁成圆形的两份加了黑色底色。打包时由 [icons.ts](../scripts/lib/generated-assets/icons.ts) 生成，版本库里不另存图片。

## 语言按钮的图标

- 来源：[Easier Sprouted PD](https://gitlab.com/K.W.W.T/espd) 的 `app/src/main/assets/icons.png`，提交 `a370e2d785e630e8eeab4d96a7c5199d70431b6b`，GPLv3。
- 版本库里放的是整张原样文件 [assets/espd/icons.png](../assets/README.md#espd)，sha256 是 `6b273778a29c584c8ffede05864a799db42f6d1a2676dc445f34fc998222bb10`。
- 打包产物里只有其中一块 16×16 的图标（espd 的 `Icons.LANGS`，左上角在横 78、纵 16），像素没有改，做成 `data:` 网址编在用到它的各个脚本里（游戏和首页），见 [language-icon.plugin.ts](../scripts/language-icon.plugin.ts)。
- 这个图标很可能改自 [Shattered Pixel Dungeon](https://github.com/00-Evan/shattered-pixel-dungeon)（GPLv3）：它的提交 `e27c0fba113de04bb49751c04095168d43fe013d`（Evan Debenham，2016-01-28）的 `assets/icons.png` 在横 95、纵 42 处有几乎相同的图标，84 个不透明像素有 71 个颜色相同。espd 到 2017-03-08 的提交 `78c182d4` 才加入这个图标，当时放在同一个位置，`Icons.LANGS` 用的坐标也和 Shattered Pixel Dungeon 的相同；2017-09-20 的提交 `e0b9f971` 把它挪到现在的位置。
- 没有确认：图标最初是谁画的；上面写的是提交记录里的作者。

## 别的版本的译文

简体中文、繁体中文、日语、韩语、俄语、德语、法语、西班牙语、巴西葡萄牙语、意大利语、荷兰语、波兰语、乌克兰语、土耳其语、希腊语、匈牙利语、印尼语、马来语、越南语、捷克语、瑞典语、白俄语、世界语、阿拉伯语、希伯来语的译文取自下面三个仓库：简体中文三个都用；捷克语、瑞典语、白俄语、世界语只有 Shattered Pixel Dungeon 有，马来语、希伯来语只有 Remixed Dungeon 有，其余语言用这两个。取来的译文有改动，没有可用来源的由本项目自译；除简体中文外，这些改动和自译没有经过母语者审校。提交见 [upstream.lock.json](../upstream.lock.json)；每个译文文件开头写来源和整理日期，同目录的 `<代码>.sources.ts` 写每一条取自哪里、哪些是改过或自己写的。

| 仓库 | 许可 | 作者 | 作者写在哪 |
|---|---|---|---|
| [Shattered Pixel Dungeon](https://github.com/00-Evan/shattered-pixel-dungeon) | GPLv3 | Evan Debenham | Java 源码文件头 `Copyright (C) 2014-2026 Evan Debenham` |
| [Easier Sprouted PD](https://gitlab.com/K.W.W.T/espd) | GPLv3 | 没有查到 | 源码文件头和 README 没有；关于页的中文版只给了制作者的 QQ 号 |
| [Remixed Dungeon](https://github.com/nyrds/remixed-dungeon) | GPLv3 | NYRDS | 关于页的 `AboutScene_Txt_Intro`：`Remixed Dungeon by NYRDS based on Pixel Dungeon Source by Watabou.` |

Remixed Dungeon 的关于页另按语言列了译者（`AboutScene_Translation_Names`），游戏里的许可清单没有照抄这些名单。

- GPLv3 第 5 条要求改过的文件写明改了、什么时候改的，词条文件开头的说明就是为这个。
- 没有确认：这些仓库里由社区翻译者贡献的译文是否都按仓库的许可提交；除上面 Remixed Dungeon 关于页的名单外没有查到译者名单。关于页致谢这三个项目。

## 原版 1.9.2a 的安装包

调研原版 1.9.2a 时用作依据的官方安装包在版本库里：[upstream/Pixel_Dungeon-1.9.2a.apk](../upstream/Pixel_Dungeon-1.9.2a.apk)，原样放入，没有改动。打包产物和离线缓存清单里没有它。

| 文件 | sha256 |
|---|---|
| `Pixel_Dungeon-1.9.2a.apk` | `711216c9d55abff9b6a5039870c9f77f0ea06e8d374638689dadc1c35feac0c1` |

- 来源：文件由本仓库的使用者提供。它原来从哪里下载的，本项目没有记录。
- 没有找到为 1.9.2a 发布的源码，也没有找到针对 1.9.2a 的许可说明。官方 1.9.1 的源码以 GPLv3 发布。本项目不声明这个安装包适用什么许可。
- 安装包里除了游戏和引擎的代码、素材，还带着谷歌的库：`classes.dex` 里有 `com.google.android.gms`（Google Play 服务，包括登录）和 `com.android.vending.billing`（应用内购买）下的类。
- 没有确认：能不能在版本库里再分发这个安装包和它带的谷歌的库。

## npm 依赖

列出方法：`pnpm licenses list --prod` 是进产物的，`pnpm licenses list --dev` 是只在开发时用的。

- 按 `--prod` 列出的有 `solid-js`、`@solidjs/web`、`@solidjs/signals`、`seroval`、`seroval-plugins`、`csstype`，都是 MIT；MIT 要求分发时带上版权声明和许可文本，打包时复制到 `licenses/npm/`。`csstype` 是 `@solidjs/web` 依赖的类型声明，编译后没有任何代码进产物，所以不带它的许可；其余几个不管打包时用到多少都带上。
- 生成大图用的 `sharp`（Apache-2.0，可选依赖）带着 libvips 的预编译包（LGPL-3.0-or-later）；装不上它的平台用系统装的 `cwebp`（libwebp，BSD-3-Clause）。两者都只在开发和打包时运行，不进产物。
- 只在开发时用：大部分是 MIT，另有 Apache-2.0（TypeScript 等）、MPL-2.0（Vite 用的 `lightningcss`）、ISC、BSD-3-Clause、0BSD。它们的代码不进产物。
- 加了进产物的依赖，要在 [licenses.plugin.ts](../scripts/licenses.plugin.ts) 里加上它的许可文件，在[游戏里的许可清单](#游戏里的许可清单)里加一项。

## 游戏里的许可清单

关于页的「开源许可」打开游戏里的窗口，按原版、译文、语言按钮的图标、字体、程序库分组列出名称、作者和许可名，点一项显示产物里那份许可原文。列什么只写在 [license-list.ts](../src/shared/license-list.ts)。名称、作者、许可名照许可文件和本文，查不到的不写。

往产物里加一份许可文件（放进 `public/licenses/`，或者写进打包插件）时，在清单里加一项；漏了的话 [licenses.plugin.test.ts](../scripts/licenses.plugin.test.ts) 失败。

## 发布网页时要一起给出什么

打包产物的 `licenses/` 里有：本项目的 GPL 全文、这份记录（`README.txt`，相对链接改指产物里的文件或仓库网址）、npm 依赖的许可；字体的 OFL 和上游字体许可在 `licenses/fusion-pixel/`，Pixelated Elegance 的 CC0 全文在 `licenses/pixelated-elegance/`，Arabixel Adventure 的署名和许可在 `licenses/arabixel/`。

还要做、打包脚本做不了的：

- 页面上让玩家找得到源码和许可：关于页给出仓库地址和许可窗口，窗口最后链到这份记录。仓库要是公开的。
- 源码要和发布的版本对得上：给出构建这一版用的提交或标签（发布版的链接指向它的版本标签，见[发布一个版本](operations/releasing.md#发布一个版本)），并保持可以免费取得。GPLv3 第 6 条 d 项说的是从网络提供目标代码时，以同样方便的方式提供对应源码；网页游戏的代码发到了玩家的浏览器里，按分发对待。
- 对应源码包括构建脚本和 `package.json`、锁文件。
- 产物里带着原版的图片、声音和由原版字体图生成的字体，这份记录（注明原版作者、许可和改动）要跟着发布。
- 不暗示是原版或各变体作者的官方作品。

## 原版素材的校验值

版本库里 `assets/original/pixel-dungeon/` 下每个文件的 sha256。换文件时一起改。文件的来源有两处：

- `buffs.png`、`items.png`、`large_buffs.png`、`sheep.png`、`tiles0.png`、`tiles1.png`、`tiles2.png`、`tiles3.png`、`tiles4.png` 这 9 张图在 1.9.2a 里改过，取自官方安装包 `Pixel_Dungeon-1.9.2a.apk`（SHA-256 `711216c9d55abff9b6a5039870c9f77f0ea06e8d374638689dadc1c35feac0c1`）里 `assets/` 的同名文件，和安装包逐字节相同。安装包的来源和许可情况见[原版 1.9.2a 的安装包](#原版-192a-的安装包)。
- 其余文件和上游提交 `ca458a28f053612973d5d6059dae5f6f2ca4fcb7`（版本 1.9.1）的 `assets/` 里的同名文件逐字节相同。

| 文件 | sha256 |
|---|---|
| amulet.png | `5f9883fc0dded0fbcd72c61bfaf95ae3e10ec17b2524030444a51c8be9eec6c9` |
| arcs1.png | `e6e2bd49d330aa91df6570d9a5244d0615b88f1fd44d3550a07253fd95f5a156` |
| arcs2.png | `497380c15ce3e23b2867a25bc1b6a8ee7c6774cc88509c82484023bdbd1c9d88` |
| avatars.png | `f071e9f366010ad706018c99958785221fecfac4d0b03288b7ffc5af76a67701` |
| badges.png | `83b695100abdc3e1333d5a368ed843db2b2e64dac23afe65f46e9108479e0dd7` |
| banners.png | `0fed7ecfd0bd6b7c278fb783f05af525814c0ca4b48f360905a168c8eb5aa429` |
| bat.png | `024bd78c584a836e3fd72520e853aac80827fb1d7f7514483eb5dd88a6191056` |
| bee.png | `a270bcaf6b9415a952b0e26d801c1a1cca0805dd1faee96a7ce9e488123c4f8b` |
| blacksmith.png | `e5791bbb22d778edff54560488e702ae85db8269b8bfb5747dbfffa86d2b9793` |
| brute.png | `e3445b0550296668e4f2cf04b5adc305e97ed9d100439ddf2e1fcb7960ad37da` |
| buffs.png | `0eafd6717de41495122e94797cf43edda134406e5bb2744bc6f1637085df2ac5` |
| burning_fist.png | `4d13e046c8586a003dcd81b26cdba1886a2f275e125775586ebf7ced7c057bfb` |
| chrome.png | `e19e665b146657ecf87a80a48b6b8899dc66c363f191847c46231aa18b07f0d9` |
| crab.png | `2f9606f161913812cec4d0a364c568c8dc0172e2ca3d42fbbe74736fa23d5387` |
| dashboard.png | `3c50fa9ffd1424310050fcaff406fcfcfd4ebaf76dd85c7b8674738090706ff0` |
| demon.png | `61e59b23e4ddc4410939c35be5f5822f6e2c5d6551bd8040c1b2ba3b2f098de3` |
| dm300.png | `f243f5c38b9b9ee3c946d5836cc582b5e41cc22e34e4094054ebb93632adf8fe` |
| effects.png | `8741f6b12f30e8d0799a994bd2a8547822370b9e895ac13ba14a1c41ab819257` |
| elemental.png | `c782acfc5c230f27c4341ce6cf1e9813ace14a1e48a7ee3367a1aece5fec5635` |
| exp_bar.png | `ddd8d23ad5ffbef7f3746dc7c84372701fa358ade0771e7dddcdd6ad04e5505d` |
| eye.png | `a561e33f85ebe28c89ddbd176342a8bfe76938c732c30b95ced6f05b55dae44f` |
| fireball.png | `ce41283315154ec37fbcb2c5767ba57e1cf3d36d728cc7c8ac959fd4665ecae8` |
| font15x.png | `7b8d33d230db4d887191b148c96a918ef799d865a3f78e3f5f086dbb1413b13e` |
| font1x.png | `72e5df90b86959f9bb32d58f6350a351923ee003d432030d50aa110ac63f53b8` |
| font25x.png | `a793a84d611f4a2d0f61940af9c29ab3a8653a236212f2a21c08c65cef50ad8d` |
| font2x.png | `94f6ed145d1cb3ff68c2b15575df0c61f66f7c377400d5a0c3facb0e36a3889a` |
| font3x.png | `4c19e7f938b4a5114bd8a8f5bb3a94b543b12ce721b1c38fcd723db990e991b0` |
| ghost.png | `ca1e93b4991123c9208c3de3b003e9577d9a20f1b77f33daed3cb615cd4be145` |
| gnoll.png | `97e0f1792fcb1e1e60ade55c43a720252b3ef5e3e918d816f13e5eefb318fd71` |
| golem.png | `7e01a94128e4133a7237a363cdde585a4cd0450316a502b049ffc9a255370a1b` |
| goo.png | `49b920209b7616e78f39ea33b194f316c93f1bc9bad8e83f7e8e86a4c595d915` |
| hp_bar.png | `51e38e87f90596ef35e8aa6e015157e5703247e1bc627846de77ac55963419a1` |
| icons.png | `69ad1817d50b069ce5b26e36397b9a94b393a8bc456c042e7b506ce37de3fd8f` |
| items.png | `87598e4ee6cd8cb0a737faa89b79394f24dc7615aba0e28049eff6000ce95091` |
| king.png | `102b44f144ec535c810e5dda2543ed944d17c3217ab0754b9ebe7440be4d3afd` |
| large_buffs.png | `99f67f74654ecdb8e90f1376d98cd8c148c6d260f9a07ba5417c2df8d98465d0` |
| larva.png | `09d4c37960dd52995cdfe491f9b6f1b878cc3e48b0482a7f6cc2305f446e076d` |
| locked_badge.png | `f13b92350be980d1033209c3d38660666a0feb721df996ab3ebc8f014bc8865f` |
| mage.png | `f62aa34153950aba1ffbd9a89e1c2fa7ddbb11e101cb11b2f9518b19da2de02d` |
| mimic.png | `482a7e1eb42ea34e760a60f7faa701d098a0fd733e297522c34bb1e17782e17d` |
| monk.png | `9d08c564e9caf39bc4e83219d6a3906749786390007d6d6d0ff4a55dcdcffc5d` |
| pet.png | `94b120414b8dc6768c4c20eeef85ff9188f8ce5a170de3ff677dd3ba7906bd1a` |
| piranha.png | `f5684e5d772a0a6fcf64272f68abb5815215452e75658af3029faa42898e6528` |
| plants.png | `ff0737f2dc7025c8a10e2a2f1cf77265853ad13fdd4c81418c8b78d7c9d3e10b` |
| ranger.png | `42f4863ba55e5be6bc4fc7452315632cbc6c8cfb2a9ceec84d859a67aa3455a6` |
| rat.png | `47f16ac76e62ebc2f6e4283b65bc00d1032b620c8c3c64fc51ee549a90ba8155` |
| ratking.png | `eef3732472de30cd4ac3ff6fabe069f1534233f6691622ed3d45f74bf898a072` |
| rogue.png | `afd93da6294b96c9cac3d6d739ab4202006eb37a2d3b4b7eef6b395a8dddd88a` |
| rotting_fist.png | `bf1cb5bade0a1a7919dc228b431a43baa7c0f88adc16f1633af3ac0b2a1afa92` |
| scorpio.png | `1b2666797c06687719f2ee27ddfb4f119b3b76bad0fa3ad2d84297bab956e169` |
| shadow.png | `412113dbf479b39d17bf5d7bbc8960ccbc8538dd3328742a101629cfad5e8297` |
| shaman.png | `2e2f2b8a9fdefdf7b7841ffb607dbc3bb0267a6b98bc8bb71b3c23ebbe78da5f` |
| sheep.png | `e057f196ac57331e176c6359582d308a3f100a36e0ce8f6b9e03785b0b208d5c` |
| shopkeeper.png | `ee5fe4ae1cebc52c60dd547f9621cfa156e6a651fcf6853d4c0fbac341461183` |
| skeleton.png | `aa2cdc2a5d79ef2a40847d5c716716aa25130bd0ec6d0c9835709b66401100da` |
| specks.png | `cc9deeea761d59cbe9616a1b7061a2017eb19b22dc9f0dcf175206e9b05f7c50` |
| spell_icons.png | `6b6c49c963c019144be2434d86f18f033d2bf0a303f167ac211a092d138073c5` |
| spinner.png | `91a46987dcdbcd943a76ab0f9c077e4880cbd4150a829c819ba7350e20798a46` |
| statue.png | `51ff185b29ed5dfcb3bb38a4067a6e66c902b9a71b5b31a5ecbd33ef67ed6d43` |
| status_pane.png | `ebdbccbc8bc5895bdbd25c8effdaa551f04198b5f62a9bf0112627c1515a34d3` |
| succubus.png | `4515864a387125d511a13479a1609c61b5e9b0a7d2f4a17244078f2ce54a1a5a` |
| surface.png | `7fd0cff176e719f2b5af3a081c2c5394c73bf18c2d1f0ed9c6bdcf93bf5033c8` |
| swarm.png | `2045e865f82c6ac053d6e6b162f8832a12cc2b6c0bcde18522d4a2ffbba17d1c` |
| tengu.png | `3fcceec95b1cbc5f0296e059ed932f89e0b719111da7ec41390f0a5c323224f3` |
| thief.png | `bbd6fea257207752fcc1d33fc5d4ece87e9245a43713a8c906f628fd520e0479` |
| tiles0.png | `04b9b62dfc32592e612fd6913953fb0a89bb9424901dc076fd8c5bfb6e3f4207` |
| tiles1.png | `55227ec25d85f8b7822681463bbf404222b4de75be29ab203a7a139d66b0d039` |
| tiles2.png | `f8c4b56a7e9a8c7bb7e8cca472870b262f0163e709b39bc627009b9b4b9531b6` |
| tiles3.png | `cfeb9a6fab2fd52fd41c301e064a99a1ec6746025c0a9a7ad65f09247972acf6` |
| tiles4.png | `54e584ebd9f1904597619a0e8cd04cb2ee42959348c77ee167b23137322b4660` |
| toolbar.png | `9ea51135fab6e09db7a2323485f4c1d480742759f6d7dccd04625e9ec2016e88` |
| undead.png | `59dc30503de6f16d40215504e5ff51a3bf6bcd214334e16f5fa8e4c52f73838d` |
| wandmaker.png | `749418fd2a0c9aa2c287531512d4ee352b9975b89172099e45c4ac95b91271e4` |
| warlock.png | `cfd00dd0d5ca43d58aa943fd8123c4606cf1d1a340fcd7f0a939abc16ae2d28a` |
| warrior.png | `857b236d6a0a7451525d1a7cb081449593c2a9cb8b81be0cb75465c7588d6812` |
| water0.png | `b6db4a9473acb9354491afe9e9024d452e603c530863b4c15a5553dfa4839f06` |
| water1.png | `ad27c3ff33432fa5e35402e70df7b11ebc44799c282012b21c3df4bd43edf6f6` |
| water2.png | `f0380abce5c55ccb386d03d36e63f4a44bf99546295234a819248349f8a9c5aa` |
| water3.png | `6ccdf4707dbdb60c8b4d766780d2fb89d4c3ec9fcbc036891e66173ab550845b` |
| water4.png | `2899d381e4bb7c8fcf6bf9b0e65055f9d2647f71df45e15f6de9222647fc9e01` |
| wraith.png | `5a0304e79b777dc8096c2a763b0ee53bac0b5a3305c1e1bc9339fb74ef987062` |
| yog.png | `1693097a3dd532909c0aa1e8cda604f215f87cb37fc3ee0916ef11e3091f5f3b` |
| game.mp3 | `ee2ccda8bbecf3d5b29d944564f5c74c2f134ffb31b68f4b80e58e681a10910f` |
| snd_alert.mp3 | `b616089a567cc36ccdab1193155de1a7e465537902e46a266bd1103778114140` |
| snd_badge.mp3 | `cd55703fc4544ed55d6bfa6433015b432aac8cebee6f9ad7bd5a41098d4bc83a` |
| snd_beacon.mp3 | `597c44c116c75fdcb7a10ca3482d67e7c030f84d781651c1392c13d25659ed8a` |
| snd_bee.mp3 | `0ff5588b093f29bcd312e2f4e580ccfac83a321c926bb3b5e767428116b92b03` |
| snd_blast.mp3 | `b468515b20b0e499e89fb7027a69beb786e62eae47ffe79f94744dcf9861a510` |
| snd_bones.mp3 | `4cca7b2836f0dcf28660460fce0c23e34f61df8c86a32431d6d0b0e5e7140a44` |
| snd_boss.mp3 | `8c0cc668ef3705d4d3e1a7a7788141ed14ce964921f8779855d0fbad1c783d24` |
| snd_burning.mp3 | `e5a1e48932e50cc6576a4e44260142326500e588feb5bb7afdd33105699d1b0f` |
| snd_challenge.mp3 | `1feab2786e93c82dfdec1395c19ac68e245d858490176e78b27bc9be4453d98d` |
| snd_charms.mp3 | `3e0e74d6b610a5154aa5c0504aae8ed7962c99e04ef99807ea5d87c7c4ba0d25` |
| snd_click.mp3 | `3b2aa665efe4d4954f7fa8b85e17e60dfc7c25f790546aaf6e5e8e68fd957976` |
| snd_cursed.mp3 | `537de2454e4bb828e9b4043c4abd63167beacd24c8c7354d858b6eae019be9cd` |
| snd_death.mp3 | `dc0fa4f647045559f72346975543189567a09a540c733a31d965d8cb52252843` |
| snd_degrade.mp3 | `679c9def3cfaa5d291d9b97af6f43e54991765ac628f369b0e6641310ecccdf1` |
| snd_descend.mp3 | `b0e78916e91dd8a4b494283f018def5fc1769e701d66d8f19a188f5a120a698e` |
| snd_dewdrop.mp3 | `99829a946d04f767e7ed4b59e1c13204e6ff3dc77f0a90092e7175cc449bedf2` |
| snd_door_open.mp3 | `eebe18dd49c1c7c6ec207407f341eaf594ed33397cd3452f455c8478c8512d57` |
| snd_drink.mp3 | `549e349901c33bcb6b1ac230e4b30edcfd09d031eabf9deb265a4962caba167a` |
| snd_eat.mp3 | `90741f6be028602afe27373482a05853db28b1197dec34176dee75b657102536` |
| snd_evoke.mp3 | `b942d1635c22d0cd069b71744bd09b91a456c6371b5df0527c983da06a382641` |
| snd_falling.mp3 | `52ee821cfd52ebf6fcc404b1769f937839c77d1e70143747a3c521845bb46c57` |
| snd_ghost.mp3 | `43b4d71b72c7363ce18ca2007f0b7f73124ab473e67ed33dc6c92f63dd8b2294` |
| snd_gold.mp3 | `81b1c39e1932a00d2fdb09a14661f1c1996d42ab078882c7a48f5cd626ef8203` |
| snd_hit.mp3 | `5fcea28cc160921eeb39383c2e08fe40966e3be3d9ced1ccd87e2fd9b7f8fb7c` |
| snd_item.mp3 | `7b9ae5d12db55e62c3822dd47e2dda4513635b2c970b9c73d0d17e8134748915` |
| snd_levelup.mp3 | `f6f2100db8350812b44a6d1339811e7d66ca8fbdad5298e29b671cc5ddd3f3f4` |
| snd_lightning.mp3 | `bcc2dfe6a6bae346fc7cb887138bf6c4a36458307b300cc19c3538cdebb0cb81` |
| snd_lullaby.mp3 | `61f878a4df64a61ec34660052455b196d43a5a9c196c7f78bb5f4a3727f47d56` |
| snd_mastery.mp3 | `fc702717305ee054c40af7db142b1927e391fd43bf6e2c9dcb55b5f6da154409` |
| snd_meld.mp3 | `fe0b67fac963fc68d82c3d3d1133c1be1f006c783cfb5360803faad1ac8b7a32` |
| snd_mimic.mp3 | `1ed829fed1d1106b6177ec85a06eaa73515ab0277db6572df2fcce64be8840d1` |
| snd_miss.mp3 | `1214eb78900fc5246429a137add7e489bc673363d4f3f77685ae3221ed25855b` |
| snd_plant.mp3 | `66da1050fd6ad83e280abf7b9d04aa2c58b89a9912e29dfdfc9706531bf9dc29` |
| snd_puff.mp3 | `2905535d892d1e7c8d89701ea77f78e2eb3144e869c9ab5fe48f82f8cac82e40` |
| snd_ray.mp3 | `d9f0c281a69f0e0330022c347003bbd6de9bab246b74b2d0ea29090b81789b43` |
| snd_read.mp3 | `eb328cf478dedfbf78e1a1081a3512228a3eaadfee683dd36b239d82b9c4dbf1` |
| snd_rocks.mp3 | `f0e2fa9b3e45222def75e7d0a6538177a8e85cfe364ab4900bba82145f816165` |
| snd_secret.mp3 | `2702ea66a923dde01c5c7e46897d052bc5afb29632dc9c15fb923020b2cbf57a` |
| snd_shatter.mp3 | `5f31c3cce5594224e32ab4e1ac295c3b4001e9f19d245efb501626d52cef0174` |
| snd_step.mp3 | `3e210c98054ea87d04eddc6fc04634471297f16c3a2b6bf3b186e939fbe89a2e` |
| snd_teleport.mp3 | `7e84366c820d4492c425b04583edcdbd91505a3147cb9a69efe381aad2971ee9` |
| snd_tomb.mp3 | `f7b33d29a1eed26f7c7a7ea5ed880f6a19c87d19a207b2d53cf8bebf65dea87d` |
| snd_trap.mp3 | `6cdd4b72cc433a54ca1752f8117be2ae03cdf8a864d444baa7af7e282e9ddec1` |
| snd_unlock.mp3 | `5dd8565b06445c5b945cdfc9fb6efa8c173504ac75b958aaaf1a88db28876e97` |
| snd_water.mp3 | `b6d321f079c99ac01c383ffbf19ad9faf7e1f113a0082307bd2bc7f1a739b3cf` |
| snd_zap.mp3 | `47572211930c3aad6f4c8e7cb563f8a579a66e638e031b79620f16983c7a4158` |
| surface.mp3 | `1691e1f41175e09b4028aa7e89f5f6efca7e08d0f1fd427cb3dec3f591ef0d68` |
| theme.mp3 | `70085bdc937d6f916a9be4cecb98d287bf58d0ad5268a914749720649cf9ce20` |

## Arabixel Adventure

阿拉伯语的界面和画布、语言列表里阿拉伯语名字 العربية 用的像素字体。

- 来源：<https://arabiandev.itch.io/arabixel-adventure-font>，2026-12-24 下载。换版本时这里的校验值一起改。
- 作者：ArabianDev。
- 许可：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。要署名、给出许可链接、说明做过改动，这三样写在 [public/licenses/arabixel/LICENSE.txt](../public/licenses/arabixel/LICENSE.txt)，游戏的「开源许可」窗口里能打开。
- 改动：只取了阿拉伯文的字形，转成 WOFF2，给字形加了黑描边；另外写了连写规则和变音符号的位置，挪低了变音符号，给词尾的 seen、sheen、sad、dad 各补了一个像素。版本库里的文件没有改动。

| 文件 | sha256 |
|---|---|
| `Arabixel Adventure.zip`（下载的包，不进版本库） | `852d22dbbc88f3f919f7b74750cd91c5e21a17597426e4a5aeb7dcd3f61cc529` |
| [Arabixel Adventure.ttf](../assets/arabixel/Arabixel%20Adventure.ttf) | `60a0293bdcee7f6deb1f1e5e1eea9f1763c034d23fc5c98b94a25c2048fd1d99` |
| [LICENSE.txt](../assets/arabixel/LICENSE.txt) | `16a1f3578ac2099b33fdfc24b07e9fcb76d33efd8eb267a77d8baf37fe42d805` |
