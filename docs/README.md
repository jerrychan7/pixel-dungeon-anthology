# 文档

本目录只写现在成立的事实、规则和做法。当时的现状、量出来的数字、改动历史写在 Git 提交信息里。

目录划分与写法见 [conventions/documentation.md](conventions/documentation.md)。

| 文件 | 一句话 |
|---|---|
| [conventions/documentation.md](conventions/documentation.md) | 哪些内容进文档、哪些进提交信息；目录、文件名和决定怎么写 |
| [conventions/references.md](conventions/references.md) | 引用怎么写：Markdown 链接的路径、片段、标题锚点，核对规则与查询命令；调研文档怎样才算指到一个成员 |
| [conventions/testing.md](conventions/testing.md) | 测试怎么写：放在哪、适应代码的写法、覆盖注释 |
| [conventions/java-to-typescript.md](conventions/java-to-typescript.md) | Java 搬到 TypeScript 时容易写错的地方：重载、数值、数组和映射、集合、类名和随机数 |
| [conventions/workflow.md](conventions/workflow.md) | 工作流程与约定：分工、汇报、提交与推送、子代理、产物放置、质量门 |
| [porting/README.md](porting/README.md) | 移植清单与覆盖率：生成、状态与查询命令，清单里有什么，声明怎么写，`status` 怎样核对已移植、已验证的条目有没有被调研文档指到 |
| [porting/manual.md](porting/manual.md) | 移植的手工补充：排除理由、数据表 diff 记录、交互与流程核对、行为验证说明 |
| [operations/porting-a-unit.md](operations/porting-a-unit.md) | 移植一个单元的步骤：选单元、写并审调研文档、移植、写测试、对抗审核、汇报与提交 |
| [architecture/tech-stack.md](architecture/tech-stack.md) | 用什么写，界面怎么分 |
| [architecture/boundaries.md](architecture/boundaries.md) | 架构骨架：分哪几部分、哪部分可以 import 哪部分、目录怎么分（只定到包） |
| [research/shared-tools.md](research/shared-tools.md) | 共享小工具的原版行为：`Point`、`PointF`、`Rect`、`Graph`、`Signal`、`Callback`、`BArray` 各成员做什么、容易写错的地方 |
| [research/random-and-math.md](research/random-and-math.md) | 随机数、颜色与数学运算、稀疏数组、时钟的原版行为：`Random`、`ColorMath`、`GameMath`、`SparseArray`、`SystemTime`，以及网页版怎么放、怎么拆 |
| [research/bundle.md](research/bundle.md) | 存档容器的原版行为：`Bundle`、`Bundlable` 怎么读写各种数据、怎么恢复对象、出错时返回什么，以及网页版怎么放、怎么拆 |
| [research/log-and-text.md](research/log-and-text.md) | 文字日志与字符串工具的原版行为：`GLog`、`Utils`，以及网页版怎么放、怎么拆 |
| [research/content-tables.md](research/content-tables.md) | 资源文件名、挑战模式、结局文本、物品切图编号四张表：`Assets`、`Challenges`、`ResultDescriptions`、`ItemSpriteSheet`，谁在用、哪些值不能改 |
| [research/path-finding.md](research/path-finding.md) | 寻路：算步数、选下一步、逃跑，`PathFinder` 谁在用、怎么用 |
| [research/terrain-statistics-subclass.md](research/terrain-statistics-subclass.md) | 地形编号和标志位、本局统计、子职业：`Terrain`、`Statistics`、`HeroSubClass`，以及 Java 枚举在 TypeScript 里怎么写 |
| [roadmap.md](roadmap.md) | 接下来要做的事 |
