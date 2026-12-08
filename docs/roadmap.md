# 接下来要做的事

目标：用 TypeScript 重写像素地牢，第一款做原版 1.9.1。做法见 [architecture/tech-stack.md](architecture/tech-stack.md)。眼下要先定好规范、搭好骨架，再往里填内容。

## 已定的做法

- 先做规范和骨架，再往里填内容。内容多了才知道规范哪里要改，但规范得先有，不然内容一多就乱。
- 架构设计写在实现之前：先划好边界，再写代码。
- 不做对照器：不改原版的 Java 代码来生成标准答案。
- 文档怎么写、什么进文档什么进提交信息，见 [conventions/documentation.md](conventions/documentation.md)。
- 批量移植由子代理分批做，每批是一个可以单独审的单元，不让一个代理长时间跑到底。
- 移植以调研文档先行——每个单元先写 `docs/research/` 的调研文档，覆盖统计（`pnpm run refs -- coverage`）是硬门槛。

## 步骤

1. 做架构设计。先划边界：哪些是逻辑，哪些是游戏画面，哪些是界面；每一部分管什么、不管什么，只允许谁调用谁。再定目录骨架，写明每个目录对应原版的哪些包。接口只写类型，不写实现。暂缓：草稿已写出（[drafts/architecture-boundaries.md](drafts/architecture-boundaries.md)）；它前面还压着第 6 步的文档整改。
2. 定文档结构。目录划分与写法已定，见本目录和 [conventions/documentation.md](conventions/documentation.md)。剩下：AGENTS.md 精简成几条必须一直在上下文里的规则，其余指向文档。
3. 定引用的写法。已定，见 [conventions/references.md](conventions/references.md)；核对工具用 TypeScript 写，结果只打印、不落文件。上游提交清单是仓库根目录的 [upstream.lock.json](../upstream.lock.json)，引用按这份清单解析。
4. 引用核对脚本：已完成最小版本，`scripts/check-refs.ts` 跑在提交前的钩子里。核对路径、行段、符号和标题锚点；`pd.ignore/` 下的引用顺带核对目标仓库钉住的提交。Java 符号取自 CodeGraph 的索引（语法树解析），只读打开 CodeGraph 索引，并按文件内容哈希确认索引与钉住提交一致（对不上时提示 `codegraph sync`）；索引没建会报错。TS 注释用 `typescript6` 解析。
5. 写文档检查与查询命令。文档检查的链接部分已由 `check-refs` 做；查询命令已加进 `scripts/check-refs.ts`（`find`、`unused`、`coverage`、`explore`、`outline`、`section`，见 [conventions/references.md](conventions/references.md)）。剩下：一级标题、索引与文件列表一致。
6. 整改已有文档：把 [drafts/architecture-boundaries.md](drafts/architecture-boundaries.md) 里的反引号路径改成引用；清理本文件里过时的条目。
7. 按设计搭好目录骨架，再试点一小批：挑随机数和几何工具这类纯算法、不碰画面的类，完整走一遍调研、移植、测试、提交信息，看整套格式哪里不顺手。通过后写出操作步骤，开始批量。

## 还没定

- 怎样检验重写得对不对。对照器已排除。
- 规则代码向画面和页面报告哪些事件。
- `GameScene.java` 怎样拆成画布和页面两半；`CellSelector.java` 两头都沾，放在哪一侧。
- 变体之间怎样共用代码；插件和内置 wiki 采取什么形式。
- 继续用原版贴图、音效的许可问题。
- 边界划分草稿里 17 个待拍板问题的取舍（清单见 [drafts/architecture-boundaries.md](drafts/architecture-boundaries.md)）。
