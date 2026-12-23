# 界面测试

`pnpm test` 里有一部分测试不开浏览器就能查界面的位置、大小、遮挡、滚动条和换行。它们在模拟的页面里渲染真的组件和样式。

## 两个引擎

| 文件名 | 引擎 | 用来查什么 |
|---|---|---|
| `*.ui.test.tsx` | `@native-dom/vitest` | 位置、大小、遮挡、滚动条。它不读字体文件，文字宽度是估的 |
| `*.font.test.tsx` | `chamdom` | 文字放不放得下、在哪里换行。它载入项目自己的字体 |

两个包是可选依赖，版本锁死。它们带各平台编译好的程序；没有对应版本的平台（例如 Termux）上安装照样成功，`pnpm test` 打印一句原因，跳过这些测试，其余照跑。有对应版本的平台（macOS、Linux、Windows 的 x64 和 arm64）载入失败时直接报错，重新运行 `pnpm install`；确实要跳过时设环境变量 `PD_SKIP_UI_TESTS=1`。

## 扫全部页面和窗口

`src/ui/testing/` 里有一份清单（`screens.tsx`），列出每个页面和窗口怎样摆出来。`layout.sweep.tsx` 和 `text.sweep.tsx` 把清单里的每一项，按语言表里标为完整的每种语言、`viewports.ts` 里的每个屏幕尺寸摆一遍，查：

- 横向放得下（能滚动的区域和裁掉超出部分的区域都查），竖向滚动条不只多出 1、2 个像素；
- 按钮看得到的部分不超出屏幕，不被别的东西盖住；
- 按钮里的字不伸到按钮外面，按钮之间的字不叠在一起；标题、正文、提示和按钮里的字都不被裁掉，词不在中间断开。

`components.ts` 列出每个组件摆出来以后页面上一定有什么，扫描时逐屏核对。加了组件，在 `components.ts` 里写它的选择器、在 `screens.tsx` 里摆出它，或者写进 `NOT_SCANNED` 并说明理由；漏了的话 `screens.ui.test.tsx` 会失败。加了语言或屏幕尺寸不用改清单；新语言的词条可能查出新问题，要改界面，或者在 `exceptions.ts` 里把这种语言写进对应的例外。

从右往左另有两类扫描。`layout.sweep.tsx` 和 `text.sweep.tsx` 在完整的语言之外，再用按从右往左排的测试语言，和 `rtl-text.ts` 的阿拉伯语、希伯来语长句子各扫一遍；这两种假文字按英文逐词换成，只为让版面按真正的字母排。`mirror.sweep.tsx` 用测试语言从左往右、从右往左各摆一遍，查每个占一块地方的元素左右对称；叠在不翻的图片上的部件在 `mirror.ts` 里列出来跳过。这套引擎不排双向文字，行内内容的次序、连写和字形要在浏览器里看。

扫出问题时，先对照原版 Java。原版也如此的，在 `exceptions.ts` 里登记并写原因；否则改界面。

## 给一个具体的问题写测试

在被测代码旁边建 `*.ui.test.tsx`，用 `testing/env.tsx` 里的函数：

- `setUp(屏幕, 语言)` 定屏幕大小和语言；
- `show(() => <组件 />)` 渲染；
- `startGame()`、`showHud()` 开一局并摆出地牢界面；
- `press(按钮, 按住时做的事)` 按一下按钮；
- `await settle()` 等界面更新完。不要等固定的时间。

已有的例子在 `src/ui/layout-regressions.ui.test.tsx`。写完把要防的改动撤掉跑一次，确认测试会失败。

只跑界面测试：`pnpm exec vitest run --project ui --project font`；扫描是 `pnpm exec vitest run --project 'layout*' --project 'text*'`。

## 这套环境查不了什么

- 画出来的颜色、图片和外框图好不好看；WebGL 画的地图和动画；声音。
- Safari、Firefox 和手机浏览器自己的差别。
- `:hover`、`:active` 时的样子。
- 动画：检查时所有 CSS 动画都停掉了，转到某个角度才伸出屏幕之类的问题查不到。
- `chamdom` 不能在测试里改窗口大小，屏幕尺寸只能写在 `vite.config.ts` 的项目配置里；`*.font.test.tsx` 固定是最小的手机屏幕。
- 页面启动时的载入、失败页面（`App.tsx` 里直接写的那些）没有放进扫描清单。
