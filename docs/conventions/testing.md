# 测试怎么写

- 用 Vitest。测试文件放在被测代码旁边，命名 `*.test.ts`；`src/**/*.test.ts` 与 `scripts/**/*.test.ts` 都会被执行。要查界面的位置、大小、遮挡、滚动条和换行的测试，写法见[界面测试](ui-testing.md)。
- 测试适应代码：不要为了测试给实现单独加导出或开口子。需要内部类型时从真实导出推导（例如 `Parameters<typeof apply>[0]`），或在测试里就地声明最小接口。
- 上一条有一个例外：规则代码把一局的状态放在类的静态字段里，测试之间要把它们设回初值，所以可以有一个只给测试用的统一重置函数 `resetLogic`，放在 `src/logic/testing/`，为它需要的重置可以给实现加导出。用法见[逻辑的测试](../architecture/logic-core.md#测试)。
- 逻辑的测试文件和 `src/logic/testing/` 可以 import `@platform`，用真的随机数和存档容器；`src/logic/` 下的其他文件不能。`src/logic/testing/` 只给测试用，测试以外的文件不能 import 它。这两条由 lint 检查。`src/ui/testing/` 同样只给测试用。
- 确认测试真的能发现错误：用 `pnpm run mutate` 逐条把实现改错，看测试会不会失败，用法见[移植一个单元的步骤](../operations/porting-a-unit.md#4-写测试)。它默认同时跑两条改法；运行中途源文件、测试文件或它们载入的文件被人改了，它会停下，改完要重跑。
- 看哪些移植过来的方法没有被任何测试执行：先跑 `pnpm run porting status`，再跑 `pnpm run untested`。它跑 `src/` 下在 Node 里执行的全部测试（不含界面测试），用 Node 自带的 V8 块覆盖量每个函数有没有执行、函数里哪些语句没执行，把状态是「已移植」的成员分类写到 `porting.ignore/untested.md`（可以在命令后面写别的输出路径），同名的 `.json` 是同一份数据。执行过不等于断言过：一个方法被测试执行到了，不说明它的结果错了测试会失败，写「覆盖：」仍然按下一条的标准判断。原版的成员按名字对到声明它的源文件里的函数上，改了名字的单列在「对不上」。
- 有三个统计，回答的问题不同：

  | 命令 | 回答什么 |
  |---|---|
  | `pnpm run coverage` | 我们的代码里哪些语句、分支、函数、行没有被任何测试执行到 |
  | `pnpm run porting status` | 原版的方法和属性里，哪些已经有测试文件写了覆盖声明 |
  | `pnpm run untested` | 已经移植过来、却没有被任何测试执行到的原版方法 |

  `coverage` 和 `untested` 量的是执行过没有。执行过不等于断言过：结果错了测试未必失败。

- `pnpm run coverage` 只跑 `src/` 下的测试并统计 `src/` 下的代码，没有被任何测试载入的文件按 0% 列出；测试文件、`src/logic/testing/` 和只声明类型的文件不计，名单在 `vite.config.ts` 的 `test.coverage`。终端里打印四项总比例，细节看 `coverage/index.html`（在 macOS 上 `open coverage/index.html`）：按目录点进文件，没执行到的语句和分支在源码上有底色标记，行号旁是执行次数。不设最低线，`pnpm test` 和推送钩子不做这项统计。
  - `src/ui` 和 `src/render` 里有要在浏览器里才能运行的代码（页面组件、WebGL2 画图等），多数测试在 Node 里跑，这些文件的比例低不说明逻辑部分缺测试。看 `src/logic`、`src/platform` 时按目录分开看，不要只看总数。
- 覆盖声明：移植代码的测试文件在文件开头写一行注释，声明它覆盖哪些 Java 方法和属性（属性指字段、常量、枚举常量，定义见[移植清单怎么写](../porting/README.md)），写法和源文件的「对应」注释相同（见 [references.md](references.md)）。例如：

  `// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready,actInteract)。`

  一行可以写多个链接，用「、」分隔；写到每个方法和每个属性，也就是指到具体的方法、字段、常量、枚举常量，不写整文件。写进 [exclude.json](../porting/exclude.json) 的条目不写，写了会报错。

  行首必须是「覆盖：」（冒号全角或半角都行），并且写在文件开头连续的注释里：`pnpm run porting status` 靠这一行统计哪些 Java 方法和属性已经有测试，规则见 [移植清单怎么写](../porting/README.md)。

  里面只写这个测试文件确实验证了的条目，也就是这个方法或属性的行为错了，文件里某条断言会失败。私有的字段和常量测试读不到，按同样的标准判断：它起的作用错了、某条断言会失败，就可以写。只把它改名不会让测试失败，这是正常的，验证的是行为，不是名字。只是被别的方法顺带用到、没有断言依赖的，不写。

- 「覆盖：」里写的每个条目，也要在对应源文件开头的「对应」里声明。只写在测试里的，`pnpm run porting status` 会列出来并退出 1。
- 覆盖只说明「这部分有测试」，不说明重写得和原版一样。重写得对不对，用三层验证：
  1. 单元测试：同一种子、同一输入，算出的状态、数值和事件符合从原版推出来的预期。
  2. 数据表逐项 diff：原版和重写版的怪物表、物品生成表等逐项比对。
  3. 人工或脚本通关。
