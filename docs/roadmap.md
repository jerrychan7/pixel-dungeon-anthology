# 接下来要做的事

目标：用 TypeScript 重写像素地牢，第一款做原版 1.9.2a。做法见 [architecture/tech-stack.md](architecture/tech-stack.md)。规范和骨架已经定好，现在开始往里填内容。

## 已定的做法

- 先做规范和骨架，再往里填内容。内容多了才知道规范哪里要改，但规范得先有，不然内容一多就乱。
- 架构设计写在实现之前：先划好边界，再写代码。现在的架构见 [architecture/boundaries.md](architecture/boundaries.md)：只定到包这一层，文件一级的划分和其余细节留到各单元的调研文档里定。
- 原版从 1.9.1 直接升到 1.9.2a，不同时保留两套。官方没有公开 1.9.2a 的源码，改动取自官方安装包的字节码，改了什么见[调研文档](research/original/version-1-9-2a.md)。
- 不做对照器：不改原版的 Java 代码来生成标准答案。
- 重写得对不对，用三层验证：单元测试（同一种子、同一输入，结果可复现）、数据表逐项 diff、人工或脚本通关。见 [conventions/testing.md](conventions/testing.md)。
- 规则代码向画面和界面报告哪些事件，不预先定全表，从试点和第一批画面单元里长出来；对外接口里的命令和事件只用普通数据。
- 内容数据用稳定编号和注册表（见架构文档），为以后的插件留好接法。
- 文档怎么写、什么进文档什么进提交信息，见 [conventions/documentation.md](conventions/documentation.md)。
- 批量移植一个单元一个单元地做，每个单元可以单独审；谁写、谁审见 [conventions/workflow.md](conventions/workflow.md#分工)。
- 每个单元先在 `docs/research/<变体>/` 写调研文档。用 `pnpm run refs -- coverage --variant <变体>` 核对，单元里除明确排除的条目以外，每个成员都有调研依据才能移植。
- 原版贴图、音效沿用（GPL-3.0），移植时保留原作者版权与许可证。源文件进版本库，大图和字体在打包时生成，见 [原版的图片和声音从哪里来](architecture/tech-stack.md#原版的图片和声音从哪里来)。
- 以后移植变体 Remixed，它的情况见[调研](research/shared/variants.md#remixed)。

## 步骤

1. 做架构设计。已完成：[architecture/boundaries.md](architecture/boundaries.md)。
2. 定文档结构。已完成：目录划分与写法，见本目录和 [conventions/documentation.md](conventions/documentation.md)。剩下：AGENTS.md 精简成几条必须一直在上下文里的规则，其余指向文档。
3. 定引用的写法。已完成，见 [conventions/references.md](conventions/references.md)；核对工具用 TypeScript 写，结果只打印、不落文件。上游提交清单是仓库根目录的 [upstream.lock.json](../upstream.lock.json)，引用按这份清单解析。
4. 引用核对脚本。已完成：`scripts/check-refs.ts` 跑在提交前的钩子里，核对路径、行段、符号和标题锚点；`pd.ignore/` 下的引用顺带核对目标仓库钉住的提交。Java 符号取自 CodeGraph 的索引（只读打开，按内容哈希确认索引与钉住提交一致）；TS 注释用 TypeScript 7 的同步 API 解析。
5. 写文档检查与查询命令。已完成：`check-refs` 的查询命令（find、unused、coverage、explore、outline、section）、`scripts/md-graph.ts` 按小节查询、`scripts/porting.ts` 的清单与查询命令。全量核对检查 `docs/` 下每份 `.md` 文档恰好有一个一级标题，并检查 `docs/README.md` 的索引表列出 `docs/` 下其余每份 `.md` 文档、每行都指向 `docs/` 下的 `.md` 文档。
6. 整改已有文档：清理本文件里过时的条目。已完成。
7. 搭好目录骨架，试点一小批，写出操作步骤。已完成：操作步骤见 [operations/porting-a-unit.md](operations/porting-a-unit.md)。
8. 批量移植：按操作步骤一个单元一个单元地做。

## 多语言的实现次序

做法见 [architecture/i18n.md](architecture/i18n.md)。

已完成：给玩家看的文字全部迁到 `t`（`scripts/lib/i18n/remaining.json` 为空）；简体中文、繁体中文、日语、韩语、俄语、德语、法语、西班牙语、巴西葡萄牙语、意大利语、荷兰语、波兰语、乌克兰语、土耳其语、希腊语、匈牙利语、印尼语、马来语、越南语、捷克语、瑞典语、白俄语、世界语、阿拉伯语、希伯来语不缺键（加上英文共 26 种），浏览器语言是其中之一时默认显示；阿拉伯语、希伯来语的界面从右往左排；死因和通关语按当前语言显示；术语对照表和配译文脚本。做法见[翻译的步骤](operations/translating.md)。

接下来：

1. 找懂这些语言的人审校标着「未经母语者审校」的各语言。战斗日志里名字不带冠词、不变格，是最该看的地方。
2. 人工通读简体中文，看自译和改过的条目。
3. 收紧 `GLog` 和 `showStatus` 的参数类型，删掉旧的名字字段。

加一种语言的步骤见 [architecture/i18n.md](architecture/i18n.md#加一种语言)。

## 还没定

- 变体之间怎样共用代码（讨论到一半的[草稿](drafts/sharing-code.md)）；下一个移植哪个变体。各变体的情况见 [research/shared/variants.md](research/shared/variants.md)。建议的次序（只是建议）：定共用代码的办法 → 存档按游戏分开并核对版本 → 地图大小跟着关卡走且原版测试全部通过 → espd → Remixed，理由和反对理由见[移植次序](research/shared/variants.md#移植次序)。
- 插件和内置 wiki 的具体形式（插件已定的部分和建议见 [architecture/plugins.md](architecture/plugins.md)）。等游戏本体做完再定。
- 多语言（做法见 [architecture/i18n.md](architecture/i18n.md)）：四块英文横幅图片是否保留。
