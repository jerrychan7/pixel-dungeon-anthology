提交信息写多行：首行 `type: 概述`（需要时可用 `type(scope): 概述`），空一行后正文说明根因、改了什么、影响范围，不要只写一行标题。

严禁造词癖（jargon invention）：不要把一段本该原样展开的约束压缩成一个此前不存在、也没有给过定义的复合名词。文档与注释不使用自造词或概括性的新名词。边界、规则、约束、性质写成完整的直白句子，标题也直接写问题或内容本身。除通用术语外，只有文档内先定义过的词可以使用，定义也要是直白的句子。

移植时，源文件如果不是和原 Java 文件一对一对应的，在文件开头的注释里写明对应关系：原 Java 文件在它所属上游仓库里的路径，以及这个文件包含原来的哪些方法。一个类拆成几份、几个类并成一份，都要写；全新编写、不对应任何 Java 的文件不用写。这样对照原版排查差异时能直接定位，按 Java 文件名搜索注释也能找齐一个类拆出来的所有部分。上游源码放在 `pd.ignore/` 下的各个仓库里。写法例如：`// 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready,actInteract)。` 引用的规则见 [引用规则](docs/conventions/references.md)。

移植时的拆分只做不改变行为的改动，例如把一段代码抽成新函数，或把每个分支只是返回一个值的大段 `switch` 换成查表。不改变行为的意思是：同样的输入得到同样的结果。不要在拆分的同时修改逻辑。这样对照原版验证时出现了差异，就能确定是移植写错了，而不是有意改动的。发现原版的行为有问题想改，放到单独的提交里，并在提交信息里写明改了什么、为什么改。

移植前先在 `docs/research/<变体>/` 写调研文档，原版用 `original/`，简单发芽用 `espd/`。只算这个目录里指向该变体上游仓库的链接，`shared/`、`technical/` 和其他变体的文档不能代替。覆盖是硬门槛：单元里除明确排除的条目以外，每个类的每个成员——类声明、字段、常量、枚举常量、方法——都要被调研文档指到，规则见 [references.md](docs/conventions/references.md#调研文档怎样才算指到一个成员)。先用 `pnpm run refs -- coverage --variant <变体> [--scope <范围>]` 查缺漏。移植后用 `pnpm run porting status --variant <变体>` 核对已移植、已验证的条目，缺调研时退出码是 1，见[统计覆盖率](docs/porting/README.md#统计覆盖率)。不指定变体时，`refs -- coverage` 汇总所有仓库，`porting` 只看原版。查文档用 `pnpm run refs -- find <路径>`、`pnpm run refs -- explore <关键词>`、`pnpm run refs -- outline <md 文件>`，各条命令见 [references.md](docs/conventions/references.md#查询)。

查上游的 Java 代码时用 codegraph，不要用搜索加逐个读文件的办法。`pd.ignore/` 下的仓库都建了索引，只是项目根目录没有 `.codegraph/`，所以「仓库根目录没有 `.codegraph/` 就不用 codegraph」这条规则在本项目不成立。原版的两个仓库（游戏代码 `pixel-dungeon` 和引擎 `PD-classes`）放在 `pd.ignore/original/` 下，共用这个目录的索引；其余六个仓库各自用自己目录下的索引。用 codegraph 的工具时把 `projectPath` 指到对应的目录；用命令行时先进入那个目录。例外：索引里只有游戏和引擎自己的代码，查它们在哪里用了 Java 或安卓自带的类和方法（例如 `Math.random()`、安卓的 `SparseArray`）时，codegraph 列不出来，用文本搜索。

这几个游戏里有大量同名的类，例如 `Hero`、`Level`，不同游戏里的行号不能混用。查询前先确认 `projectPath` 指的是要查的那个游戏。索引不进版本库，换机器后按[开发指南的「目录」一节](DEV.md#目录)重建。

完整测试、界面测试、扫描和打包用 `pnpm` 的脚本跑，不直接调 `vitest` 或 `vite build`：脚本会让几个检出排队运行，见 [testing.md](docs/conventions/testing.md#几个检出同时跑测试时排队)。
