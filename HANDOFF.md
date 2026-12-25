# 交接：像素地牢重写项目

给接手的新会话用。这里只写进度、接下来的次序和使用者定过的事；项目的规则和事实在 [docs/](docs/README.md)，先读 [AGENTS.md](AGENTS.md)。最后更新：2026-12-25。进行中的分支随时在变，动手前用 `git log` 和 `git status` 核对。

## 现在到哪了

目标：用 TypeScript 重写像素地牢，第一款是原版 1.9.2a 的网页版。仓库已经公开，还没有发布过版本：`package.json` 是 `0.0.0`，没有标签，GitHub Pages 设好了但没有部署过。

| 部分 | 状态 |
|---|---|
| 游戏 | 原版已移植并从 1.9.1 升到 1.9.2a（[改了什么](docs/research/version-1-9-2a.md)）；界面 26 种语言 |
| 网站 | 合集首页 `/`，游戏 `/original/`，wiki `/wiki/original/`；能装成应用，游戏断网能玩 |
| wiki 页面 | 物品、怪物、状态、附魔和刻印、楼层和房间、英雄、徽章、挑战、打法、讲界面的三页（[wiki.md](docs/architecture/wiki.md)、[界面说明](docs/architecture/wiki-interface-guide.md)）。游戏的物品和怪物窗口能链到 wiki |
| wiki 做法 | 打包时用 Solid 渲染成静态 HTML，浏览器里不带框架；首领、徽章、挑战和打法的两页进去前先提示剧透 |
| wiki 外观 | 三种，读者能换，默认「走进地牢」，另两种是「夜读」「羊皮纸」（[wiki-looks.md](docs/architecture/wiki-looks.md)） |
| 存档 | 每个文件带格式版本号（现在是 1）；存档比程序新时弹出不能关的刷新窗口；离开页面时保住进度，有退出按钮。见[格式版本号](docs/research/dungeon-and-badges.md#格式版本号) |

### 合入了但没推送

本地 `main` 是 `7a20e182`，比 `origin/main`（`61201fd8`，CI 通过）多 20 个提交：wiki 的三种外观、各分类开头的数值表、每个页面给搜索引擎看的标题和描述。这些提交还没有跑过整套测试（lint、打包、`check:subpath` 通过过）。

### 开着的分支

| 分支（检出在 `plans.ignore/` 下） | 做了什么 | 还差什么 |
|---|---|---|
| `wiki-i18n` | wiki 的中英文句子搬进各分类的 `i18n/`，一种语言一个文件；`check-i18n` 能查 wiki | 写这份文档时还有代理在改；改完审核、合入 |
| `wiki-terms` | 把 wiki 的术语补进术语表 | 还没有提交 |
| `seo` | 描述和分享标签、面包屑、没译全的语言不收录、站点地图、分享预览图 | 按 [wiki-seo.md 的次序](docs/architecture/wiki-seo.md#次序)还缺：加 html-validate 并修它查出的结构错误、写检查程序和它的测试、接到打包上、更新文档、发布前手工跑一次 agentic-seo-check。整个分支还没审核；写这份文档时还有没提交的改动 |

其他没合入的本地分支（`site-plan`、`site-save`、`site-next`、`wiki-look`、`he-layout-backup`）是过程中用过的旧分支或试验，不要合并。

## 接下来的次序

1. 合入 `wiki-i18n`：新写的文字按语言分文件。
2. 合入 `wiki-terms`：术语表补齐 wiki 用到的词（做法见 [i18n.md 的术语对照表](docs/architecture/i18n.md#术语对照表)）。
3. 翻译 wiki。脚本是 `plans.ignore/wiki-translate/workflow.js`，只空跑过。每种语言先定写法和术语，再分 9 组翻译，最后交叉检查：查的代理只改自己那组，对照相邻一组，定不了的分歧上报。不另设统稿步骤。开跑前从合入后的 `main` 建检出 `wiki-translate`，按脚本开头写的参数启动，24 种语言分成 4 个 workflow。脚本的分组里有机制说明和打法的 `i18n/`，这两类页面现在只出中英文，启动前核对要不要译。做法见 [translating.md](docs/operations/translating.md) 和 [writing-wiki.md](docs/operations/writing-wiki.md)。
4. 做完搜索引擎优化（`seo` 分支）。使用者同意它和翻译同时做。
5. 跑整套 `pnpm test`，通过后推送，看 CI。
6. 发布 `v0.1.0`（带音乐）。**使用者撤回过发布授权，必须等他们重新明确同意，之前不改版本号、不打标签。** 步骤见 [releasing.md](docs/operations/releasing.md)。用不用自己的域名最好在这之前定。

## 使用者定过的事

派代理：

- 主会话只协调。实现用 Sonnet 5.6 medium；实现的审核用 Opus 5.6 low，每个单元 1 到 2 个、最多 1 到 2 轮；方案和调研的审核用 Opus 5.6 xhigh。翻译时定写法用 Opus xhigh，翻译用 Sonnet medium，交叉检查用 Opus low。
- 互不依赖的事分给不同的代理同时做，不用顾虑用量。和子代理可以用英文，文档写中文。

测试和提交：

- 改了什么就只跑和它有关的测试；整套只在推送或发布前跑一次，子代理不跑整套。
- 不为证明稳定把同一套测试连跑很多次。偶发失败要找原因。
- 分支变基到 `main` 后快进合入，大改动可以保留合并提交；合完核对提交都在远端 `main` 里再删分支。
- 不用 `--no-verify`。

写法和取舍：

- 不造词，写完整的直白句子。
- 两种做法都行的小事自己定，做完说一声。发布、打标签、有意改原版规则、重启使用者叫停过的事、删别人的东西，仍要先问。
- 先用 github.io。网站的网址只写在 [project-url.ts](src/shared/project-url.ts) 一处，方便以后一次换掉。
- [原版行为的问题清单](docs/research/original-behavior-issues.md)里提给使用者的 19 条不修。
- wiki 的翻译我们自己做，语言名后面加星号，说明部分译文未经母语者审校。中文里也叫「Wiki」。
- 网页版和原版界面冲突时以原版为准。做界面改动前查一下现在的网页做法。
- 几个游戏怎样共用代码只是[草稿](docs/drafts/sharing-code.md)，没有认可，等使用者重新提起。插件以后主推 JS/TS，Lua 只为兼容 Remixed 已有的插件，试验没有得到同意。

## 要问使用者的

- 状态 Rage 的中文现在是「狂怒致盲」（[zh-Hans.ts](src/logic/actors/buffs/i18n/zh-Hans.ts)），建议改成「激怒」，改不改。
- 以后用不用自己的域名。换域名后旧存档看不到，见 [releasing.md 的换域名](docs/operations/releasing.md#换域名)和 [wiki-seo.md](docs/architecture/wiki-seo.md#只有使用者能做的事)。

## 没验证过的

手机真机（触摸、震动、从游戏点开 wiki）、Safari、Firefox、读屏软件、装成应用以后、正式部署出来的网站。声音实际听起来怎样也没有核对过。

## 几个坑

- **不要用 `git stash`。** 所有检出共用一个 stash 栈，出过两个代理换走对方改动的事。要搁置就做临时提交。
- 这台机器 16 GB 内存、8 个核，代理多时会很卡。整套测试、打包等命令经过排队脚本，不要用 `pnpm exec vitest` 绕过它跑整套，见[排队](docs/conventions/testing.md#几个检出同时跑测试时排队)。
- 推送前的钩子只跑类型检查和 `pnpm run test:quick`。整套要自己跑。
- `pnpm run wiki:compare` 的参照放在 `~/.cache/pixel-dungeon-anthology/wiki-reference`，几个检出共用。`main` 上的页面改过（合入以后）要重新存：`pnpm run wiki:compare save --replace`。
- 子代理说写好了不等于提交了，派下一步之前用 `git log`、`git status` 核对。合入前也核对它有没有带进别人的文件。
- 在临时目录里不要把 `node_modules` 链接到仓库，pnpm 会改写主仓库的脚本。删检出前先摘掉里面链接的 `pd.ignore`、`node_modules`。
- 使用者自己开着 5173 的开发服务器，不要停它。
- `plans.ignore/` 不进版本库，里面的代码和记录只在这台电脑上：`NEXT.md`（主会话的流水记录，后面的行覆盖前面的）、`wiki-translate/workflow.js`、`wiki-review/`（审核原文）、`push.sh`（从 `plans.ignore/commit-tree` 检出推送 `main`）。其中的 `STATUS.md`、`brief.md` 已经过时。

## 换一台电脑接着做

1. 在旧电脑上先把没推送的 `main` 和开着的分支推上去（要使用者同意），没提交的改动先提交。需要的话把 `plans.ignore/wiki-translate/` 和 `NEXT.md` 拷走。
2. 克隆 `git@github.com:jerrychan7/pixel-dungeon-anthology.git`，用 `.nvmrc` 里的 Node 版本，跑 `pnpm install`。
3. 按 [README.md](README.md) 的「目录」一节在 `pd.ignore/` 下准备上游仓库，提交钉在 [upstream.lock.json](upstream.lock.json)，重建 codegraph 索引。
4. 界面测试要用到浏览器，见[界面测试在哪里跑](docs/conventions/ui-testing.md#在哪里跑)。
5. 跑 `pnpm run typecheck`、`pnpm test`、`pnpm run lint`、`pnpm run fmt:check`，都通过再开始。
