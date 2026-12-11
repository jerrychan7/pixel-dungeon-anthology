// find 与 explore 共用的那一半：按关键词把小节筛出来，以及零命中时的诊断。
// 两条子命令的差别只在输出，筛选这一步逐字相同。

import { INDEX_SECTIONS } from './corpus.ts';
import type { Opts } from './cli.ts';
import { paint } from './display.ts';
import { type Doc, inOwnLines, type Section } from './sections.ts';

export interface Hit {
  readonly section: Section;
  /** 本节自己的文字里，这些词一共出现多少次。 */
  readonly count: number;
  readonly file: string;
}

/** 筛选与诊断用到的那几个开关。 */
export type SearchOpts = Pick<Opts, 're' | 'all'>;

/** 入参里的词变成正则：按词拆时逐字转义，`--re` 时拼成一整条。 */
function patternsOf(terms: readonly string[], o: SearchOpts): string[] {
  if (o.re) return [terms.join(' ')];
  return terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, (c) => `\\${c}`));
}

/** 每条正则在各段文字里出现几次；不看大小写。 */
function hitsOf(text: string, patterns: readonly string[]): number[] {
  return patterns.map((src) => (text.match(new RegExp(src, 'giu')) ?? []).length);
}

/**
 * 多个词按 AND：同一小节内每个词都出现才算命中。
 *
 * ⚠️ **必须排除父节，否则永远只返回 H1。** 父节的正文包含全部子节，命中数必然不低于
 * 任何一个子节 —— 只按命中数排序的话，`find 锚点 归一化` 给的是整份
 * `references.md#…`，而那正是「读整篇」，与本工具的目的相反。判据：一节若有后代也
 * 命中，就只留后代。
 *
 * ⚠️ **命中数只算本节自己的文字**（挖掉后代占的行）。否则父节的数字是子节的重复计数，
 * 排序会再一次偏向大节。
 *
 * ⚠️ **AND 判在整棵子树上，计数只算本节自己 —— 两者口径不同，所以要把计数为 0 的丢掉。**
 * 一份文档的 H1 跨度是整篇，几个词分散在几个互不相干的子节里也能让它通过 AND，而它
 * 自己那几行一个词都没有。这种「本文档某处提到过这几个词」的结果没有用：跨度是几百行，
 * 等于读整篇。丢的时候只从输出里丢，仍留在 `own` 里 —— 理由同下面那条注释。
 */
export function search(docs: readonly Doc[], terms: readonly string[], o: SearchOpts): Hit[] {
  const patterns = patternsOf(terms, o);
  const hits: Hit[] = [];
  for (const doc of docs) {
    const hitsIn = (text: string): number[] => hitsOf(text, patterns);
    /** 每个词都出现才算命中，返回总次数；缺任何一个词返回 null。 */
    const count = (text: string): number | null => {
      const each = hitsIn(text);
      return each.some((n) => n === 0) ? null : each.reduce((a, b) => a + b, 0);
    };
    /** 排序用的分数：本节自己的文字里这些词一共出现多少次，不要求每个词都在。 */
    const score = (text: string): number => hitsIn(text).reduce((a, b) => a + b, 0);
    const own = new Map<string, number>();
    for (const s of doc.sections) {
      const subtree = doc.lines.slice(s.line - 1, s.line - 1 + s.span);
      if (count(subtree.join('\n')) === null) continue;
      // 本节自己的文字 = 整棵子树挖掉后代各自占的行
      const mine = subtree.filter((_, i) => inOwnLines(doc, s, s.line + i));
      own.set(s.id, score(mine.join('\n')));
    }
    for (const s of doc.sections) {
      const mine = own.get(s.id);
      if (mine === undefined) continue;
      const deeper = doc.sections.some(
        (d) => own.has(d.id) && d.line > s.line && d.line < s.line + s.span,
      );
      if (deeper) continue; // 有更精确的后代，跳过本节
      // ⚠️ 下面两条都只从输出里丢，不动 `own`：从 `own` 里去掉的话它就不再压制自己的
      // 父节，H1 反而会重新冒出来 —— 那就是「读整篇」。
      if (mine === 0) continue; // 本节自己一个词都没有，命中全来自后代
      if (!o.all && INDEX_SECTIONS.has(s.id)) continue; // 只用来指路的小节
      hits.push({ section: s, count: mine, file: doc.file });
    }
  }
  return hits.sort((x, y) => y.count - x.count || x.section.span - y.section.span);
}

/**
 * 只由汉字组成的短词才试着拆 —— 拆 `pixel-dungeon` 这样的英文词没有意义，而长词的拆法太多。
 * 8 个字这个上限是给下面那个循环封顶用的：每试一种拆法都要全库扫一遍。
 */
const splittable = (term: string): boolean => /^[\u3400-\u4dbf\u4e00-\u9fff]{2,8}$/u.test(term);

/**
 * 零命中时的诊断 —— **`find` 最常见的落空不是「库里没写过」，而是词拆得不对。**
 *
 * 它按字面量 AND 匹配，而中文不分词：`锚点归一化` 要一个字不差地撞上，可库里那一节叫
 * 「标题锚点」⟹ 零命中。而零命中读起来像「这件事没人写过」，于是开工前那次查重给出
 * 假阴性 —— 与 `refs` 传裸文件名同一类错：**结论看上去没问题，所以没有任何东西会提示
 * 你问错了。**
 *
 * ⚠️ **说出口的拆法全部先跑一遍。** 猜一个印出来而它其实也零命中，只是把一次落空变成
 * 两次；这里报的每个数都是照那个入参重跑 `search` 得来的，与用户接着自己跑同一个数。
 */
export function noHitHint(
  cmd: 'find' | 'explore',
  terms: readonly string[],
  o: SearchOpts,
  docs: readonly Doc[],
): string[] {
  if (o.re)
    return [
      paint('gray', '--re 是整条正则去撞 —— 放松写法(`.{0,6}` 这类跨词窗口),或去掉 --re 改按词拆'),
    ];

  if (terms.length > 1) {
    const each = terms.map((t) => ({ t, n: search(docs, [t], o).length }));
    const dead = each.filter((e) => e.n === 0).map((e) => e.t);
    return [
      paint(
        'gray',
        `多词是 AND,逐个单独查:${each.map((e) => `${e.t} ${e.n} 节`).join(' · ')}。` +
          (dead.length > 0
            ? `零命中的那个(${dead.join(' ')})换近义词或拆开再试`
            : `都写过,只是没有一节同时提到 —— 分几次单独查${cmd === 'find' ? ',或用 explore 看各自的标题路径' : ''}`),
      ),
    ];
  }

  // 一个词都没有时无从拆，落到下面那句泛泛的提示。按码点拆字（Array.from），切点不会落在代理对中间
  const [term] = terms;
  const chars = term === undefined ? [] : Array.from(term);
  const splits: { pair: string[]; n: number }[] = [];
  if (term !== undefined && splittable(term))
    for (let i = 1; i < chars.length; i++) {
      const pair = [chars.slice(0, i).join(''), chars.slice(i).join('')];
      const n = search(docs, pair, o).length;
      if (n > 0) splits.push({ pair, n });
    }
  if (splits.length === 0)
    return [paint('gray', '按字面量匹配 —— 换个近义词,或拆成几个词(AND,不要求连着、不管顺序)')];
  return [
    paint('gray', '按字面量匹配,中文复合词常常这样落空 —— 拆开就有:'),
    ...splits
      .sort((a, b) => b.n - a.n)
      .slice(0, 3)
      .map(
        ({ pair, n }) => `    pnpm md-graph ${cmd} ${pair.join(' ')}${paint('gray', `  ${n} 节`)}`,
      ),
  ];
}
