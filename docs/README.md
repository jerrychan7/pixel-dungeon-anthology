# 文档

本目录只写现在成立的事实、规则和做法。当时的现状、量出来的数字、改动历史写在 Git 提交信息里。

目录划分与写法见 [conventions/documentation.md](conventions/documentation.md)。

| 文件 | 一句话 |
|---|---|
| [conventions/documentation.md](conventions/documentation.md) | 哪些内容进文档、哪些进提交信息；目录、文件名和决定怎么写 |
| [conventions/references.md](conventions/references.md) | 引用怎么写：Markdown 链接的路径、片段、标题锚点，核对规则与查询命令；调研文档怎样才算指到一个成员 |
| [conventions/testing.md](conventions/testing.md) | 测试怎么写：放在哪、适应代码的写法、覆盖注释 |
| [conventions/workflow.md](conventions/workflow.md) | 工作流程与约定：分工、汇报、提交与推送、子代理、产物放置、质量门 |
| [porting/README.md](porting/README.md) | 移植清单与覆盖率：生成、状态与查询命令，清单里有什么，声明怎么写，`status` 怎样核对已移植、已验证的条目有没有被调研文档指到 |
| [porting/manual.md](porting/manual.md) | 移植的手工补充：排除理由、数据表 diff 记录、交互与流程核对、行为验证说明 |
| [operations/porting-a-unit.md](operations/porting-a-unit.md) | 移植一个单元的步骤：选单元、写调研文档、移植、写测试、审、汇报与提交 |
| [architecture/tech-stack.md](architecture/tech-stack.md) | 用什么写，界面怎么分 |
| [architecture/boundaries.md](architecture/boundaries.md) | 架构骨架：分哪几部分、哪部分可以 import 哪部分、目录怎么分（只定到包） |
| [research/shared-tools.md](research/shared-tools.md) | 共享小工具的原版行为：`Point`、`PointF`、`Rect`、`Graph`、`Signal`、`Callback`、`BArray` 各成员做什么、容易写错的地方 |
| [roadmap.md](roadmap.md) | 接下来要做的事 |
