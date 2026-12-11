// 子命令 refs：小节的入度与出度、上游源码位置的入度、全库排行，以及它们的 JSON 形状。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { SymbolNode } from '../refs/codegraph.ts';
import { DEFAULT_OPTS, type Context, type Opts } from './cli.ts';
import { openCorpus } from './corpus.ts';
import { cmdRefs } from './refs.ts';
import { type SymbolAnswer } from './source.ts';
import { NO_SYMBOLS } from './symbols.ts';

let root: string;
const write = (file: string, text: string): void => {
  const abs = join(root, file);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
};
const lines = (rows: readonly string[]): string => `${rows.join('\n')}\n`;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'mdg-refs-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

const NO_INDEX: SymbolAnswer = { nodes: undefined, problem: '没有 CodeGraph 索引' };
const ctxOf = (files: readonly string[], symbols = NO_SYMBOLS.lookup): Context => ({
  repoRoot: root,
  corpus: openCorpus(root, files),
  symbols,
});
const refs = (args: readonly string[], ctx: Context, o: Partial<Opts> = {}): unknown =>
  cmdRefs(args, { ...DEFAULT_OPTS, ...o }, ctx);
/** 上级小节的 id 与标题。 */
type Upper = readonly [id: string, title: string];
/**
 * JSON 里的小节对象，`target` 与 `refs[].from` 都是这个形状。`at` 是行号、跨度、层级；
 * 夹具里的标题最多两级，所以标题路径是上级标题加上自己。锚点默认与标题相同。
 */
const sec = (
  file: string,
  title: string,
  at: [number, number, number],
  upper: Upper | null,
  anchor: string = title,
) => {
  const [line, span, depth] = at;
  return {
    id: `${file}#${anchor}`,
    file,
    anchor,
    title,
    line,
    span,
    depth,
    parent: upper?.[0] ?? null,
    crumb: [...(upper === null ? [] : [upper[1]]), title],
  };
};

describe('小节的度数', () => {
  const FILES = ['docs/a.md', 'docs/b.md', 'docs/c.md', 'docs/d.md', 'docs/e.md', 'docs/f.md'];
  const A_TOP: Upper = ['docs/a.md#a', 'a'];
  let ctx: Context;

  beforeEach(() => {
    write(
      'docs/a.md',
      lines([
        '# a',
        '',
        '## 目标',
        '',
        '[同文档](#目标) 不算，[d](d.md) 算。',
        '',
        '## 别处',
        '',
        '见 [b](b.md#目标) 与 [c](c.md)。',
      ]),
    );
    write('docs/b.md', lines(['# b', '', '## 目标', '', '见 [a](a.md#目标)。']));
    write('docs/c.md', lines(['# C', '', '正文。', '', '## 末节']));
    write('docs/d.md', '只有正文，见 [a](a.md#目标)。\n');
    write(
      'docs/e.md',
      lines(['# e', '', '见 [配置](../../package.json) 与 [本仓](../src/app/a.ts)。']),
    );
    write(
      'docs/f.md',
      lines([
        '# f',
        '',
        '## 一',
        '',
        '见 [c](c.md#末节)。',
        '',
        '## 二',
        '',
        '见 [c](c.md#末节)。',
        '',
        '## 三',
        '',
        '见 [c](c.md#末节)。',
      ]),
    );
    ctx = ctxOf(FILES);
  });

  it('入度：精确指到本节的链接；同文档锚点与没有标题的文档里的链接不算', () => {
    expect(refs(['docs/a.md#目标'], ctx)).toBe(
      [
        'docs/a.md#目标 — 3 行起,跨 4 行',
        '入度 1(来自 1 份文档)',
        '',
        '精确指到本节(1)',
        'docs/b.md#目标:5',
        '  「见 [a]。」',
      ].join('\n'),
    );
  });

  it('只指到文件的链接落在目标文档的顶级标题上', () => {
    expect(refs(['docs/c.md'], ctx)).toBe(
      [
        'docs/c.md#c — 1 行起,跨 5 行',
        '入度 1(来自 1 份文档)',
        '',
        '只指到文件(落在顶级标题上)(1)',
        'docs/a.md#别处:9',
        '  「见 b 与 [c]。」',
      ].join('\n'),
    );
  });

  it('零命中', () => {
    expect(refs(['docs/a.md#别处'], ctx)).toBe(
      ['docs/a.md#别处 — 7 行起,跨 3 行', '入度 0(来自 0 份文档)', '', '没有文档引用这一节'].join(
        '\n',
      ),
    );
  });

  it('--limit 每组各限几条，总数照给', () => {
    expect(refs(['docs/c.md#末节'], ctx, { limit: 2 })).toBe(
      [
        'docs/c.md#末节 — 5 行起,跨 1 行',
        '入度 3(来自 1 份文档)',
        '',
        '精确指到本节(3)',
        'docs/f.md#一:5',
        '  「见 [c]。」',
        'docs/f.md#二:9',
        '  「见 [c]。」',
        '  …还有 1 处',
      ].join('\n'),
    );
  });

  it('--deg：出度按行归拢，一行一条摘录', () => {
    expect(refs(['docs/a.md#别处'], ctx, { deg: true })).toBe(
      [
        'docs/a.md#别处 — 7 行起,跨 3 行',
        '入度 0 · 出度 2 · 上游 0(来自 0 份文档)',
        '',
        '没有文档引用这一节',
        '',
        '这一节引用的文档(2)',
        // 出边的摘录只标本行第一条链接的位置
        ':9  「见 [b] 与 c。」',
        '  → docs/b.md#目标  「b」',
        '  → docs/c.md#c  「c」',
      ].join('\n'),
    );
  });

  it('本仓 src/ 与外链归「其他去处」那一组', () => {
    expect(refs(['docs/e.md'], ctx, { deg: true })).toBe(
      [
        'docs/e.md#e — 1 行起,跨 3 行',
        '入度 0 · 出度 0 · 上游 0(来自 0 份文档)',
        '',
        '没有文档引用这一节',
        '',
        '这一节引用的其他去处(我们的 src/ 与外链)(2)',
        ':3  「见 [配置] 与 本仓。」',
        '  → ../../package.json  「配置」',
        '  → ../src/app/a.ts  「本仓」',
      ].join('\n'),
    );
  });

  it('JSON：默认只带入度，--deg 三段都带', () => {
    const target = sec('docs/a.md', '目标', [3, 4, 2], A_TOP);
    const got = refs(['docs/a.md#目标'], ctx, { json: true });
    expect(got).toEqual({
      target,
      refs: [
        {
          from: sec('docs/b.md', '目标', [3, 3, 2], ['docs/b.md#b', 'b']),
          line: 5,
          snippet: '见 [a]。',
          exact: true,
        },
      ],
      total: 1,
    });

    // --limit 只裁 refs 那个数组，总数照给
    expect(refs(['docs/c.md#末节'], ctx, { json: true, limit: 2 })).toEqual({
      // 顶级标题写的是大写的 C，锚点归一化后是小写
      target: sec('docs/c.md', '末节', [5, 1, 2], ['docs/c.md#c', 'C']),
      refs: [
        {
          from: sec('docs/f.md', '一', [3, 4, 2], ['docs/f.md#f', 'f']),
          line: 5,
          snippet: '见 [c]。',
          exact: true,
        },
        {
          from: sec('docs/f.md', '二', [7, 4, 2], ['docs/f.md#f', 'f']),
          line: 9,
          snippet: '见 [c]。',
          exact: true,
        },
      ],
      total: 3,
    });

    const OUT = [
      { kind: 'section', line: 9, nth: 0, text: 'b', to: 'docs/b.md#目标' },
      { kind: 'doc', line: 9, nth: 1, text: 'c', to: 'docs/c.md#c' },
    ];
    // toEqual 要求键也完全一样：--deg 三段都在
    expect(refs(['docs/a.md#别处'], ctx, { deg: true, json: true })).toEqual({
      target: sec('docs/a.md', '别处', [7, 3, 2], A_TOP),
      refs: [],
      total: 0,
      out: OUT,
      outTotal: 2,
      source: [],
      sourceTotal: 0,
    });
  });

  it('JSON：点名 -o 时只带出度那一段', () => {
    const got = refs(['docs/a.md#别处'], ctx, { showOut: true, json: true });
    // toEqual 要求键也完全一样：没有入度与上游源码那两段
    expect(got).toEqual({
      target: sec('docs/a.md', '别处', [7, 3, 2], A_TOP),
      out: [
        { kind: 'section', line: 9, nth: 0, text: 'b', to: 'docs/b.md#目标' },
        { kind: 'doc', line: 9, nth: 1, text: 'c', to: 'docs/c.md#c' },
      ],
      outTotal: 2,
    });
  });

  it('id 写错时的提示', () => {
    expect(refs(['docs/none.md#x'], ctx)).toBe('读不到 docs/none.md');
    expect(refs(['docs/c.md#没有'], ctx)).toBe('docs/c.md 里没有 anchor 为 没有 的小节');
    expect(refs(['docs/d.md'], ctx)).toBe('docs/d.md 里一个标题都没有');
    // 锚点按 looseAnchor 再比一次：大小写不同也找得到
    expect(String(refs(['docs/c.md#C'], ctx)).startsWith('docs/c.md#c — 1 行起')).toBe(true);
  });

  it('入参不是恰好一个时报错', () => {
    expect(() => refs([], ctx)).toThrow('refs 要给且只给一个小节 id,或用 --top 看排行');
    expect(() => refs(['docs/a.md', 'docs/b.md'], ctx)).toThrow(
      'refs 要给且只给一个小节 id,或用 --top 看排行',
    );
  });
});

describe('上游源码位置的入度', () => {
  // A、D 是相对 pd.ignore/ 的路径；文档里的链接写成 /pd.ignore/ 加上它
  const A_UNDER = 'original/pixel-dungeon/src/A.java';
  const D_UNDER = 'original/pixel-dungeon/src/D.java';
  const NODES: readonly SymbolNode[] = [
    { kind: 'class', name: 'A', startLine: 1, endLine: 90, qualifiedName: 'com.x::A' },
    { kind: 'method', name: 'ready', startLine: 20, endLine: 40, qualifiedName: 'com.x::A::ready' },
    { kind: 'method', name: 'foo', startLine: 50, endLine: 60, qualifiedName: 'com.x::A::foo' },
  ];
  const INDEXED: SymbolAnswer = { nodes: NODES, problem: null };
  const symbols = (file: string): SymbolAnswer =>
    file === `pd.ignore/${A_UNDER}` ? INDEXED : NO_INDEX;
  let ctx: Context;

  beforeEach(() => {
    write(`pd.ignore/${A_UNDER}`, '');
    write(`pd.ignore/${D_UNDER}`, '');
    write('pd.ignore/other/D.java', '');
    write(
      'docs/research.md',
      lines([
        '# 调研',
        '',
        '## 一',
        '',
        `见 [A.java](/pd.ignore/${A_UNDER}#L30)。`,
        '',
        '## 二',
        '',
        `见 [A](/pd.ignore/${A_UNDER})。`,
        '',
        '## 三',
        '',
        `见 [A](/pd.ignore/${A_UNDER}#foo)。`,
        '',
        '## 四',
        '',
        `见 [D](/pd.ignore/${D_UNDER}#L5)。`,
      ]),
    );
    write('docs/README.md', lines(['# 文档', '', `- [A](/pd.ignore/${A_UNDER}#ready)`]));
    ctx = ctxOf(['docs/research.md', 'docs/README.md'], symbols);
  });

  it('带行号：归到方法，只有指到同一个方法的链接算命中', () => {
    expect(refs(['A.java#L30'], ctx)).toBe(
      [
        `${A_UNDER} · ready() — 20–40 行`,
        'com.x.A.ready(codegraph 确认了范围)',
        '1 处引用,来自 1 份文档',
        '',
        'docs/research.md#一:5',
        '  「见 [A.java]。」',
      ].join('\n'),
    );
    expect(refs(['A.java#L30'], ctx, { json: true })).toEqual({
      source: {
        file: A_UNDER,
        method: 'ready',
        qualified: 'com.x.A.ready',
        start: 20,
        end: 40,
      },
      refs: [{ id: 'docs/research.md#一', line: 5, sourceLine: 30 }],
      total: 1,
    });
  });

  it('给符号名：按名字归到方法', () => {
    expect(refs(['A.java#foo'], ctx)).toBe(
      [
        `${A_UNDER} · foo() — 50–60 行`,
        'com.x.A.foo(codegraph 确认了范围)',
        '1 处引用,来自 1 份文档',
        '',
        'docs/research.md#三:13',
        '  「见 [A]。」',
      ].join('\n'),
    );
  });

  it('裸文件名问的是文件级那一档，并提示本文件还有哪些方法被研究过', () => {
    expect(refs(['A.java'], ctx)).toBe(
      [
        `${A_UNDER} · — 文件级 —`,
        '入参没给行号,查的是文件级那一档',
        '1 处引用,来自 1 份文档',
        '',
        'docs/research.md#二:9  (只指到文件)',
        '  「见 [A]。」',
        '',
        '裸文件名只查得到文件级那一档 —— 本文件另有 2 个方法各自被研究过,带上 #行号 或 #方法名 精确到方法:',
        `  1 处  foo()    ${A_UNDER}#L50`,
        `  1 处  ready()  ${A_UNDER}#L20`,
      ].join('\n'),
    );
    expect(refs(['A.java'], ctx, { json: true })).toEqual({
      source: { file: A_UNDER, method: null, qualified: null, start: null, end: null },
      refs: [{ id: 'docs/research.md#二', line: 9, sourceLine: null }],
      total: 1,
      otherMethods: [
        { method: 'foo', start: 50, total: 1 },
        { method: 'ready', start: 20, total: 1 },
      ],
    });
  });

  it('行号落在方法体外也按文件级归拢，只指到文件的链接与它同档', () => {
    expect(refs(['A.java#L10'], ctx)).toBe(
      [
        `${A_UNDER} · — 文件级 —`,
        '落在方法体外(字段区 / 类头 / 数据表),按文件级归拢',
        '1 处引用,来自 1 份文档',
        '',
        'docs/research.md#二:9  (只指到文件)',
        '  「见 [A]。」',
      ].join('\n'),
    );
  });

  it('索引里没有这个名字的方法时照常给名字，零命中时如实说', () => {
    expect(refs(['A.java#nope'], ctx)).toBe(
      [
        `${A_UNDER} · nope()`,
        '索引里没有这个名字的方法 —— 方法名取自链接,范围无从确认',
        '0 处引用,来自 0 份文档',
        '',
        '没有文档研究过这一处',
      ].join('\n'),
    );
  });

  it('文件不在任何索引里时行号归不到方法，原因照实给', () => {
    // 这份文档链接的是 original 下那份 D.java，假索引只认 A.java
    expect(refs([`${D_UNDER}#L5`], ctx)).toBe(
      [
        `${D_UNDER} · — 文件级 —`,
        '没有 CodeGraph 索引 —— 行号归不到方法,按文件级归拢',
        '1 处引用,来自 1 份文档',
        '',
        'docs/research.md#四:17',
        '  「见 [D]。」',
      ].join('\n'),
    );
  });

  it('裸文件名不唯一、找不到文件、上游源码没下载', () => {
    expect(refs(['D.java'], ctx)).toBe(
      ['D.java 有 2 处同名,写清路径:', `  ${D_UNDER}`, '  other/D.java'].join('\n'),
    );
    expect(refs(['Nope.java'], ctx)).toBe('pd.ignore 下没有 Nope.java');
    // 上游仓库没下载到本地时 pd.ignore/ 根本不存在
    rmSync(join(root, 'pd.ignore'), { recursive: true, force: true });
    expect(refs(['Nope.java'], ctx)).toBe(
      '找不到上游源码:pd.ignore(上游仓库没下载到本地,重建办法见 README「目录」一节)',
    );
    expect(refs([], ctx, { top: true })).toBe(
      '找不到上游源码:pd.ignore(上游仓库没下载到本地,重建办法见 README「目录」一节)',
    );
  });

  it('--top：按引用它的文档份数排行，指路的文档默认不算，--all 才算', () => {
    expect(refs([], ctx, { top: true })).toBe(
      [
        '4 个源码节点被研究过',
        '份数  源码节点',
        `   1  ${A_UNDER} · — 文件级 —`,
        `   1  ${A_UNDER} · foo()`,
        `   1  ${A_UNDER} · ready()`,
        `   1  ${D_UNDER} · — 文件级 —`,
      ].join('\n'),
    );
    expect(refs([], ctx, { top: true, limit: 2 })).toBe(
      [
        '4 个源码节点被研究过(显示前 2)',
        '份数  源码节点',
        `   1  ${A_UNDER} · — 文件级 —`,
        `   1  ${A_UNDER} · foo()`,
      ].join('\n'),
    );
    expect(refs([], ctx, { top: true, all: true })).toBe(
      [
        '4 个源码节点被研究过',
        '份数  源码节点',
        `   2  ${A_UNDER} · ready()`,
        `   1  ${A_UNDER} · — 文件级 —`,
        `   1  ${A_UNDER} · foo()`,
        `   1  ${D_UNDER} · — 文件级 —`,
      ].join('\n'),
    );
    expect(refs([], ctx, { top: true, json: true })).toEqual({
      total: 4,
      top: [
        { node: `${A_UNDER} · — 文件级 —`, docs: 1 },
        { node: `${A_UNDER} · foo()`, docs: 1 },
        { node: `${A_UNDER} · ready()`, docs: 1 },
        { node: `${D_UNDER} · — 文件级 —`, docs: 1 },
      ],
    });
  });

  it('--top 没有源码链接时', () => {
    write('docs/plain.md', '# 平\n\n正文。\n');
    expect(refs([], ctxOf(['docs/plain.md']), { top: true })).toBe('没有文档引用过上游源码');
  });
});
