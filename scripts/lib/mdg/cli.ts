// 命令行的那层契约：一份帮助，一个选项类型，以及把命令行参数读成选项。三者讲的是同一件
// 事 —— 帮助里写着的每个开关，在 `Opts` 里各占一个字段。
//
// 帮助文本照参考实现（stardew.edit 的 md-graph）逐段复刻，只换了示例与本仓的排除名单：
// 帮助每调一次就进一次上下文，五条命令共用这一份，摸清工具只需调一次。

import { type Corpus } from './corpus.ts';
import type { SymbolLookup } from './source.ts';

/**
 * ⚠️ **一份帮助全给完，不按子命令拆。**
 *
 * 拆开的话摸清每条命令都要调一次 `--help`，而工具结果会留在上下文里、之后每轮都跟着
 * 重发 —— 分开调的字节是一次的好几倍。一次给完加起来的字节更少，也省掉那几次往返。
 *
 * 相应地这里只留**判据与用法**，理由都在各函数的注释里（为什么要排除父节见 `search`，
 * 为什么 refs 要走 looseAnchor 见 sections）。帮助每调一次就进一次上下文，写长了适得其反。
 */
export const HELP = `用法:pnpm md-graph <子命令> [参数] [选项]

以小节为单位,不是以文件为单位;小节 id 形如 docs/conventions/references.md#标题锚点。
默认只给位置(从第几行起、共几行),不给正文 —— 拿到位置自己去读那几行即可。
要本工具直接给出正文,用 section 或 explore --text。

outline [路径…]    列出小节的行号、跨度、标题。不给路径扫全库,给目录则递归
  -d, --depth N    只列到第 N 级标题(跨度仍按全部层级算);0 = 每份只给一行汇总
  -D, --dir-depth N  目录递归几层(同 find -maxdepth);1 = 只扫起点当层,不进子目录
  跨度 = 标题行到下一个同级或更上级标题的前一行,含标题行、含子节;末节算到文件末行
  -a, --anchor     多给一列 #anchor,拼上抬头那个文件路径就是 refs / section 的入参
                   代价是全库那张图字节翻倍(中文标题的 anchor 就是标题再写一遍)
  -d 管标题层级,-D 管目录层数,互不影响
    pnpm md-graph outline docs/conventions -d 2 -a
    pnpm md-graph outline -d 2        全库所有小节,量很大,先想清楚要不要
    pnpm md-graph outline docs -D 1 -d 0   只看 docs/ 当层有哪些文档

find <词…>         关键词 → 命中的小节:命中次数、行号、跨度、标题、id
  --re             把参数拼成一条正则,不按词拆分
  多个词按 AND:同一节内都出现即算,不要求连着、不管顺序。中文按词序常查不到 ——
  \`grep 锚点归一化\` 在本库 0 命中,而有一节叫「标题锚点」,拆两个词就找得到
  一节若有后代也命中则只留后代,命中数只算本节自己的文字 —— 否则父节永远排第一
    pnpm md-graph find 锚点 归一化
    pnpm md-graph find --re 'Hero.{0,6}ready'

section <id…>      按 id 取正文,每行是「行号 + tab + 原文」
  抬头给出从顶级标题到本节的标题路径。跨度含子节,给 H1 就是整篇
  可一次给多个 id,少几次往返
    pnpm md-graph section 'docs/conventions/references.md#标题锚点'

refs <小节id | 上游源码位置>   这个节点的度数。默认只给入度
  -i, --in         入度:谁引用了它。分两组(精确指到本节 / 只指到文件)
  -o, --out        出度:它引用了哪些文档小节
  -s, --src        它引用了上游源码的哪些位置,按方法归拢
      --deg        三段全给
      --top        换成全库排行:哪些源码节点被最多文档研究过(不要入参)
  出度只算本节自己那几行,挖掉后代占的行 —— 否则一个 H1 的出度就是整篇的
  出边按行归拢、一行一条摘录:它们全来自本节,逐条印会把同一句话印好几遍
  入参给源码位置时只有入度(源码自己的调用边归 codegraph):行号写 #L802 或 :802,
  按方法归拢、方法体外算文件级,同名文件会让你写全路径
  本仓上游的八个仓库里同名文件很多(七个游戏各有自己的 Hero.java),裸文件名多半要换成
  pd.ignore/ 之后的那一段,也就是链接里 /pd.ignore/ 后面那一截
  摘录是截断的 —— 本库不硬折行,一段就是一行。热点入度大,用 -n 控量
    pnpm md-graph refs 'docs/roadmap.md#还没定'
    pnpm md-graph refs 'docs/roadmap.md#还没定' --deg
    pnpm md-graph refs 'original/PD-classes/com/watabou/noosa/Game.java'

explore <词…>      find 的结果(--re 同样认),外加从顶级标题到本节的标题路径
  --text           带上正文,每行是「行号 + tab + 原文」
  --text 只在命中散在多份文档时划算:一次取回全部,比逐份打开少几次往返 —— 字节不会变少
    pnpm md-graph explore 锚点 归一化 --text -n 3

通用
  -n, --limit N    最多给几条(refs 是每组);默认 10
      --all        把只用来指路的小节也算进来(默认排除:docs/README.md#文档)
  -D 也会缩小 find / refs / explore 扫描的范围,不只作用于 outline
      --json       输出 JSON,同样受 -d / -n 约束
  -h, --help       本帮助,五条命令共用这一份`;

export interface Opts {
  /** outline 列到第几级标题，0 到 6;0 是每份文档只给一行汇总。 */
  readonly depth: number;
  /** 目录递归几层；默认不限（正无穷）。 */
  readonly dirDepth: number;
  /** 每组最多给几条。 */
  readonly limit: number;
  readonly re: boolean;
  readonly text: boolean;
  readonly anchor: boolean;
  readonly deg: boolean;
  readonly top: boolean;
  readonly showIn: boolean;
  readonly showOut: boolean;
  readonly showSrc: boolean;
  readonly all: boolean;
  readonly json: boolean;
}

export const DEFAULT_OPTS: Opts = {
  depth: 6,
  dirDepth: Number.POSITIVE_INFINITY,
  limit: 10,
  re: false,
  text: false,
  anchor: false,
  deg: false,
  top: false,
  showIn: false,
  showOut: false,
  showSrc: false,
  all: false,
  json: false,
};

/** 解析结果：`rest` 是去掉选项之后的位置参数，第一个是子命令名。 */
export interface Parsed {
  readonly opts: Opts;
  readonly rest: string[];
}

type Writable<T> = { -readonly [K in keyof T]: T[K] };

/** 带值的选项：写法 → `Opts` 的字段。 */
const VALUE_OPTS: Record<string, 'depth' | 'dirDepth' | 'limit'> = {
  '-d': 'depth',
  '--depth': 'depth',
  '-D': 'dirDepth',
  '--dir-depth': 'dirDepth',
  '-n': 'limit',
  '--limit': 'limit',
};

/** 只收开关的那些字段：带值的字段（depth 等）不在这里，它们要走 VALUE_OPTS。 */
type FlagKey = { [K in keyof Opts]: Opts[K] extends boolean ? K : never }[keyof Opts];

/** 不带值的开关：出现即打开。 */
const FLAG_OPTS: Record<string, FlagKey> = {
  '--re': 're',
  '--text': 'text',
  '-a': 'anchor',
  '--anchor': 'anchor',
  '--deg': 'deg',
  '--top': 'top',
  '-i': 'showIn',
  '--in': 'showIn',
  '-o': 'showOut',
  '--out': 'showOut',
  '-s': 'showSrc',
  '--src': 'showSrc',
  '--all': 'all',
  '--json': 'json',
};

/**
 * 读命令行参数。`--help` 在任何位置都接住，所以这里只管把开关读进来，校验另算。
 * 遇到不认识的选项返回它，由入口连同帮助一起印出来。
 */
export function parseArgs(argv: readonly string[]): Parsed | string {
  const opts: Writable<Opts> = { ...DEFAULT_OPTS };
  const rest: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === undefined) break; // i < argv.length，取得到
    const value = VALUE_OPTS[a];
    if (value !== undefined) {
      opts[value] = Number(argv[++i]); // 没给值时是 NaN，由 validate 报出来
      continue;
    }
    const flag = FLAG_OPTS[a];
    if (flag !== undefined) {
      opts[flag] = true;
      continue;
    }
    if (a === '-h' || a === '--help') continue; // 帮助由入口接住：带上它就不再校验选项
    if (a.startsWith('-')) return a;
    rest.push(a);
  }
  return { opts, rest };
}

/** 取值不对时返回一句话，入口原样印出；都对返回 null。 */
export function validate(opts: Opts): string | null {
  if (!Number.isInteger(opts.depth) || opts.depth < 0 || opts.depth > 6)
    return '--depth 取 0..6(0 = 每份文档只给一行汇总)';
  if (!Number.isInteger(opts.limit) || opts.limit < 1) return '--limit 取正整数';
  // -D 默认是 Infinity（不限层），所以只在给了值时才校验成正整数。
  if (
    opts.dirDepth !== Number.POSITIVE_INFINITY &&
    (!Number.isInteger(opts.dirDepth) || opts.dirDepth < 1)
  )
    return '--dir-depth 取正整数(1 = 只扫起点当层,不进子目录)';
  return null;
}

/**
 * 一条子命令运行时用到的东西，由入口备好：语料（已按 -D 过滤）与查上游源码节点的函数。
 * 子命令都是同步函数，而打开 CodeGraph 索引是异步的，所以索引在入口一次打开，再把查节点的
 * 函数传进来。测试里自己拼一份。
 */
export interface Context {
  /** 仓库根，路径参数展开后换成相对仓库根的路径要用。 */
  readonly repoRoot: string;
  readonly corpus: Corpus;
  readonly symbols: SymbolLookup;
}
