// 用法的唯一一份文字。scripts/porting.ts 打印帮助、query.ts 报参数错误，都从这里取，
// 不会出现哪条命令的用法写在一处、另一处又写一遍而不一致。
//
// 排版约定：每条子命令占一行，说明另起一行，所有说明缩进 10 格；选项的说明对齐在第 26 列
// （`--status 未开始|已移植` 最长，按中文两列宽算）。改文字时别让说明折成两行。
import { GAMES } from './selection.ts';

export const USAGE: readonly string[] = [
  '移植清单：从钉住的 Java 源码列出全部可搬运项，再从我方源码与测试的文件头统计进度。',
  '',
  '用法：pnpm run porting generate',
  '          读钉住提交的文件树和索引，写本变体的 ledger.json 与 ledger.md。',
  '      pnpm run porting status [--json]',
  '          读清单与 src/ 下源文件、测试文件开头的声明，写覆盖率并打印汇总，互查已移植或已验证的条目有没有被 docs/research/<变体>/ 下的调研文档指到。',
  '      pnpm run porting show <路径> [--json]',
  '          列出一个 Java 文件里的类型、方法、字段、常量、枚举常量；路径前面可以带仓库键（<仓库键>:<路径>）。',
  '      pnpm run porting find <名字> [--limit <n>] [--json]',
  '          按名字找条目；没有精确匹配时列出名字包含它的条目。',
  '      pnpm run porting pending [--repo <仓库键>] [--pkg <路径前缀>] [--status 未开始|已移植] [--limit <n>] [--json]',
  '          列出还没有开始的条目（默认），或已移植但还没有测试的可测试方法。',
  '',
  '选项：',
  `  --variant <id>          五条命令都可指定变体：${GAMES.join('、')}。默认 original。`,
  '  --all                   选择全部移植变体，不能与 --variant 同用。gdx 只供参考。',
  '  --scope <范围>          按完整 Java 路径段、包名或文件名筛选。generate 只预览，status 只统计，不写清单和进度。',
  '  --json                  只用于 status、show、find、pending：结果以 JSON 打到 stdout，提示打到 stderr。',
  '  --limit <n>             只用于 find、pending：最多列几条，默认 50。',
  '  --repo <仓库键>         只用于 pending：按仓库键限定仓库。',
  '  --pkg <路径前缀>        只用于 pending：按 Java 文件路径的前缀限定目录。',
  '  --status 未开始|已移植  只用于 pending：要列出的状态，默认未开始；已验证和排除的条目不算待办。',
  '',
  '退出码：',
  '  0  成功。',
  '  1  有错误：找不到文件或条目；读不了数据（清单、覆盖率文件缺失或形状不对）；status 的汇总里有错误（清单过期、接不上的声明等），或者互查不通过（有已移植或已验证的条目没被调研文档指到、清单和索引对不上、算不了互查）。',
  '  2  用法不对：不认识的子命令或选项、缺参数、选项用在别的命令上。',
  '',
  '示例：',
  '  pnpm run porting generate',
  '  pnpm run porting generate --variant espd',
  '  pnpm run porting status --variant espd --scope actors/hero',
  '  pnpm run porting status --all --json',
  '  pnpm run porting status --json',
  '  pnpm run porting show src/com/watabou/pixeldungeon/actors/hero/Hero.java',
  '  pnpm run porting find ready --limit 5',
  '  pnpm run porting pending --repo original/pixel-dungeon --limit 10',
  '说明见 docs/porting/README.md。',
];
