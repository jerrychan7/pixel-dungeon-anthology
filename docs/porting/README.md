# 移植清单怎么用

移植清单把原版 Java 源码里可以搬运的东西逐项列出来，再统计我方已经移植了多少、其中有测试的有多少。它由两条命令生成：`pnpm run porting generate` 生成清单，`pnpm run porting status` 生成覆盖率；生成以后用 `show`、`find`、`pending` 查询，见[「查询」](#查询)。这些命令都只读上游仓库和索引，不改 `src/`，也不提交。

## 清单里有什么

- 范围是 [upstream.lock.json](../../upstream.lock.json) 里以 `original/` 开头的仓库：`original/pixel-dungeon`（游戏代码）和 `original/PD-classes`（引擎）。文件列表按钉住的提交读，不读工作区。
- 每个类型（类、接口、枚举）是一项，每个方法（含构造器）是一项。清单里的每一项叫一个条目。
- 字段、常量、枚举常量只在所属的类型上计数，不单列成条目。匿名类和匿名类里面的方法也不单列成条目，只在包住它的最里面那个有名字的方法上计个数；没有这样的方法时，记在包住它的类型上。
- Java 以外的文件（图片、音频、配置、说明）按扩展名分组，列出路径，不算条目。
- 类型和方法的名字、起始行、结束行取自 `pd.ignore/original` 的 CodeGraph 索引。索引以只读方式打开，不建立也不更新；索引还没建时，先按 [README 的「目录」一节](../../README.md#目录) 建好。

## 生成清单

    pnpm run porting generate

它读钉住提交的文件树和索引，在仓库根的 `porting.ignore/` 下写两个文件：

- `ledger.json`：清单的数据，`status` 读它。
- `ledger.md`：同一份清单，给人看：汇总、按扩展名的文件数、每个仓库里 Java 以外的文件路径、按包（Java 文件所在的目录）的统计、每个文件里的条目和行号段。

`upstream.lock.json` 钉住的提交变了以后要重新跑一次。

开始之前先核对 [upstream.lock.json](../../upstream.lock.json) 的每个条目：`commit` 是 40 位小写十六进制，`url`、`committed` 是字符串，`version` 是字符串或 null，条目的键是 `pd.ignore/` 下的目录名（从 `pd.ignore/` 算起的相对路径，如 `original/pixel-dungeon`）。有问题时逐条打印，每条带着条目的键，退出码是 1，不写文件。这个核对只有 `generate` 做，别的命令不重复做。

发现下面的问题时照样写出清单，但退出码是 1，问题逐条打印：

- 有 Java 文件在索引里解析不出任何条目；
- 索引里有、钉住提交里没有的文件，或者钉住提交里有、索引里没有的 Java 文件；
- 索引里记的文件内容与钉住提交里的对不上。这说明索引过期了，要先同步 `pd.ignore/original` 的索引；
- `pd.ignore/` 下某个仓库不存在，或者它的 git 读不了；
- 清单自己前后对不上：某个匿名类不在任何条目里面，或者两个条目的 id 一样。

`ledger.json` 里有什么，见[「数据结构」](#数据结构)。

## 统计覆盖率

    pnpm run porting status [--json]

它读 `porting.ignore/ledger.json`，再读 `src/` 下每个源文件和测试文件开头的声明，把声明接到的条目标上状态，写出 `porting.ignore/coverage.json` 与 `porting.ignore/coverage.md`，并在终端打印汇总。加 `--json` 时把汇总以 JSON 打到 stdout（`summary` 是总数与比例，`byRepo` 是每个仓库和它下面的包，`counts` 是各类问题各有多少：接不上的引用、冲突、只有覆盖声明而没有对应声明的条目、没采信的行、错误），文字汇总改打到 stderr。

不带参数或者参数不对时打印用法，退出码是 2。

### 声明怎么写

声明是文件开头连续的注释里的两种行：

- 源文件写「对应」，写法见 [引用怎么写](../conventions/references.md)。例如：

  ```ts
  // 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready,actInteract)。
  ```

- 测试文件写「覆盖：」，见 [测试怎么写](../conventions/testing.md)。例如：

  ```ts
  // 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready,actInteract)。
  ```

status 认的规则：

- 去掉行首的 `//`、`*` 这些注释的装饰以后，以「对应」开头的行是源文件的声明，以「覆盖：」开头的行是测试文件的声明（冒号是全角或半角都行）。文件名以 `.test.ts` 或 `.test.tsx` 结尾的算测试文件。
- 一行可以写多个链接，用「、」分开。
- 链接带片段时，片段里的每一项选出它指到的条目。写名字，选出这个文件里所有同名的条目，重载和嵌套类型里的同名方法一起算；写 `名字:起-止`，选出行段落在它的起始行与结束行之间的那个重载；写 `L起-L止`，选出整个落在这段行号里的条目，一个都没有而这段行号整个在某个条目里面时（例如写的是某个方法中间的几行），选出包住它的最里面那个条目。
- 链接不带片段时，选出这个文件的全部条目。
- 反引号里的路径，以及后面跟着的「含 a()、b()」「第 N–M 行」，这种写法也认。
- 只有写在文件头里的才算。写在文件头之外的声明不采信，测试文件里的「对应」行和源文件里的「覆盖：」行也不采信；这些都列在 `coverage.md` 里，不算进度。

### 状态怎么定

- 每个条目的状态是未开始、已移植、已验证、排除之一。在某个源文件的「对应」里出现，是已移植；在某个测试文件的「覆盖：」里出现，是已验证；两种都有时算已验证；写在 [exclude.json](exclude.json) 里，是排除。排除优先于声明。
- 类的状态从它的方法推：方法一个都没开始，是未开始；做了一部分，是进行；全部已移植或已验证，是完成；全部已验证，是已验证。没有方法的类型直接用自己的状态，已移植算完成。被排除的方法不计入；类型自己在 exclude.json 里时是排除。嵌套在里面的类型的方法算那个类型自己的，不算外层类型的。
- 已移植的比例是（已移植 + 已验证）÷（类型 + 方法 − 排除），已验证的比例是已验证 ÷ 同样的分母。

### 什么时候退出码是 1

- 没有 `porting.ignore/ledger.json`，或者它的形状不对：先跑 generate。
- 清单里记的提交和 `upstream.lock.json` 钉住的不一样：清单过期了，重新跑 generate。
- `docs/porting/exclude.json` 缺失、不是合法的 JSON、形状不对，或者有一条没命中任何条目。形状不对包括写了不认识的字段，`repo`、`file`、`reason` 缺了或是空白的，`name` 写了却是空白的；报错里写着是第几条的哪个字段。
- 有接不上的声明：清单里没有这个文件；片段里的名字在这份清单里找不到条目；行号段里没有条目，或者只盖住了某个方法的一部分。最后这种情况这个方法不算进去，要把行号段拉全，或者改成写名字。类型被盖住一部分不报，因为类型的状态跟着它的方法走。
- 有条目只在测试文件的「覆盖：」里声明，没有任何源文件的「对应」声明。只凭「覆盖：」条目就算已验证，源文件漏了同一个方法时数字上看不出来，所以两份声明要对得上：在对应源文件开头的「对应」里补上它，或去掉测试里的这条。反过来不算错误：源文件声明了、测试没声明，是已移植、还没有验证。
- 被排除的条目又有声明。要么去掉声明，要么去掉排除。
- `src/` 下有源文件解析失败：这个文件头的声明不采信。

声明写在文件头之外不算错误，只是不采信。

## 查询

三条命令读生成好的清单与覆盖率，不改任何文件：

    pnpm run porting show <路径> [--json]
    pnpm run porting find <名字> [--limit <n>] [--json]
    pnpm run porting pending [--repo <仓库键>] [--pkg <路径前缀>] [--status 未开始|已移植] [--limit <n>] [--json]

三条命令都认 `--json`：带上它时 stdout 上只有 JSON，其余的说明打到 stderr。带值的选项写成 `--limit 5` 或 `--limit=5` 都行。`--limit` 是最多列几条，默认 50；没有列全时在 stderr 上说还有多少条。

- `show <路径>` 列出一个 Java 文件。路径是文件在上游仓库里的路径，如 `src/com/watabou/pixeldungeon/actors/hero/Hero.java`；前面可以带仓库键，如 `original/pixel-dungeon:com/watabou/noosa/Game.java`；[引用](../conventions/references.md)里链接的写法（`/pd.ignore/<仓库键>/<路径>`）也认。先写仓库与提交，再写行数和类型、方法、字段、常量、枚举常量、匿名类的计数，然后是条目列表：类型顶格，它里面的方法缩进，都带行号段，构造器写成「构造器」。`--json` 输出 `ledger.json` 里这个文件的对象，原样不动。
- `find <名字>` 按条目的名字找。先找名字完全一样的；一个都没有时，先写一行「没有精确匹配」，再列出名字包含它的条目。名字区分大小写；方法只写方法名，不带所属的类型。每条写仓库、文件、种类、名字、所属类型与行号段。`--json` 输出一个对象：`exact` 表示是不是精确匹配，`total` 是截断前的总数，`items` 的每一项有 `id`、`repo`、`file`、`kind`、`name`、`owner`、`startLine`、`endLine`。
- `pending` 列出待办，默认是状态为「未开始」的条目；`--status 已移植` 列出已移植但还没有验证的条目。已验证和排除的不算待办，`--status` 写这两个是参数不对。`--repo` 按仓库键限定仓库，`--pkg` 按文件路径的前缀限定目录，两者可以一起用。每条写仓库、文件、条目与状态。`--json` 输出一个对象：`total` 是截断前的总数，`items` 的每一项有 `id`、`repo`、`file`、`name`、`status`。没有符合条件的条目时写「没有符合条件的条目」，退出码是 0。

退出码：成功是 0；找不到文件或条目、读不了数据是 1；参数不对是 2，这时打印用法。读不了数据包括：文件缺失、不是合法的 JSON、形状不对、清单里记的提交和 `upstream.lock.json` 钉住的不一样。出错时 stderr 上会说明先跑哪条命令。`pending` 还要求 `coverage.json` 是按现在这份清单算的：两边记的提交不一样，或者覆盖率里有清单里没有的条目，也是 1，重新跑 `status`。

## 条目的 id

每个条目有一个不变的 id，写在 `ledger.json`、`coverage.json` 和排除的结果里：`<仓库键>:<仓库内路径>#<名字>`。方法再带 `@<起始行>`，同名的重载靠它区分；同一个文件里有同名的类型时，类型也带 `@<起始行>`。构造器的名字就是类名。方法的起始行从它的注解（例如 `@Override`）算起。确切的行号以 `ledger.json` 为准。

## 数据结构

数据结构见 [types.ts](../../scripts/lib/porting/types.ts)，每个字段都有注释。

`ledger.json` 与 `coverage.json` 是 `generate` 与 `status` 按那里的类型写出来的：生成数据的代码改了字段而没改 `types.ts`，`pnpm run typecheck` 会在构造数据的地方报出来；`types.ts` 里有类型或字段缺了注释，`pnpm test` 会报出来。读这两个文件的命令只在最上面几层核对形状（顶层的键，每个仓库的 `repo`、`commit`、`java`，覆盖率里每个条目的 `id` 与 `status`），形状不对时退出码是 1，并说明先重新跑哪条命令。

## 哪些不移植：exclude.json

[exclude.json](exclude.json) 是手写的、进版本库的文件，写明哪些条目不移植。它是一个数组，每一项是：

```json
[
  {
    "repo": "original/pixel-dungeon",
    "file": "src/com/watabou/pixeldungeon/actors/hero/Hero.java",
    "name": "preview",
    "reason": "只在安卓的预览界面里用，网页版没有这个界面"
  }
]
```

- `repo`：`upstream.lock.json` 里的仓库键。
- `file`：仓库里的路径，从仓库根算。
- `name`：条目的名字，可以省。省略时表示这个文件的全部条目；写上时，这个文件里所有同名的条目都排除，同名的重载不能只排除其中一个。
- `reason`：为什么不移植，不能是空白的。

每一条都必须至少命中一个清单条目，`reason` 也不能为空，否则 status 的退出码是 1。一条里只能有这四个字段：多出来的字段（多半是字段名写错了），或者 `repo`、`file`、`reason` 缺了、是空白的，或者 `name` 写了却是空白的，status 也是退出码是 1，输出里写着是第几条的哪个字段。排除的理由展开写在 [manual.md](manual.md) 的「排除理由」一节里。

## 哪些进版本库

- 进版本库的是脚本和手写的文档：[scripts/porting.ts](../../scripts/porting.ts)、`scripts/lib/porting/` 下的模块和测试、这份说明、[manual.md](manual.md) 和 [exclude.json](exclude.json)。
- 不进版本库的是生成物：仓库根 `porting.ignore/` 下的 `ledger.json`、`ledger.md`、`coverage.json`、`coverage.md`。`.gitignore` 里的 `*.ignore` 已经把这个目录忽略了，换机器后重新跑一遍 generate 就有了。

## 手工补充

数字统计不到的东西写在 [manual.md](manual.md) 里，分四节：排除的理由、数据表的差异记录、交互与流程的核对、行为的验证说明。边移植边补。
