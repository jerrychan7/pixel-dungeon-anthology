# 测试怎么写

- 用 Vitest。测试文件放在被测代码旁边，命名 `*.test.ts`；`src/**/*.test.ts` 与 `scripts/**/*.test.ts` 都会被执行。
- 测试适应代码：不要为了测试给实现单独加导出或开口子。需要内部类型时从真实导出推导（例如 `Parameters<typeof apply>[0]`），或在测试里就地声明最小接口。
- 覆盖声明：移植代码的测试文件在文件开头写一行注释，声明它覆盖哪些 Java 方法和属性（属性指字段、常量、枚举常量，定义见[移植清单怎么写](../porting/README.md)），写法和源文件的「对应」注释相同（见 [references.md](references.md)）。例如：

  `// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready,actInteract)。`

  一行可以写多个链接，用「、」分隔；写到每个方法和每个属性，也就是指到具体的方法、字段、常量、枚举常量，不写整文件。写进 [exclude.json](../porting/exclude.json) 的条目不写，写了会报错。

  行首必须是「覆盖：」（冒号全角或半角都行），并且写在文件开头连续的注释里：`pnpm run porting status` 靠这一行统计哪些 Java 方法和属性已经有测试，规则见 [移植清单怎么写](../porting/README.md)。
- 「覆盖：」里写的每个条目，也要在对应源文件开头的「对应」里声明。只写在测试里的，`pnpm run porting status` 会列出来并退出 1。
- 覆盖只说明「这部分有测试」，不说明重写得和原版一样。重写得对不对，用三层验证：
  1. 单元测试：同一种子、同一输入，算出的状态、数值和事件符合从原版推出来的预期。
  2. 数据表逐项 diff：原版和重写版的怪物表、物品生成表等逐项比对。
  3. 人工或脚本通关。
