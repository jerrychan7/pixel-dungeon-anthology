# 界面测试

`pnpm test` 里有一部分测试查界面的位置、大小、遮挡、滚动条和换行。它们渲染真的组件和样式。

正在从两个模拟页面的库换成真的无头 Chrome，现在两边都跑；模拟的那两个库以后删掉，新测试以 Chrome 里的结果为准。

## 在真的 Chrome 里跑

用 Vitest 的浏览器模式和 Playwright（`@vitest/browser-playwright`、`playwright`，版本锁死）。浏览器用本机装好的 Chrome，不下载。

| 文件名 | 测试项目 | 用来查什么 |
|---|---|---|
| `*.ui.test.tsx`、`*.font.test.tsx` | `browser` | 单个组件或一屏的行为、位置和文字。同一份文件也在下面的模拟引擎里跑 |
| `*.browser.sweep.tsx` | `screens <屏幕>` | 扫全部页面和窗口，位置和文字一起查，再查左右对称。每种屏幕一个项目，同时跑 |
| `*.browser.test.tsx` | `app` | 从入口 `main.tsx` 打开整个应用：启动、进地牢、键盘和焦点 |

- 屏幕大小和密度在测试里改（`src/ui/testing/set-viewport.ts` 的 `setViewport`），不重新打开页面。
- 字体、图片都是真的。`setUp` 换语言时载入那种语言的字体，等 `document.fonts` 里每一个都载好才往下走；载不好就报错，不用系统字体量。
- CSS 动画和过渡都停在起点。等界面更新用 `settle()` 或 `vi.waitFor`，不写固定的等待时间。
- 浏览器语言固定是 `en-US`。
- 只跑一两种：`pnpm exec vitest run --project "screens 320*" -t " (de|ar)$"`。
- 没装 Chrome 的机器（macOS 的「应用程序」、Linux 的 `/opt/google/chrome`、Windows 的默认安装位置都没有）打印一句原因，跳过这些测试，其余照跑。装了 Chrome 而 Playwright 载入失败时报错，重新运行 `pnpm install`；确实要跳过时设 `PD_SKIP_UI_TESTS=1`。
- CI 设 `PD_TEST_BROWSER=bundled`，改用和 `playwright` 版本对应的那一版 Chromium，版本跟着锁文件走。要先运行 `pnpm exec playwright install chromium`，没装时报错，不跳过。CI 上没设它、也没装 Chrome 时同样报错。本机不要设。
- 每个测试文件之前先跑 `browser-setup.ts`。它不能直接导入应用的代码：测试文件的 `vi.mock` 换不掉在它之前已经载入的模块，会报 `Cannot mock … because the browser kept its original URL`。应用的代码放在 `browser.ts` 里，用到时才载入。

## 两个模拟的引擎

| 文件名 | 引擎 | 用来查什么 |
|---|---|---|
| `*.ui.test.tsx` | `@native-dom/vitest` | 位置、大小、遮挡、滚动条。它不读字体文件，文字宽度是估的 |
| `*.font.test.tsx` | `chamdom` | 文字放不放得下、在哪里换行。它载入项目自己的字体 |

两个包是可选依赖，版本锁死。它们带各平台编译好的程序；没有对应版本的平台（例如 Termux）上安装照样成功，`pnpm test` 打印一句原因，跳过这些测试，其余照跑。有对应版本的平台（macOS、Linux、Windows 的 x64 和 arm64）载入失败时直接报错，重新运行 `pnpm install`；确实要跳过时设环境变量 `PD_SKIP_UI_TESTS=1`。

## 扫全部页面和窗口

`src/ui/testing/` 里有一份清单（`screens.tsx`），列出每个页面和窗口怎样摆出来。`screens.browser.sweep.tsx`（真的 Chrome）和 `layout.sweep.tsx`、`text.sweep.tsx`（模拟的引擎）把清单里的每一项，按语言表里标为完整的每种语言、`viewports.ts` 里的每个屏幕尺寸摆一遍，查：

- 横向放得下（能滚动的区域和裁掉超出部分的区域都查），竖向滚动条不只多出 1、2 个像素；
- 按钮看得到的部分不超出屏幕，不被别的东西盖住；
- 按钮里的字不伸到按钮外面，按钮之间的字不叠在一起；标题、正文、提示和按钮里的字都不被裁掉，词不在中间断开（网址除外，它常常比一行还长）。

`components.ts` 列出每个组件摆出来以后页面上一定有什么，扫描时逐屏核对。加了组件，在 `components.ts` 里写它的选择器、在 `screens.tsx` 里摆出它，或者写进 `NOT_SCANNED` 并说明理由；漏了的话 `screens.ui.test.tsx` 会失败。加了语言或屏幕尺寸不用改清单；新语言的词条可能查出新问题，要改界面，或者在 `exceptions.ts` 里把这种语言写进对应的例外。

从右往左另有两类扫描。上面几个扫描在完整的语言之外，再用按从右往左排的测试语言，和 `rtl-text.ts` 的阿拉伯语、希伯来语长句子各扫一遍；这两种假文字按英文逐词换成，只为让版面按真正的字母排。对称检查用测试语言从左往右、从右往左各摆一遍，查每个占一块地方的元素左右对称；叠在不翻的图片上的部件在 `mirror.ts` 里列出来跳过。位置允许差 1 个页面像素，文字贴像素时在右边补过宽度的元素和它里面的元素再放宽补的那么多。`@native-dom/vitest` 给隔离符算了宽度，在它里面跑时带隔离符的文字元素不比宽度，只比上下位置和靠边的一侧或中线；Chrome 里照常比。行内元素的次序两边都不比，双向文字、连写和字形要用眼睛看。

扫出问题时，先对照原版 Java。原版也如此的，在 `exceptions.ts` 里登记并写原因；否则改界面。登记的例外在它写的某种屏幕、某种语言下一屏都没有出现时，Chrome 里的扫描会失败，把那种屏幕或语言从例外里去掉。

## 给一个具体的问题写测试

在被测代码旁边建 `*.ui.test.tsx`，用 `testing/env.tsx` 里的函数：

- `await setUp(屏幕, 语言)` 定屏幕大小和语言，载入字体；
- `show(() => <组件 />)` 渲染；
- `startGame()`、`showHud()` 开一局并摆出地牢界面；
- `press(按钮, 按住时做的事)` 按一下按钮；
- `await settle()` 等界面更新完。不要等固定的时间。

已有的例子在 `src/ui/layout-regressions.ui.test.tsx`。写完把要防的改动撤掉跑一次，确认测试会失败。

写真的键盘和鼠标操作时，在 `*.browser.test.tsx` 里用 `vitest/browser` 的 `userEvent`。

只跑界面测试：`pnpm run test:ui`；扫描是 `pnpm run test:sweep`。这两条命令会排队，见[几个检出同时跑测试时排队](testing.md#几个检出同时跑测试时排队)。

推送前的钩子不跑界面测试。改了界面，在合入 `main` 前跑一次完整测试 `pnpm test`。

## 这套环境查不了什么

- 画出来的颜色、图片和外框图好不好看；声音。WebGL 画的地图和动画只查画布上有画面（`src/ui/app.browser.test.tsx`），不查画得对不对。
- Safari、Firefox 和手机浏览器自己的差别。
- `:hover`、`:active` 时的样子。
- 动画：检查时所有 CSS 动画都停掉了，转到某个角度才伸出屏幕之类的问题查不到。
- `chamdom` 不能在测试里改窗口大小，屏幕尺寸只能写在 `vite.config.ts` 的项目配置里；`*.font.test.tsx` 固定是最小的手机屏幕。
- 失败页面（`App.tsx` 里直接写的那些）没有放进扫描清单。
