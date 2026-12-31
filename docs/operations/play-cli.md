# 在命令行里玩游戏

`pnpm run play` 不开浏览器玩一局，给 AI 试玩和复现问题用。画面不在这里验证：贴图、文字溢出、点击区域仍靠界面测试和截图。在浏览器页面上让 AI 玩见[让 AI 玩游戏或验证游戏](webmcp.md)，命令、停下条件和返回写法两边一样。

## 用法

```sh
pnpm run play new --file x.json --seed 3 --class WARRIOR
pnpm run play act x.json "explore" "attack a"
pnpm run play look x.json map --range all
pnpm run play debug x.json hp 5
```

- `new` 开一局并新建复现文件，文件已经在时不覆盖。`--seed` 不写时随机，打印在第一行；`--class` 默认 `WARRIOR`；`--lang` 默认 `en`。
- `act` 执行一到八条命令，写法和[页面上的 `act` 工具](webmcp.md#act下命令)一样。`rev` 由复现文件接续，不用写。
- `look` 只读。视图是 `status`（默认）、`map`、`nearest 种类`、`at X Y`、`bag`、`item 编号`；`map` 可以加 `--range`、`--steps`、`--only`。
- `debug` 布置场面：`hp N`、`give 物品类名 [数量]`、`spawn 怪物类名 X Y`、`depth 1-26`、`reveal`。类名不分大小写，例如 `PotionOfHealing`、`Rat`。
- 四个子命令都可以加 `--json`（输出结构化数据）和 `--lang`（只管这一次输出用的语言）。

代码在 [main.ts](../../scripts/play/main.ts) 和 [session.ts](../../scripts/play/session.ts)，调试命令在 [debug.ts](../../src/logic/debug.ts)。

## 复现文件

文件里是种子、职业、语言，和执行过的 `act`、`debug` 命令；每条另存一个执行完的局面摘要。`look` 不记。每次调用都从头开局、重放全部命令，再执行新的，所以把文件交给别人就能复现。

重放时某一条执行不了，或者结果和记下的摘要对不上，会报是第几条并停下，不给出局面。规则代码改过以后旧文件出现这种情况是正常的。

## 退出码

| 退出码 | 意思 |
|---|---|
| 0 | 正常做完，包括遇敌、探完这类中途停下 |
| 1 | 程序自己出错 |
| 2 | 命令写错，或者现在不能执行；复现文件没有改 |
| 3 | 重放的结果对不上；复现文件没有改 |
