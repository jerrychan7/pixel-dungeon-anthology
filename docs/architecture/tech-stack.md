# 技术选型

- 全部用 TypeScript 重写，不沿用 Java 代码。不把 Java 程序转换成别的语言，也不给原版引擎写网页兼容层；原版源码只用来当参考。
- 地牢画面画在画布上：地砖、迷雾、角色和物品的图、动画、粒子、角色头顶的伤害数字和血条。画布用 WebGL2 画，画图的实现是独立的模块，以后能换，见[画图接口和它的实现](renderer.md)。
- 界面用原生 HTML 和 CSS，不画在画布里：标题页、开新游戏、排行榜、徽章、游戏进行中的工具栏、快捷栏、物品格、日志、状态栏（里面有英雄自己的血条）、各种指示器，以及全部弹窗。
- 游戏界面和内置 wiki 都用 SolidJS 2 的组件写。游戏界面在浏览器里运行；wiki 在打包时变成静态的 HTML，读者的浏览器不下载 Solid，见[用组件写页面](wiki.md#用组件写页面)。
- Java 的 `float` 和 `int` 在 TypeScript 里都用 `number`（双精度）表示，不模拟单精度舍入，也不模拟 32 位整数回绕和浮点转整数的窄化规则。移植过来的浮点计算和原版会有末位差异，数字转成的字符串格式也不同，这些差异接受。
- 原版在运行时会报错的地方，移植后也要抛错，不让程序带着错误的数据继续算。抛什么异常、消息怎么写按 TypeScript 的习惯定，不照搬 Java 的异常类型。

原因：网页上跑，不需要先把 Java 编译成别的语言，也不需要给原版引擎写兼容层；游戏逻辑要能跑多个变体，长远还要插件和内置 wiki；界面用原生 HTML 和 CSS 写，排版、文字换行、点击判定、滚动、无障碍和键盘焦点都由浏览器直接提供。数值不模拟单精度和整数回绕，是因为游戏逻辑以整数坐标为主，浮点主要用在动画和镜头上，末位差异不影响玩法，而每处运算都包一层转换会让代码难读；真遇到要和原版逐位一致的行为，再单独处理。原版会报错的地方也抛错，是因为 Java 靠数组越界检查和类型强转在运行时报错，JavaScript 在同样的地方却会静默算出错误的结果，例如读到 `undefined`、数组被自动加长；不抛，问题要隔很远才暴露。

## 页面和部署根

网站打包成一份产物。每个网址是一个真实目录，里面有 `index.html`，源文件放在和网址一样的位置。手写的页面列在 [pages.plugin.ts](/scripts/pages.plugin.ts) 里；`wiki/` 下的页面是打包时生成的。

| 网址（从部署根起） | 源文件 | 内容 |
|---|---|---|
| `./` | [index.html](/index.html) | 合集首页。打开它不下载游戏 |
| `original/` | [original/index.html](/original/index.html) | 原版游戏 |
| `wiki/`、`wiki/original/` 下 | 没有手写的文件，由 [wiki.plugin.ts](/scripts/wiki.plugin.ts) 生成 | 内置 wiki，见[内置 wiki](wiki.md) |

首页或 wiki 的脚本直接或间接引入 `src/logic/`、`src/render/` 下的模块时打包失败。wiki 的脚本也不许带页面的组件和 `node_modules/` 里的包。哪个入口不许带哪些目录，写在 [pages.plugin.ts](/scripts/pages.plugin.ts) 的 `FORBIDDEN` 里。

部署根是放着 `sw.js`、manifest、`assets/`、生成的素材、各语言词条和许可文本的目录，这些只有一份。

- 页面脚本要按部署根取文件时用 [site-root.ts](/src/ui/site-root.ts) 的 `SITE_ROOT`。`import.meta.env.BASE_URL` 在打包产物里是字符串 `./`，按当前页面解析，在 `original/` 下会指错地方。
- HTML 里打包工具不改写的地址（图标）按页面深度写成相对地址。
- 开发服务器和预览服务器用 `appType: 'mpa'`，不存在的路径返回 404；`/original` 和 GitHub Pages 一样转到 `original/`。

## 原版的图片和声音从哪里来

源素材进版本库，产物不进：打包和开发服务器用到时由源素材生成。用户 2026-12-23 定的。

源素材在 `assets/original/pixel-dungeon/`，是原版仓库 `assets/` 下的 82 个 PNG 和 49 个 MP3，原样复制，出处和许可见 [assets/README.md](../../assets/README.md)。开发、测试、打包都从这里读，不需要 `pd.ignore/`。以后别的变体各放一个子目录。

页面按「部署的根路径 + `original-assets/` + 文件名」取产物。部署根怎样算见[页面和部署根](#页面和部署根)。

标题页和首页语言按钮的图标来自 Easier Sprouted PD，源文件是 `assets/espd/icons.png`，不进大图，也不走下面的生成器：[language-icon.plugin.ts](/scripts/language-icon.plugin.ts) 切出那一块 16×16，做成 `data:` 网址编进用到它的各个脚本（游戏和首页是两个入口，各有一份），页面从 `virtual:language-icon` 拿到。

### 生成和缓存

每一种产物由一个生成器给出，接口是 [AssetGenerator](/scripts/lib/generated-assets/cache.ts#AssetGenerator)：归它的部署路径、决定产物的全部文件、生成函数。[generated-assets.plugin.ts](/scripts/generated-assets.plugin.ts) 把生成器接到 vite 上：开发服务器第一次收到请求时生成，打包时写进 `dist/`。新增一种产物，写一个生成器，在 `vite.config.ts` 里登记。

生成结果记在 `node_modules/.cache/generated-assets/<名字>/`，键是生成器的 `salt`、生成代码和 `inputs` 里每个源文件内容的 sha256。源素材和生成代码都没变时直接读缓存；缓存里每个文件的长度和 sha256 记在索引里，对不上就重新生成。代码的哈希在模块载入时用 [snapshotCode](/scripts/lib/generated-assets/code-files.ts#snapshotCode) 算一次，清单不手写，沿 import 找；不经 import 引用的文件（例如工作线程的入口）要单独写上。生成途中源文件又改了，结果不记；缓存目录写不进时警告后照常继续。

### 网址里的内容哈希

重新部署以后浏览器不能拿旧缓存来用，所以生成器在 `hashed` 里列出的产物，网址带内容哈希，例如 `fonts/ja-10.d0d8b332cb.woff2`、`original-assets/atlas.f4d7d756b6.json`。大图的文件名由它自己带哈希。页面用 [deployUrl](/src/ui/deploy-url.ts#deployUrl) 把部署路径换成网址，清单是插件给的 `virtual:asset-urls`。哈希由生成器的输入算出，不用先生成；开发服务器忽略请求里的哈希，总是给现在的内容。声音包和三首曲子的网址同样带哈希；编进主程序的点击声没有单独的网址。

部署新版本时，旧版本带哈希的文件保留一段时间，不要马上删掉。页面不支持离线，开着旧页面的玩家仍然按旧网址请求图片、声音和语言文件；旧文件删了，图片失败页点重试一直失败（页面上写着请刷新页面），之后才下载的曲子没有声音。页面的 HTML 和 `languages.json` 不要长期缓存，刷新页面才能拿到新网址。

### 网站图标

[icons.ts](/scripts/lib/generated-assets/icons.ts) 从原版的 `dashboard.png` 切出宝箱，按整数倍放大成 `icons/` 下的几张 PNG。两个页面和 [manifest](/public/manifest.webmanifest) 按固定的文件名引用，网址不带内容哈希。已经安装的网页应用不一定会重新取同名的图标，以后改图案时要换文件名。

### 图片拼成的大图

[atlas.ts](/scripts/lib/generated-assets/atlas.ts) 把 82 张 PNG 拼成一张无损 WebP（`atlas-<内容哈希>.webp`，2560×928，160250 字节），另出一份坐标表 `atlas.json`，游戏页面只下载这两个。wiki 页面用 CSS 背景定位直接显示这张大图的一部分，坐标在打包时写进页面，不下载坐标表，见[页面里的图](wiki.md#页面里的图)。

编码在 [encoder.ts](/scripts/lib/generated-assets/encoder.ts)，两条路：

- `sharp`（在 `optionalDependencies` 里）：带预编译的 libvips 和 libwebp。参数 `lossless`、`exact`、`effort: 6`、`quality: 100`。
- 系统装的 `cwebp`：只在 `sharp` 载入不了时用，例如 Termux（`sharp` 没有安卓的预编译包，安装不会因此失败）。参数 `-lossless -exact -m 6 -q 100`。

两条路参数相同，同一版 libwebp（1.6.0 上核对过）编出的字节相同。两样都没有时打包失败、开发服务器请求大图时返回错误，两处都写各系统装 `cwebp` 的命令。编完用页面的解码器解回来逐字节核对，不需要 `dwebp`。

`exact` 保留透明像素下的颜色，不能去掉：标题页的火把用线性插值取色，透明像素的颜色改了，画面就变。大图的排法和宽度取试过里文件最小的：图按面积从大到小排，宽 2560。2026-12-24 带 `exact` 量的字节数（量的时候五张地砖图还是 1.9.1 的 256×64；换成 1.9.2a 的 256×128 以后没有重新比较各种排法）：

| 排法（宽 2048） | 字节 | 排法（宽 2560） | 字节 |
| --- | --- | --- | --- |
| 高、宽、名字 | 133390 | 高、宽、名字 | 134282 |
| 名字 | 134268 | 名字 | 134462 |
| 高、名字 | 134152 | 高、名字 | 134496 |
| 宽、高、名字 | 133564 | 宽、高、名字 | 134912 |
| 面积、名字 | 133144 | 面积、名字（现在的做法） | 132240 |
| 高从小到大 | 133660 | 高从小到大 | 134122 |
| 面积、高、名字 | 132638 | 面积、高、名字 | 134454 |
| 面积、宽、名字 | 132576 | 面积、宽、名字 | 133118 |

现在的大图比宽 2048、按高排的大（2560×832 对 2048×512），页面解码多花约 17 毫秒（Node 里量的中位数，32 对 48）。

打包时间（Apple M2，2026-12-24）：没有缓存时约 8 秒（原来约 1.4 秒），缓存还在时约 1.8 秒。多数时间花在像素字体上，各个字体在工作线程里同时切。

### 页面怎样从大图切图

[atlas-images.ts](/src/platform/atlas-images.ts)：取坐标表和大图，大图用脚本解码器 [webp.ts](/src/shared/webp.ts) 解出全部原值，按坐标表切出每张小图，写成 PNG（[encode-png.ts](/src/shared/encode-png.ts)），再像单独的图片文件一样用 `createImageBitmap` 解码（带 `premultiplyAlpha: 'none'` 和 `colorSpaceConversion: 'none'`），CSS 用同一个 PNG 的内存地址。整张大图的像素在图片都载入后丢掉；切出的小图一直留着，显卡上下文丢失后重新上传用的是它们。下载这两个文件时 10 秒没有新数据就中止，失败后隔 2 秒再试一次，声音包也照这样做（[download.ts](/src/platform/download.ts)）；还是取不到时，失败页写网址和原因。

大图不交给浏览器解码：要读回像素就得经过画布，实测 Firefox 159 用 `createImageBitmap(大图, x, y, 宽, 高)` 裁出来的像素是错的，WebKit 27.2 从画布导出的半透明像素和原来的不一样，防指纹的浏览器设置还会改读回的值。

脚本解码的耗时（2026-12-24，Apple M2 上的 Chrome 159 用开发者协议把 CPU 降速）：不降速 40 毫秒，降速 4 倍 163 毫秒，降速 6 倍 239 毫秒；原来用 WebGL2 读回原值分别是 24、58、100 毫秒。差距在载入画面里感觉不到，所以只留解码器一条路。没有放到工作线程里解：解的时候页面停在载入画面，没有要响应的操作。手机真机上没有量过。

改了切图的代码要跑核对页：`pnpm run dev`，浏览器打开开发服务器地址下的 `/scripts/atlas-check/index.html`，最后一行是「失败 0 项」才算通过。

### 声音

46 个短声音的 MP3 原始字节首尾相接成 `original-assets/sounds.pack`（329246 字节，其中声音 328158 字节，其余是开头的位置表），页面下载这一个文件，边下边切，一段到齐就解码，不等整包。三首曲子原样复制，用到哪首下哪首；开着音效时，曲子等声音包下完或失败再下，最多等 8 秒，正在放的不受影响。声音包下载中 10 秒没有新数据就中止重试。不转码：码率不变时重新编码只损失音质，体积不变。

- 格式、哪些文件进包（`isPacked`）和包里的次序（`PACK_ORDER`，刚进游戏先用到的排前面）在 [sound-pack.ts](/src/shared/sound-pack.ts)，打包和页面用同一份。生成器在 [audio.ts](/scripts/lib/generated-assets/audio.ts)。
- 位置表放在包的开头，所以只要一个请求，表和内容也不会对不上。包的网址带内容哈希，见上面[网址里的内容哈希](#网址里的内容哈希)；三首曲子算一个哈希，换了其中一首，三首的网址都变。
- 点击声另外用 `?inline` 编进主程序（418 字节），页面脚本跑起来就能解码。
- 页面这一侧在 [sound-fetcher.ts](/src/platform/sound-fetcher.ts)。改了格式或切分要跑核对页：`pnpm run dev`，浏览器打开开发服务器地址下的 `/scripts/audio-check/index.html`，最后一行是「失败 0 项」才算通过。2026-12-24 在内置浏览器（Chromium）和 macOS 的 WKWebView（Safari 内核）上 46 个声音解码出的采样和源文件逐个相同。核对页还量一次全部解码时主线程最长停顿多久：WKWebView 上三次是 1 到 5 毫秒（解码本身 0.15 到 0.2 秒），不用分批。

#### 量到的时间

2026-12-24 用打包产物量的，拼包前是同一个基线上每个声音单独下载的产物。链路用本机代理模拟：所有连接共用一条限速的下行，往返延迟加在代理里，没有丢包和 TCP 慢启动；脚本、样式和 JSON 用 gzip。拼包前后交替跑，各 5 次取中位数。单位秒，从打开页面算起，写作「拼包前 → 拼包后」。

| 网络 | 协议 | 标题音乐 | 走路声能放 | 攻击声能放 | 46 个全部能放 | 主题曲能放 |
|---|---|---|---|---|---|---|
| 20 Mbps、40 ms | HTTP/1.1 | 开 | 0.43 → 0.29 | 0.43 → 0.29 | 0.79 → 0.50 | 0.81 → 0.98 |
| 20 Mbps、40 ms | HTTP/1.1 | 关 | 0.38 → 0.29 | 0.34 → 0.29 | 0.65 → 0.50 | |
| 20 Mbps、40 ms | HTTP/2 | 开 | 0.75 → 0.43 | 0.75 → 0.43 | 0.84 → 0.54 | 0.83 → 1.02 |
| 20 Mbps、40 ms | HTTP/2 | 关 | 0.45 → 0.43 | 0.44 → 0.43 | 0.54 → 0.54 | |
| 1 Mbps、300 ms | HTTP/1.1 | 开 | 4.60 → 3.43 | 4.61 → 3.57 | 8.26 → 7.27 | 13.19 → 13.45 |
| 1 Mbps、300 ms | HTTP/1.1 | 关 | 4.37 → 3.43 | 4.03 → 3.57 | 6.76 → 7.27 | |
| 1 Mbps、300 ms | HTTP/2 | 开 | 11.58 → 4.41 | 11.42 → 4.54 | 12.70 → 6.91 | 10.16 → 13.21 |
| 1 Mbps、300 ms | HTTP/2 | 关 | 5.47 → 4.42 | 5.47 → 4.55 | 6.91 → 6.92 | |

只有「1 Mbps、HTTP/1.1、关音乐」的全部能放晚了 0.5 秒。原因：拼包前 46 个请求占满 HTTP/1.1 的 6 条连接，标题页的坐标表和大图（133 KB）排在它们后面；拼成一个请求以后，大图和声音包同时下，分走了带宽。同一次测量里大图拼包前在约 10.6 秒（开音乐时）才到，拼包后约 5.8 秒。用 Chromium 自带的限速、不压缩再量，拼包前 11.76 秒、拼包后 11.70 秒，拼包前到声音下完时大图还没下完。

### 整页和改动前的对比

2026-12-24，同一台机器、同一套模拟链路（见上一节），`main`（c1567e9，图片和声音逐个文件下载，由部署的人放进产物）对比本节描述的产物，从打开页面起，各 5 次取中位数。单位秒，写作「`main` → 现在」。请求数：英文 137 → 12，简体中文 141 → 16；传输量（脚本、样式、JSON 用 gzip）：英文 1768 → 1441 KB，简体中文 2026 → 1699 KB。

| 网络 | 协议 | 语言 | 标题页出现 | 46 个声音能放 | 主题曲能放 |
|---|---|---|---|---|---|
| 20 Mbps、40 ms | HTTP/1.1 | 英文 | 1.44 → 0.66 | 0.77 → 0.53 | 0.81 → 0.96 |
| 20 Mbps、40 ms | HTTP/1.1 | 简中 | 1.52 → 0.84 | 0.77 → 0.47 | 0.82 → 1.03 |
| 20 Mbps、40 ms | HTTP/2 | 英文 | 1.10 → 1.07 | 0.85 → 0.55 | 0.87 → 1.06 |
| 20 Mbps、40 ms | HTTP/2 | 简中 | 1.19 → 1.19 | 0.86 → 0.58 | 0.87 → 1.08 |
| 1 Mbps、300 ms | HTTP/1.1 | 英文 | 16.30 → 6.80 | 8.25 → 7.31 | 15.36 → 13.55 |
| 1 Mbps、300 ms | HTTP/1.1 | 简中 | 18.39 → 9.54 | 8.34 → 9.00 | 15.96 → 15.30 |
| 1 Mbps、300 ms | HTTP/2 | 英文 | 16.99 → 14.64 | 12.85 → 6.94 | 10.16 → 13.13 |
| 1 Mbps、300 ms | HTTP/2 | 简中 | 19.09 → 16.73 | 13.04 → 7.18 | 10.12 → 13.36 |

比 `main` 晚的有两处：主题曲要等声音包（见上）；慢网、HTTP/1.1、简中时声音晚 0.66 秒，因为大图不再排在几十个声音请求后面。

## 界面文字用的字体

界面文字用由原版位图字体图生成的网页字体。

- 五张图 `font1x`、`font15x`、`font2x`、`font25x`、`font3x` 各生成一个 woff2，彩色字形用 COLRv0：白色和灰色部分跟着 CSS 的 `color`，黑描边固定是黑色。生成的代码在 `scripts/lib/bitmap-font/`，只用 Node 自带的模块。
- 字符表、切字的方法、每张图的字高、基线、字距和按字号选图的判断都在 `src/shared/bitmap-font.ts`，画布、界面和生成字体的脚本共用。
- 开发服务器收到 `original-assets/font1x.woff2` 这样的请求时，由版本库里同名的字体图生成；图的内容变了会重新生成。字体的响应头是 `no-cache`，改了生成代码或字体图以后刷新页面就能看到。打包时生成五个写进产物。
- 语言定下来就开始载五个字体、当前语言的像素字体和两个语言名字用的小字体（`fonts/names-10.woff2`、`fonts/names-12.woff2`），和图片同时下载，整个页面只下一次，载好才进标题页：[load-fonts.ts](/src/ui/load-fonts.ts)。某一个载入失败时在控制台报告，用到它的字号退回系统字体；图片载完以后请求还不返回时，再等 8 秒也先进页面，晚到了再换上。
- 钥匙符号是 `\u007F`。WebKit 把它画成空白，所以字体在 `\uE000` 放了同一个字形，界面显示前要把 `\u007F` 换成 `\uE000`。
- `src/ui/bitmap-font-css.ts` 的 `applyUiFonts` 把原版字号 6 到 9 写成 CSS 变量 `--font-6` 到 `--font-9`，另写一个 `--font-1x`，值都是 `font` 简写（字号、行高、字体名）。凡是调用 `applyUiScale` 的地方，紧接着用同样的参数调用它。窗口拖到密度不同的屏幕上时大小可能不变，[watch-density.ts](/src/ui/watch-density.ts) 监听到以后按窗口大小变了处理。

### 改字体、改某类文字的字号

字体和常用的文字颜色都在 [text.css](/src/ui/text.css) 里定，别的样式只写 `font: var(--text-…)` 或 `font: inherit`，不写 `font-family`、`font-size`，也不直接用 `--font-…`。[text-style.test.ts](/src/ui/text-style.test.ts) 检查这一条。

- 改某一类文字的字号（例如所有按钮）：改 `text.css` 里那个 `--text-…` 引用的 `--font-…`。
- 改一类文字的颜色：改 `text.css` 里的 `--color-…`。
- 换字体：名字和五张图的尺寸在 [bitmap-font.ts](/src/shared/bitmap-font.ts)，写进 CSS 变量的值在 [bitmap-font-css.ts](/src/ui/bitmap-font-css.ts) 的 `shorthand`；`text.css` 里另有启动页用的系统字体，和故事窗口换描边颜色用的字体名。
- 某一处要换成另一类文字：改那一处样式引用的变量。

原版 `createText`、`createMultiline` 用到的字号只有 6 到 9，按字号和界面倍数选图。下面这些地方不经过 `chooseFont`，直接用 `font1x`，图上一个像素放大界面倍数个屏幕像素，样式里用 `--text-number`：

- 物品格的左上角、右上角、右下角：[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#topLeft,topRight,bottomRight)
- 金币数：[GoldIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GoldIndicator.java#tf)
- 危险指示器的敌人数：[DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#number)
- 状态栏的等级、层数、钥匙数：[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#level,depth,keys)
- 日志窗口的层数：[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#depth)
- 标题页的版本号：[TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#create)
- 排行榜的名次：[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#position)

只有在字号等于「`base` × 整数倍 ÷ 屏幕密度」、并且文字起点落在整数个屏幕像素上时才锐利。`applyUiFonts` 给出的字号满足前一条。居中和百分比宽度会让起点落在半个像素上，WebKit 会发虚，CSS 又算不出「居中以后再取整」，所以 [snap-text.ts](/src/ui/snap-text.ts) 在页面内容、窗口大小或界面倍数变了以后量一遍，用 `transform` 把偏了的文字挪回整数个屏幕像素。居中的多行文字要逐行挪，这样的文字用 [Words.tsx](/src/ui/widgets/Words.tsx) 把每个词单独成一个元素。

字体里每个字的步进都含负的字距，一段文字最后那一个字因此伸出排版宽度之外 1 个图上像素（`font3x` 是 2 个）；原版量宽度时把它加回来：[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#measure)。`snap-text.ts` 按每个元素实际用的字体给它右边加上这么宽的内边距，靠右的文字才不超出边缘，居中的文字才不偏右。样式里不用管。

和原版排版不同的地方：

- 换行的文字每行第一个词之后的部分，比原版靠左一个字距（图上 1 像素，`font3x` 是 2 像素）。原版换行时只有每行第一个空格少算一次字距，从第二个空格起和字体一致，所以差距不随词数累加：[BitmapTextMultiline.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapTextMultiline.java#addSymbol,addSpace)。这个差距可以接受，不补；不要给所有空格加 `word-spacing`。
- 原版按基线在按钮里竖直居中，网页按整行的高度居中，文字高出原版一两个原版像素。

颜色和字形：

- 原版用 `hardlight` 把白色字形染色、黑描边不变，对应 CSS 的 `color`。原版用透明度让字变淡的地方（不能点的按钮、没选中的标签）用 `opacity`，描边跟着变淡。
- 故事窗口的字是黑色、描边是羊皮纸的颜色：`text.css` 里用 `@font-palette-values` 换掉调色板第 0 个颜色。
- 字形自带描边，样式里不加 `text-shadow`；`html` 上写了 `font-synthesis: none`，浏览器不给标题人工加粗、给强调文字人工变斜。强调文字只换颜色。

限制：

- 图里只有 96 个 ASCII 字符（空格到 `~`，加 `\u007F`），没有中文。界面语言是英文时，载入提示和存档提示里的中文与 `…` 图里没有，会退回系统字体。别的文字见[原版字体里没有的文字](#原版字体里没有的文字)。
- 字体载入失败时，`\uE000` 在系统字体里没有，钥匙和职业特点前面的记号画不出来。
- 在 macOS 的 Chrome（屏幕密度 1）上逐页逐窗口看过；Firefox、Windows、手机和其他屏幕密度没有在本项目的这套代码上试过。

许可：字形出自原版的图，生成的字体按原版素材对待，适用原版的 GPLv3，生成的字体文件不进版本库。生成字体的代码是本项目自己写的。

## 原版字体里没有的文字

中文、日文、韩文、带声调的字母、西里尔和希腊字母用[缝合像素字体](https://github.com/TakWolf/fusion-pixel-font)，许可见[许可记录](../licenses.md#缝合像素字体)。希伯来语的希伯来字母用 [Pixelated Elegance](https://ggbot.itch.io/pixelated-elegance-font)（9 像素一种字号），许可见[许可记录](../licenses.md#pixelated-elegance)；它的数字、符号和拉丁字母也用缝合像素字体 10 像素的，和希伯来字母放在同一个字体文件里，基线对齐。阿拉伯语的阿拉伯字母、变音符号和阿拉伯标点用 [Arabixel Adventure](../licenses.md#arabixel-adventure)，数字、其他符号和拉丁字母同样取缝合像素字体 10 像素的，做法见[阿拉伯语的字体](#阿拉伯语的字体)。语言列表里各语言的名字另用一个只含名字用字的小字体，哪种界面语言下都一样（设置里的语言按钮只写界面现在这种语言的名字，用按钮自己的字体），其中阿拉伯语的名字取自 Arabixel Adventure，做法见 [names.ts](/scripts/lib/pixel-font/names.ts)。

- 哪种语言用哪一套字形、有哪几个像素字号、原版的每种字号换成什么，都在 [pixel-font.ts](/src/shared/pixel-font.ts)，界面、画布和生成脚本共用。
- 选字体、载字体的函数从参数接收语言代码，不读全局语言。进页面以前等语言定下来，记到 [font-language.ts](/src/ui/font-language.ts)，再下载字体，次序在 [load-interface-fonts.ts](/src/ui/load-interface-fonts.ts)。
- 界面语言不是英文时，原版字号 6 到 9 整个换成像素字体，连同其中的英文和数字，一段文字只有一种基线和笔画。角上的数字（`--text-number`）所有语言都用原版字体。
- 选字号的办法：原版按 `chooseFont` 选出一张图和放大倍数，一行字在屏幕上高「图的字高 × 倍数」个像素；像素字体取「像素字号 × 整数倍」不超过它的组合。10 像素以上放得下时不用 8 像素，8 像素的汉字放大了也难认。CSS 字号写成这个数除以屏幕密度，字体的一个像素正好是整数个屏幕像素。
- 希伯来语只有 9 像素一种字号，放不超过原版一行高的整数倍，只有最矮的一档（一行 8 个屏幕像素）例外，仍放一倍、行高加到 10。原版五张图放大一倍时一行高 8、12、14、17、22 个屏幕像素，依次放 1、1、1、1、2 倍；放大两倍时高 16、24、28、34、44，依次放 1、2、3、3、4 倍。希伯来字母高 6 个字体像素（ל、数字和大写字母 7 个，词尾形的下伸部分再加 1 个），在一行高 14、16、17 这几档明显比原版小。
- 行高：和原版同一档一样；放不下时按 [pixel-font.ts](/src/shared/pixel-font.ts) 的 `lineExtra` 加高。字母文字的行高贴着原版，带声调的大写字母正好在下伸字母下面时墨迹叠一个像素，不裁掉。
- 描边：字形四周一圈黑色（含斜角），宽一个字体像素，做法和原版字体图生成的字体一样（COLRv0）。原版大号字的笔画是两个像素、描边一个像素；像素字体放大两倍时描边也是两倍。
- 字距：步进照源字体，描边多出的一列和下一个字叠在一起，和原版一样。`snap-text.ts` 给最后一个字补一个像素。
- 换行：浏览器自己处理整段文字。[split-words.ts](/src/ui/widgets/split-words.ts) 给居中的多行文字切段，汉字和假名逐字切，行首行末不能放的标点跟着相邻的字。

### 阿拉伯语的字体

Arabixel Adventure 在展示形式区段里画好了每个字母各位置的字形，没有连写规则。切字体时按那个区段写出规则（[arabic.ts](/scripts/lib/pixel-font/arabic.ts)、[layout-tables.ts](/scripts/lib/bitmap-font/layout-tables.ts)），连写由浏览器按字体里的表排：

- GSUB：`init`、`medi`、`fina` 按位置换字形，`rlig` 把 lam 和后面的 alef 并成一个字形，中间隔着的变音符号跳过。
- GPOS：`mark` 把变音符号放到字母上下，`mkmk` 把第二个变音符号叠在 shadda 上。源字体把上面的变音符号画在固定的很高的位置，这里改成和字母的笔画空一行；放在正上方会超过基线上 14 行时挪到旁边笔画矮的地方。带 fathatan 的 lam、qaf、kaf 仍然会高出文字框 6 行以内。
- 词尾的 seen、sheen、sad、dad 在源字体里和前一个字母只在斜角上碰着，各补一个像素（[vendor.ts](/scripts/lib/pixel-font/vendor.ts)）。
- 描边：浏览器一个字形一个字形地画，后画的字形的描边会盖掉先画的字形。每个字形的描边让开两类像素（[arabic-shape.ts](/scripts/lib/pixel-font/arabic-shape.ts)）：连着相邻字母的那一边，紧挨步进范围外面的连笔两行；全部词条里实际挨着排的字形的笔画。让开以后描边有少量缺口，不到应涂黑边像素的千分之五。不在词条里的相邻组合，接笔处不会断，别处的笔画可能被描边盖掉一两个像素。
- 源字体里的数字画的是阿拉伯文的写法，不用它们；数字显示成 0–9。源字体没有 U+0640（拉长符），现在的词条没有用到，译文里出现时缺字检查会失败。
- 只有 10 像素一种字号（这里的字号指和它放在一起的缝合像素字体），按原版那张图一行的高度放整数倍。一行至少 16 个字体像素；字体声明基线以上 11 行、以下 5 行。

### 字体文件

版本库里放的是源文件的原样拷贝：缝合像素字体在 `assets/fusion-pixel/`，Pixelated Elegance 在 `assets/pixelated-elegance/`，Arabixel Adventure 在 `assets/arabixel/`，版本和校验值见[许可记录](../licenses.md)。页面取的 `fonts/语言-字号.woff2` 不进版本库，按现在的词条从源文件切出来，走和别的生成产物同一套接口和缓存：打包时写进产物，开发服务器收到请求时生成。每种语言的每个字号一个生成器（[generator.ts](/scripts/lib/pixel-font/generator.ts)），改了哪种语言的译文只重新生成哪种；一个字体要算一秒多，在工作线程里切，开发服务器这期间照常响应。启动时页面只取当前语言的那几个。

语言名字用的小字体 `fonts/names-10.woff2` 和 `fonts/names-12.woff2` 只含各语言名字里的字、百分比数字、括号和星号，和上面的字体走同一套接口和缓存，生成器在 [names.ts](/scripts/lib/pixel-font/names.ts)。阿拉伯语名字的字母是连着写的，这个字体里每个字母的描边让开相邻字母的笔画，接笔处才不会被描边盖断。

首页另有一份小字体 `fonts/hub-语言-字号.woff2`，只含首页词条用到的字，加上填进句子的游戏名和版本号、页面里写的星号（阿拉伯语另加各位置的字形）。每种用像素字体的语言只有一个字号：10 像素，希伯来语是 9 像素（[hub-font.ts](/src/shared/hub-font.ts)），生成器在 [hub.ts](/scripts/lib/pixel-font/hub.ts)。25 个合起来约 90 KB，装 service worker 时就存。

源文件只放 `zh_hans`、`zh_hant`、`ja`、`ko` 四种变体：字母文字用的 `latin` 变体只有几个标点和 `zh_hans` 不一样，[vendor.ts](/scripts/lib/pixel-font/vendor.ts) 读 `zh_hans` 再换掉它们。

放进字体的字：

- 词条里用到的字和它们的大写。词条是 `src/` 下各个 `i18n/语言代码.ts` 里的全部字符串，[单独打包的目录](i18n.md#打包和载入)除外。
- ASCII、常用标点、各种语言自己的名字。希伯来语的字体里只有希伯来文取自 Pixelated Elegance，阿拉伯语的字体里只有阿拉伯文取自 Arabixel Adventure，别的字都取缝合像素字体 10 像素的。
- 字母文字再加整段字母表；汉字和谚文只放用到的。

`pnpm run fonts` 只报告会生成哪些字体、多大、有没有缺字，打包前不用先跑它。

Pixelated Elegance 没有希伯来语的连接号 `־`、缩写号 `׳` 和 `״`。词条里用到了 `־`，[vendor.ts](/scripts/lib/pixel-font/vendor.ts) 补一个和字母上沿齐平的横线；`׳`、`״` 现在的词条没有用到，没有补，译文里出现时缺字检查会失败。缝合像素字体也没有这三个字。

缺字怎样发现：打包、开发服务器和测试都核对源字体装得下全部词条，缺了就失败。某个字号的源字体没有、大一号的有时，借大一号的。运行时仍然缺字（例如字体载入失败）就退回系统字体，没有黑描边。

### 画布上的字

画布上的字按界面语言只用一种字体（[fonts.ts](/src/render/scenes/fonts.ts)）：

| 界面语言 | 画布上的字体 |
|---|---|
| 英文、查漏用的 test | 原版位图字体 |
| 希伯来语、阿拉伯语 | 像素字体，一段文字整个画，连写、从右往左的次序和里面夹着的数字、英文由浏览器按字体和 Unicode 的规则排。阿拉伯语的字伸出步进和文字框多，四周多留几行几列 |
| 别的有像素字体的语言 | 像素字体，数字和英文也是 |

[GlyphFont.ts](/src/render/noosa/GlyphFont.ts) 在第一次用到某个字时，让浏览器按像素字号把它画到一块离屏画布上（[browser-glyphs.ts](/src/platform/browser-glyphs.ts)），颜色归到白、黑、透明三种以后放进一张贴图，之后直接用。每个字号一张 512×512 的贴图，快放满时换一张新的；界面字体晚到时全部丢掉重画。放大和原版位图字体一样由镜头完成，取最近的像素。画图接口没有改。

## 断网也能玩

打包产物里有一个自己写的 service worker（`sw.js`），不依赖 npm 包。打开过一次以后，断网也能进标题页、开新局、读档，用当前语言，听到取过的声音。只有游戏页面注册它，作用范围是整个部署根；只打开过首页的人什么也不多下载，断网时打不开首页，打开过游戏以后首页和游戏都能开。代码在 [service-worker.ts](/src/platform/service-worker.ts)，页面这一端在 [offline.ts](/src/platform/offline.ts)，打包插件 [offline.plugin.ts](/scripts/offline.plugin.ts) 在全部文件写完以后按 `dist/` 的内容生成 `sw.js`。

### 存哪些

| 什么时候存 | 文件 | 大小（未压缩） |
|---|---|---|
| 装 service worker 时 | 页面、脚本、样式、大图和坐标表、点阵字体、短声音包、语言名字的两个小字体、首页的小字体（文件名以 `hub-` 开头）、图标、manifest、语言清单、许可文本 | 约 1.5 MB，传输约 0.85 MB |
| 用到才存 | 25 种语言的译文 | 共约 2.4 MB，每种约 80–140 KB |
| 用到才存 | 各语言的像素字体 | 共约 1.5 MB，每种约 30–280 KB |
| 用到才存 | 三首曲子 | 共约 1.8 MB |

数字是 2026-12-24 打包产物量的。一个玩家只用一两种语言，全存要多下将近 4 MB；曲子没有也能玩。装 service worker 放在页面画出来以后，要存的文件多数页面刚取过，从浏览器缓存里读，首次打开不变慢。页面在 service worker 接管以前取过的文件（当前语言、标题曲），页面把网址报给它补存。

装新版本时，清单里「装 service worker 时」的文件缺一个就不用这一版。另外只带玩家现在用的那种语言的译文和字体、以前取过的曲子，这些取不到就跳过，用到时再取。别的取过的语言不带，不然每换一种语言就永远多存一份；换版本以后断网时换回它们会失败。页面启动和换语言时把语言代码告诉 service worker，记在一个单独的缓存里。

没取过的曲子断网时不响。没取过的语言断网时换不过去，走[换语言失败的弹窗](i18n.md#换语言时做什么)。

清单里每个文件带内容的 SHA-256，取到的内容对不上就不存，所以 404、下载到一半、登录页这类应答进不了缓存。缓存空间不够时存不进去，页面照常从网络取。

文件名或目录名是 `wiki` 开头的不进清单：`wiki/` 目录，`assets/`、`fonts/` 下以 `wiki-` 开头的文件。

以 `/` 结尾的网址按它下面的 `index.html` 处理。不带结尾斜杠的网址断网时打不开。

### 缓存和版本

一个版本一个缓存，缓存名是 `pixel-dungeon-anthology|<部署目录>|<版本>`，版本由全部文件的内容算出。github.io 上别的项目和这里同一个域名，只读写、删除名字以本项目和本目录开头的缓存。存档在 IndexedDB 里，service worker 不碰。

- `assets/`、`fonts/`、`original-assets/` 下的文件名带内容哈希。在本项目任何一个版本的缓存里找到就给，没有再取网络。旧版本的页面因此还拿得到旧文件。
- 读缓存出错（缓存坏了、浏览器不让读）当作没找到，照常取网络。
- 页面的 HTML、manifest、图标、语言清单、许可文本的网址不随内容变：有网时向服务器核对（`cache: 'no-cache'`），取不到或服务器返回 5xx 时用当前版本缓存里的。打开任何一个页面时服务器超过 4 秒没应答也用缓存。网络上取到的不写进缓存，缓存里的这几个文件总是和同一版的其他文件配套。

### 发布新版以后

1. 浏览器在打开页面时查 `sw.js` 有没有变；一直开着的页面切回前台时查，至少隔一小时。
2. 新版在后台装：没变的文件从旧缓存复制。一开始就存的文件任何一个取不到就整个不装，旧的照常用，下次再装；现在用的语言和听过的曲子取不到只是跳过。
3. 装好马上启用（`skipWaiting`）。开着的页面不刷新，已经载入的代码不会被换掉；它以后要旧文件时从旧缓存拿。
4. 游戏页面发现启用着的版本和服务器上自己的 `index.html` 都不再用自己的入口脚本时，在标题页底部提示，点了才刷新。地牢里不提示。
5. 不点的话，下次打开或刷新就是新版。
6. 旧版本的缓存在当前版本的页面启动或切回前台、并且这个目录下只开着这一个页面时删。
7. 页面切回前台时也补查一次更新提示，上一次取 `index.html` 失败的话这时能补上。

### 新版的脚本取不到时

有网时游戏页的 HTML 取的是服务器上的，它指的新脚本如果取不到（404 或者断线），缓存里完整的旧版本用不上。[original/index.html](../../original/index.html) 里的处理因此分三步：第一次自动重新载入；第二次让 service worker 在下一次打开时给缓存里的这个页面，再载入一次；还不行就显示提示和重试按钮。给缓存里的只管这一次打开，之后照常先取服务器上的，不会一直停在旧版。

同一个页面里的脚本和带哈希的文件来自同一版：网址就是内容。存档同时只让一个标签页用，发布后新开的第二个标签页停在「已经在另一个标签页里打开」，不影响正在玩的那个。

### 开发服务器和不支持的浏览器

开发服务器不生成 `sw.js`，页面也不注册，并注销同一目录下以前注册过的、删掉它的缓存。浏览器不支持、局域网里用 http 打开、或者注册失败（例如自签证书）时，游戏照常，只在控制台警告。

撤掉它的办法见[发布](../operations/releasing.md#撤掉-service-worker)。
