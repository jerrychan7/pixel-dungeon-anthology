// 文档小节图 —— `pnpm md-graph <子命令>`。
//
// ─── 这是什么 ──────────────────────────────────────────────────────────────
// 把 docs/ 当成一张图：**节点是小节，不是文件**；边是文档之间的引用。用途只有一个 ——
// 让读文档从「整篇 Read」变成「先查坐标，再定点 Read」。
//
// 一份文档的 outline 比它的正文小一到两个数量级，全库的 outline 加起来也仍远小于
// 全库正文 —— 先读 outline 定位、再按行号只读那一节，省下的就是这个差。
//
// ⚠️ **默认只给坐标，不给正文。** `行` 与 `跨度` 直接就是 Read 的 `offset` 与 `limit`;
// 有 Read 的时候缺的从来不是读的能力，是「该从哪读到哪」这两个数。
//
// 正文只在点名要时才给（`section`、`explore --text`）—— 那两条是给**没有 Read 工具的
// harness** 留的出口，不是给有 Read 的场合用的捷径：同样的字节，多绕一层没有收益。
//
// ─── 和 `pnpm run refs` 的关系 ─────────────────────────────────────────────
// 本工具照 stardew.edit 的 md-graph 复刻，命令、选项、输出格式都与它相同（差别逐条写在
// scripts/lib/mdg 各文件的头注里）。`pnpm run refs` 是**核对**：按
// docs/conventions/references.md 检查每条引用合不合法，退出码 1 表示有错；本工具是**查询**,
// 不核对、不报错，退出码 0 只表示查询正常结束，没查到也是 0。两边共用同一份解析
// （scripts/lib/refs/ 下的 markdown.ts、links.ts、scan.ts、codegraph.ts），所以本工具给出的
// 小节 id、锚点和链接去向，就是核对时看到的那一份。
//
// ─── 为什么节点是小节 ──────────────────────────────────────────────────────
// 本仓的 .md 链接允许带标题锚点（写法见 docs/conventions/references.md「标题锚点」），
// 带锚点的链接，终点本来就是小节。按文件建节点会把它们降级成「指向整份文档」，
// 而带锚点恰恰是为了只指其中一节 —— 精度从一节掉到整份，要读的量也就回到了整份。
//
// 文件不是节点，是命名空间：它给小节 id 当前缀（`文件路径#anchor`），不承载任何边。
// 其余只指到文件的链接，终点落在该文件的顶级标题上，并在 `refs` 里单独分组
// 标出来 —— 不假装它们是小节级的。
//
// ─── 刻意不做 ──────────────────────────────────────────────────────────────
//   ✗ 语义检索 / 向量嵌入 —— 要的是精确定位不是相似度，而它会引入模型依赖与一份会腐败的索引
//   ✗ 传递闭包 / 相关推荐 —— 链接边不可传递（A 链 B 不代表读 A 必须读 B），推出来的不可信
//   ✗ 摘要或任何生成      —— 生成的摘要会漂移，与「文档只表达正确性」冲突
//   ✗ 正确性校验          —— 那是 `pnpm run refs` 的事；本工具退出码只表示查询有没有正常结束
//   ✗ 常驻索引产物        —— 全库现算快到不值得缓存，加一份要 --check 维护新鲜度的产物只是又一处会腐败的东西
//   ✗ 碰 src/             —— 那边有 codegraph
//
// ⚠️ **anchor 算法来自 scripts/lib/refs/markdown.ts，与 `pnpm run refs` 是同一份实现。**
// 两处各写一份的话，任何一处的标点处理差一个字符，边就静默连不上 —— 这种错不会报，
// 只会让 `refs` 少给结果。
//
// ─── 文件分布 ──────────────────────────────────────────────────────────────
// 本文件只留头注、参数解析与分发。子命令一份一个，共用的都在同目录 ——
// 想知道某条命令怎么走，打开同名那份就够，不必先认全公共件。
//
//   outline / find / explore / section / refs   五条子命令各一份
//
//   cli           帮助文本、选项类型与参数解析
//   corpus        语料：哪些 .md 算数、怎么读进来
//   display       上色、按显示宽度对齐与截断、把一行正文压成一句摘录
//   node          从一个 id 找到那一节，以及取它的正文
//   search        find 与 explore 共用的筛选与零命中诊断
//   edges         链接目标 → 小节 id 或源码位置、一节引出去的边
//   sections      小节的模型与锚点
//   source        上游源码那一类节点：从一个位置串定位到文件与方法
//   source-refs   那些位置的入度，以及 --top 的全库排行
//   symbols       打开 pd.ignore/ 下各仓库的 CodeGraph 索引
//
// **`refs` 的两类入参分住两处** —— 小节 id 那一半在 `refs.ts`，上游源码位置那一半
// 在 `source-refs.ts`，`cmdRefs` 开头按 `isSourceId` 分流。

import { repoRootOf } from './lib/refs/lock.ts';
import { cmdExplore } from './lib/mdg/explore.ts';
import { cmdFind } from './lib/mdg/find.ts';
import { cmdOutline } from './lib/mdg/outline.ts';
import { cmdRefs } from './lib/mdg/refs.ts';
import { cmdSection } from './lib/mdg/section.ts';
import { HELP, parseArgs, validate, type Context, type Opts } from './lib/mdg/cli.ts';
import { corpusFiles, openCorpus } from './lib/mdg/corpus.ts';
import { setColor } from './lib/mdg/display.ts';
import { NO_SYMBOLS, openSymbols } from './lib/mdg/symbols.ts';

/** 分发到子命令。**入参该不该给、给几个由子命令自己判** —— 这里只认命令名。 */
async function run(cmd: string, args: readonly string[], o: Opts): Promise<unknown> {
  const repoRoot = repoRootOf(process.cwd());
  // 只有 refs 要把上游源码的行号归到方法，才打开各仓库的 CodeGraph 索引；其余子命令不开。
  const symbols = cmd === 'refs' ? await openSymbols(repoRoot) : NO_SYMBOLS;
  try {
    // outline 给了路径就只看那些路径（由它自己展开目录），不必再装默认语料。
    const own = cmd === 'outline' && args.length > 0;
    const ctx: Context = {
      repoRoot,
      corpus: openCorpus(repoRoot, own ? [] : corpusFiles(repoRoot, o.dirDepth)),
      symbols: symbols.lookup,
    };
    switch (cmd) {
      case 'outline':
        return cmdOutline(args, o, ctx);
      case 'find':
        return cmdFind(args, o, ctx);
      case 'section':
        return cmdSection(args, o, ctx);
      case 'refs':
        return cmdRefs(args, o, ctx);
      case 'explore':
        return cmdExplore(args, o, ctx);
      default:
        throw new Error(`未知子命令 ${cmd}`);
    }
  } finally {
    symbols.close();
  }
}

async function main(): Promise<number> {
  // pnpm run md-graph -- outline -d 2 会把 `--` 原样传过来，先去掉，与 scripts/check-refs.ts 一样。
  const argv = process.argv.slice(2);
  while (argv[0] === '--') argv.shift();
  if (argv.length === 0) {
    console.log(HELP);
    return 1;
  }
  const parsed = parseArgs(argv);
  if (typeof parsed === 'string') {
    console.error(`未知选项 ${parsed}\n\n${HELP}`);
    return 1;
  }
  // `--help` 在任何位置都接住 —— 带上它就不再校验选项与子命令，直接给帮助。
  if (argv.includes('-h') || argv.includes('--help')) {
    console.log(HELP);
    return 0;
  }
  const { opts, rest } = parsed;
  const bad = validate(opts);
  if (bad !== null) {
    console.error(bad);
    return 1;
  }
  setColor(Boolean(process.stdout.isTTY) && !opts.json);
  const [cmd, ...args] = rest;
  // 抛出来的错由这里接住，连同帮助一起印，退出码 1。
  try {
    const result = await run(cmd ?? '', args, opts);
    // json 不缩进 —— 这份输出的读者是管道和程序，不靠留白断行。
    // 真要省字节该读的是文本表：同样的结果，json 比它贵好几倍，贵在花括号、引号和
    // 每条都重来一遍的字段名。
    console.log(opts.json ? JSON.stringify(result) : String(result));
    return 0;
  } catch (error) {
    console.error(`${error instanceof Error ? error.message : String(error)}\n\n${HELP}`);
    return 1;
  }
}

try {
  process.exitCode = await main();
} catch (error) {
  // 走到这里的只有脚本自己的错（例如取不到 Git 的顶层目录），与 check-refs.ts 一样退出码 2。
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 2;
}
