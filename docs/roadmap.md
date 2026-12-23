# 接下来要做的事

目标：用 TypeScript 重写像素地牢，第一款做原版 1.9.1。做法见 [architecture/tech-stack.md](architecture/tech-stack.md)。规范和骨架已经定好，现在开始往里填内容。

## 已定的做法

- 先做规范和骨架，再往里填内容。内容多了才知道规范哪里要改，但规范得先有，不然内容一多就乱。
- 架构设计写在实现之前：先划好边界，再写代码。现在的架构见 [architecture/boundaries.md](architecture/boundaries.md)：只定到包这一层，文件一级的划分和其余细节留到各单元的调研文档里定。
- 不做对照器：不改原版的 Java 代码来生成标准答案。
- 重写得对不对，用三层验证：单元测试（同一种子、同一输入，结果可复现）、数据表逐项 diff、人工或脚本通关。见 [conventions/testing.md](conventions/testing.md)。
- 规则代码向画面和界面报告哪些事件，不预先定全表，从试点和第一批画面单元里长出来；对外接口里的命令和事件只用普通数据。
- 内容数据用稳定编号和注册表（见架构文档），为以后的插件留好接法。
- 文档怎么写、什么进文档什么进提交信息，见 [conventions/documentation.md](conventions/documentation.md)。
- 批量移植一个单元一个单元地做，每个单元可以单独审；谁写、谁审见 [conventions/workflow.md](conventions/workflow.md#分工)。
- 移植以调研文档先行——每个单元先写 `docs/research/` 的调研文档，覆盖统计（`pnpm run refs -- coverage`）是硬门槛。
- 原版贴图、音效沿用（GPL-3.0），移植时保留原作者版权与许可证。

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

做法见 [architecture/i18n.md](architecture/i18n.md)。按目录铺开，每个目录单独提交，带上它的 `i18n/`；前一步验收通过再往下。

| 步 | 内容 | 验收 | 能否并行 |
|---|---|---|---|
| 1（已完成） | `src/shared/i18n.ts`、检查脚本和跨目录测试；`Item`、`Char` 的名字过渡写法；`src/logic/items/potions/` | 现有测试不改期望值通过；切到中文时药水的名字、说明、日志、窗口是中文；写错键、漏参数、缺中文时编译失败 | 单独做 |
| 2 | 中文字体、换行 | 全部窗口和飘字用中文不抛错、能换行 | 可以和后面几步同时 |
| 3 | 父类和公共文字所在的目录：`src/logic/items/`、`src/logic/actors/`、`src/logic/actors/hero/`、`src/logic/levels/`、`src/logic/plants/` 和 `src/logic/` 根目录 | 现有测试、和 Java 原文的核对通过 | 一个目录一个人 |
| 4 | 其余子目录：`items/` 下的护甲、背包、食物、钥匙、任务物品、戒指、卷轴、法杖、武器；`actors/` 下的状态、气体、怪物、NPC；`levels/` 下的机关、画师、陷阱；半句拼接的说明单独提交 | 同上，测试语言下没有漏 | 各目录之间可以并行 |
| 5 | 界面和画面：`src/ui/`、`src/ui/windows/`、`src/ui/hud/`、`src/ui/pages/`、`src/logic/queries/` | 浏览器里逐页看 | 可以和第 4 步同时 |
| 6 | 死因和排行榜 | 旧记录读得出来；死因编号和主语类编号有测试 | 在怪物和法杖迁完之后 |
| 7 | 补齐和校对中文 | 类型检查通过，标点和缺字有测试，人工通读 | 某个目录迁完就可以开始 |
| 8 | 关于页致谢、收紧 `GLog` 参数类型、删掉旧的名字字段、检查脚本对全部源码生效 | 浏览器里逐页看中英文 | 单独做 |

语言表、按语言分开的 JSON、复数和设置里的语言项已经做好。简体中文跟着每一步一起补。

其他语言的次序：繁体中文、日语、韩语、俄语、德语、法语、西班牙语、巴西葡萄牙语，然后是语言表里剩下的。加一种语言的步骤见 [architecture/i18n.md](architecture/i18n.md#加一种语言)。阿拉伯语和希伯来语要先做从右往左的版面。

迁物品时要逐个改的、直接读 `nameValue` 的地方：`MeleeWeapon`、`MissileWeapon` 的说明；`Wand`、`Ring`、`Scroll` 的 `name()`；`WandOfMagicMissile`、`WandOfLightning`、`WandOfAvalanche`、`WandOfFirebolt` 拼死因处（这几处按死因的做法存编号，不能拼取好的词）。

迁一个目录的步骤见 [architecture/i18n.md](architecture/i18n.md#迁一个目录)。

## 还没定

- 变体之间怎样共用代码；插件和内置 wiki 的具体形式。等游戏本体做完再定。
- 多语言（做法见 [architecture/i18n.md](architecture/i18n.md)）：缝合像素字体裁出的子集是否提交进版本库；四块英文横幅图片是否保留。
