# 技术选型

- 全部用 TypeScript 重写，不沿用 Java 代码。不把 Java 程序转换成别的语言，也不给原版引擎写网页兼容层；原版源码只用来当参考。
- 地牢画面画在画布上：地砖、迷雾、角色和物品的图、动画、粒子、角色头顶的伤害数字和血条。画布用 WebGL2 画，画图的实现是独立的模块，以后能换，见[画图接口和它的实现](renderer.md)。
- 界面用原生 HTML 和 CSS，不画在画布里：标题页、开新游戏、排行榜、徽章、游戏进行中的工具栏、快捷栏、物品格、日志、状态栏（里面有英雄自己的血条）、各种指示器，以及全部弹窗。
- Java 的 `float` 和 `int` 在 TypeScript 里都用 `number`（双精度）表示，不模拟单精度舍入，也不模拟 32 位整数回绕和浮点转整数的窄化规则。移植过来的浮点计算和原版会有末位差异，数字转成的字符串格式也不同，这些差异接受。
- 原版在运行时会报错的地方，移植后也要抛错，不让程序带着错误的数据继续算。抛什么异常、消息怎么写按 TypeScript 的习惯定，不照搬 Java 的异常类型。

原因：网页上跑，不需要先把 Java 编译成别的语言，也不需要给原版引擎写兼容层；游戏逻辑要能跑多个变体，长远还要插件和内置 wiki；界面用原生 HTML 和 CSS 写，排版、文字换行、点击判定、滚动、无障碍和键盘焦点都由浏览器直接提供。数值不模拟单精度和整数回绕，是因为游戏逻辑以整数坐标为主，浮点主要用在动画和镜头上，末位差异不影响玩法，而每处运算都包一层转换会让代码难读；真遇到要和原版逐位一致的行为，再单独处理。原版会报错的地方也抛错，是因为 Java 靠数组越界检查和类型强转在运行时报错，JavaScript 在同样的地方却会静默算出错误的结果，例如读到 `undefined`、数组被自动加长；不抛，问题要隔很远才暴露。

## 原版的图片和声音从哪里来

原版的素材不复制进版本库。开发服务器直接从 `pd.ignore/original/pixel-dungeon/assets/` 提供它们，页面按「部署的根路径 + `original-assets/` + 文件名」取，做法在 `scripts/original-assets.ts`。没有按 README「目录」一节准备原版仓库时，启动开发服务器会提示找不到目录，游戏停在载入图片那一步，并列出取不到的文件。

`pnpm run build` 的产物里没有素材，打包时会给出警告。要打开产物，得自己在部署目录下提供 `original-assets/`；没有提供时游戏同样停在载入图片那一步。

原因：项目里没有写过素材能不能进版本库。复制进去以后很难从历史里去掉，所以在定下来之前先不复制。定下来可以进版本库以后，改成在打包时带上素材，页面取素材的代码只有拼路径的一处。

## 界面文字用的字体

界面文字要换成由原版位图字体图生成的网页字体。现在已经能生成和提供字体，样式还没有换，页面上仍是系统字体。

- 五张图 `font1x`、`font15x`、`font2x`、`font25x`、`font3x` 各生成一个 woff2，彩色字形用 COLRv0：白色和灰色部分跟着 CSS 的 `color`，黑描边固定是黑色。生成的代码在 `scripts/lib/bitmap-font/`，只用 Node 自带的模块。
- 字符表、切字的方法、每张图的字高、基线、字距和按字号选图的判断都在 `src/shared/bitmap-font.ts`，画布、界面和生成字体的脚本共用。
- 开发服务器收到 `original-assets/font1x.woff2` 这样的请求时，读同名的 PNG 现场生成，留在内存里；图的内容变了会重新生成。字体的响应头是 `no-cache`，改了生成代码或字体图以后刷新页面就能看到。打包时和图片一样：产物里不带字体，只给警告。
- 钥匙符号是 `\u007F`。WebKit 把它画成空白，所以字体在 `\uE000` 放了同一个字形，界面显示前要把 `\u007F` 换成 `\uE000`。
- `src/ui/bitmap-font-css.ts` 的 `applyUiFonts` 把原版字号 6 到 9 写成 CSS 变量 `--font-6` 到 `--font-9`，另写一个 `--font-1x`，值都是 `font` 简写（字号、行高、字体名）。页面要用 `new FontFace` 按部署的根路径载入字体，字体名用 `bitmapFontFamily` 给出的。

原版 `createText`、`createMultiline` 用到的字号只有 6 到 9，按字号和界面倍数选图。下面这些地方不经过 `chooseFont`，直接用 `font1x`，图上一个像素放大界面倍数个屏幕像素，换样式时用 `--font-1x`：

- 物品格的左上角、右上角、右下角：[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#topLeft,topRight,bottomRight)
- 金币数：[GoldIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GoldIndicator.java#tf)
- 危险指示器的敌人数：[DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#number)
- 状态栏的等级、层数、钥匙数：[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#level,depth,keys)
- 日志窗口的层数：[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#depth)
- 标题页的版本号：[TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#create)
- 排行榜的名次：[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#position)

只有在字号等于「`base` × 整数倍 ÷ 屏幕密度」、并且文字起点落在整数个屏幕像素上时才锐利，`applyUiFonts` 给出的字号满足前一条。

换样式时要处理：

- 换行的文字每行第一个词之后的部分，比原版靠左一个字距（图上 1 像素，`font3x` 是 2 像素）。原版换行时只有每行第一个空格少算一次字距，从第二个空格起和字体一致，所以差距不随词数累加：[BitmapTextMultiline.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapTextMultiline.java#addSymbol,addSpace)。这个差距可以接受，不补；不要给所有空格加 `word-spacing`。
- 写 `font-synthesis: none`，避免浏览器给标题人工加粗、给 `<em>` 人工变斜；去掉现有的 `text-shadow`，字形自带描边。
- 居中和百分比宽度可能让文字起点落在半个像素上，WebKit 会发虚。

限制：

- 图里只有 96 个 ASCII 字符（空格到 `~`，加 `\u007F`），没有中文。界面自己加的 `★`（`StatusPane.tsx`，升级的星）和载入提示里的中文与 `…`（`App.tsx`）图里没有，会退回系统字体。
- 只在 macOS 的 Chrome 和 WebKit（屏幕密度 1）上看过；Firefox、Windows、手机和其他屏幕密度没有在本项目的这套代码上试过。

许可：字形出自原版的图，生成的字体按原版素材对待，适用原版的 GPLv3，和图片一样不进版本库。生成字体的代码是本项目自己写的。
