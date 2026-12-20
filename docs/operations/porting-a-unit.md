# 移植一个单元的步骤

一个单元是一批一起移植、一起审的 Java 类，通常是一个包，或者按机制归在一起、互相依赖的几个类。移植按单元进行：一个单元走完下面的步骤、审过、提交，再开始下一个。每一步末尾写着这一步做完的标志。

每一步由 lead 做还是派给子代理，见[分工](../conventions/workflow.md#分工)；派子代理时派活说明里要写什么，见[子代理](../conventions/workflow.md#子代理)。移植本身的硬规则（文件头的「对应」注释、拆分时不改行为、查 Java 用 codegraph）在仓库根的 [AGENTS.md](../../AGENTS.md)，这里不重复。

## 1 选单元，查清单

    pnpm run porting pending [--repo <仓库键>] [--pkg <路径前缀>]
    pnpm run porting show <Java 文件的路径>

`pending` 列出还没开始的条目，`show` 列出一个 Java 文件里有哪些条目（类型、方法、字段、常量、枚举常量，各带行号段）。两条命令的写法见[「查询」](../porting/README.md#查询)。

- 选的时候看依赖：单元里的类用到、而还没有移植的类，要么一起划进这个单元，要么先做成前一个单元。
- 不移植的条目（只在安卓上用、网页版没有对应东西的）写进 [exclude.json](../porting/exclude.json)，理由写进 [manual.md](../porting/manual.md#排除理由) 的「排除理由」。

做完的标志：单元包含哪些 Java 文件、排除哪些条目，都定了。

## 2 写调研文档

先有调研文档，才能动手移植。覆盖是硬门槛：单元里每个类的每个成员都要被调研文档指到。成员指类声明、字段、常量、枚举常量、方法；怎样才算指到，见[调研文档怎样才算指到一个成员](../conventions/references.md#调研文档怎样才算指到一个成员)。写进 [exclude.json](../porting/exclude.json) 的条目不需要。

    pnpm run refs -- coverage <仓库>

它列出这个仓库里还没有被任何调研文档引用的 Java 文件。单元里的每个文件都要从这张表里消失；文件里的成员是不是都被指到了，按上面那条规则逐个核对。

- 读 Java 用 codegraph，不用搜索加逐个读文件的办法（见 AGENTS.md）。
- 调研文档写在 `docs/research/` 下，写机制，每句结论链到 Java 源码的位置，不抄表和数值，见[写调研](../conventions/documentation.md#写调研)。一个单元可以新写一份，也可以接着写同一主题已有的那份。
- 除了原版怎么做，调研文档还要定下[架构骨架不定的那几件事](../architecture/boundaries.md#这份文档只定到包这一层)：
  - 每个类属于五个部分里的哪一个，或者是[不归任何一部分的小工具](../architecture/boundaries.md#不归任何一部分的小工具)；放进 `src/` 下的哪个目录。
  - 类里越界的代码怎么拆：规则代码里直接画图、弹窗口、读写文件的那部分交出去，交给谁。
  - 文件怎么划分：和 Java 文件一对一，还是拆开，还是合并。
  - 逻辑需要外面提供什么（随机数、时钟、存档），为此要对外声明哪些接口。
  - 容易写错的地方：会让移植结果和原版不一样的行为（截断、空值、遍历顺序、原地修改传进来的参数这类），逐条记下，链到 Java。
- 在 [docs/README.md](../README.md) 的表里加一行。
- 跑 `pnpm run refs` 核对引用，再跑一次 `coverage`。

做完的标志：`pnpm run refs` 没有错误；`coverage` 不再列出单元里的文件；单元里每个成员都被指到。

## 3 移植

- 按 AGENTS.md 的规则写源文件：文件头写「对应」；只做不改变行为的改动；用 codegraph 查 Java，不凭印象写。
- 数值和出错处理按[技术选型](../architecture/tech-stack.md)：`float` 和 `int` 都用 `number`；原版在运行时会报错的地方，移植后也抛错。
- 目录之间能 import 什么，按[目录骨架](../architecture/boundaries.md#目录骨架)；越界的导入 lint 会拦下。
- 调研文档里记下的容易写错的地方，逐条照原版写。写到和调研文档对不上的地方，以 Java 源码为准，回去改调研文档。
- 发现原版的行为有问题、想改：这一步不改，记下来，等这个单元提交以后单独提交（见 AGENTS.md）。

做完的标志：`pnpm run typecheck`、`pnpm run lint`、`pnpm run fmt:check` 都通过。

## 4 写测试

- 放置、命名、「覆盖：」声明怎么写，见[测试怎么写](../conventions/testing.md)。「覆盖：」写到每个方法和每个属性（字段、常量、枚举常量）：它们在清单里各自是一个条目，链接要指到它；里面写的每个条目，也要在源文件开头的「对应」里出现。写进 [exclude.json](../porting/exclude.json) 的条目不写，写了会报错。
- 每一处容易写错的地方至少有一条测试。预期值从原版推出来，不照着实现写。
- 测试验证不了的行为（画面、操作流程、只能靠手工试的）记进 [manual.md](../porting/manual.md)对应的那一节：[交互与流程核对](../porting/manual.md#交互与流程核对)、[行为验证说明](../porting/manual.md#行为验证说明)；数据表逐项对照的结果记进[数据表 diff 记录](../porting/manual.md#数据表-diff-记录)。

    pnpm test
    pnpm run porting status
    pnpm run porting pending --status 已移植 --pkg <路径前缀>

`status` 把声明接到的条目标上状态；`pending --status 已移植` 列出已移植但还没有测试的条目。单元里剩下的这些条目是已知没测的，汇报时要点名。

做完的标志：`pnpm test` 通过；`pnpm run porting status` 退出码是 0。

## 5 审

lead 审这个单元：

- 对照 Java 抽读几个文件：「对应」和「覆盖：」没有多报，声明了的条目确实都搬了、都测了。
- 重跑全部检查：`pnpm run lint`、`pnpm run fmt:check`、`pnpm run typecheck`、`pnpm test`、`pnpm run porting status`。
- 挑几条新测试，把实现临时改错，确认测试会失败，再改回来。测试跟着实现一起写错时，只有这个办法能发现。

做完的标志：审出的问题都改完，检查全部通过。

## 6 汇报与提交

- 按[汇报](../conventions/workflow.md#汇报)的约定写清三件事：改了什么、验证结果、哪些还没提交。需要用户拍板的事写进汇报，例如第 3 步记下的「原版行为有问题」的那几处怎么处理。等用户同意再提交。
- 按[提交与推送](../conventions/workflow.md#提交与推送)拆提交。一个单元通常是两笔：调研文档一笔，代码加测试一笔。对原版行为的改动每一处单独一笔，提交信息里写明改了什么、为什么改。
- 用户没有授权就不推送。

做完的标志：改动都已提交，工作区干净。

## 一个单元做完时

仓库里比开始时多出这几样东西：

- 一份调研文档，以及 docs/README.md 里的一行索引。
- `src/` 下的源文件和旁边的测试文件，文件头分别有「对应」和「覆盖：」声明。
- 有排除的条目时，exclude.json 里的一条和 manual.md 里的理由；有手工核对或验证时，manual.md 对应一节里的记录。
- 提交：调研文档、代码加测试，以及对原版行为的改动（如果有）各自的提交。
