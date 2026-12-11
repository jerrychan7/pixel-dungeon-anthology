// 边：链接目标归到哪一类、终点落在哪一节，以及一节自己那几行引出去的边。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { SymbolNode } from '../refs/codegraph.ts';
import { openCorpus } from './corpus.ts';
import { outEdges, resolveTarget, sameAnchor } from './edges.ts';
import { type Section, parseDoc, sectionByAnchor } from './sections.ts';
import type { SymbolAnswer } from './source.ts';
import { NO_SYMBOLS } from './symbols.ts';

let root: string;
const write = (file: string, text: string): void => {
  const abs = join(root, file);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
};

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'mdg-edges-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

const NODES: readonly SymbolNode[] = [
  { kind: 'class', name: 'A', startLine: 1, endLine: 90 },
  { kind: 'method', name: 'ready', startLine: 20, endLine: 40, qualifiedName: 'com.x::A::ready' },
];
const INDEXED: SymbolAnswer = { nodes: NODES, problem: null };
const symbols = (): SymbolAnswer => INDEXED;

describe('resolveTarget', () => {
  it('库内文档：带锚点的给出解码后的锚点，只指到文件的锚点为 null', () => {
    expect(resolveTarget('docs/a.md', '../README.md')).toEqual({
      kind: 'doc',
      file: 'README.md',
      anchor: null,
    });
    expect(resolveTarget('docs/a.md', 'b.md#%E6%A0%87%E9%A2%98')).toEqual({
      kind: 'doc',
      file: 'docs/b.md',
      anchor: '标题',
    });
    expect(resolveTarget('docs/a.md', 'b.md#')).toEqual({
      kind: 'doc',
      file: 'docs/b.md',
      anchor: null,
    });
  });

  it('指向所在文件的锚点链接不算边', () => {
    expect(resolveTarget('docs/a.md', '#本节')).toBeNull();
  });

  it('外链、协议相对地址与越出仓库的路径都归外部去处', () => {
    expect(resolveTarget('docs/a.md', 'https://example.com/x')).toEqual({
      kind: 'external',
      raw: 'https://example.com/x',
    });
    expect(resolveTarget('docs/a.md', 'mailto:a@b.c')).toEqual({
      kind: 'external',
      raw: 'mailto:a@b.c',
    });
    expect(resolveTarget('docs/a.md', '//cdn.example.com/x.js')).toEqual({
      kind: 'external',
      raw: '//cdn.example.com/x.js',
    });
    expect(resolveTarget('docs/a.md', '../../越出仓库.md')).toEqual({
      kind: 'external',
      raw: '../../越出仓库.md',
    });
  });

  it('pd.ignore/ 下的目标归上游源码，路径相对 pd.ignore/，行号与符号名取自片段', () => {
    expect(resolveTarget('docs/a.md', '/pd.ignore/original/pixel-dungeon/src/A.java#L30')).toEqual({
      kind: 'source',
      pos: { file: 'original/pixel-dungeon/src/A.java', line: 30, name: null },
    });
    expect(resolveTarget('docs/a.md', '../pd.ignore/original/x/A.java#foo')).toEqual({
      kind: 'source',
      pos: { file: 'original/x/A.java', line: null, name: 'foo' },
    });
  });

  it('其余目标里路径带 src/ 的算本仓代码，别的算外部去处', () => {
    expect(resolveTarget('docs/a.md', '../src/app/a.ts')).toEqual({
      kind: 'ours',
      raw: '../src/app/a.ts',
    });
    expect(resolveTarget('docs/a.md', '../package.json')).toEqual({
      kind: 'external',
      raw: '../package.json',
    });
  });
});

describe('outEdges', () => {
  const A = [
    '# 甲',
    '',
    '## 乙',
    '',
    '见 [b](b.md#丙) 与 [c](c.md) 和 [外](https://example.com)。',
    '',
    '### 丁',
    '',
    '[丁里的链接](b.md)。',
    '',
    '## 戊',
    '[松](b.md#丙-) [无](b.md#没有) [缺](nodocs.md) [空](d.md) [本地](../src/app/a.ts) [源](/pd.ignore/original/x/src/A.java#L30)',
    '',
  ].join('\n');
  const B = '# b\n\n## 丙\n\n正文\n';
  const C = '# c\n';
  const D = '只有正文，没有标题。\n';

  const open = (): ReturnType<typeof openCorpus> => {
    write('docs/a.md', A);
    write('docs/b.md', B);
    write('docs/c.md', C);
    write('docs/d.md', D);
    return openCorpus(root, ['docs/a.md', 'docs/b.md', 'docs/c.md', 'docs/d.md']);
  };
  const section = (id: string): Section => {
    const [file, anchor] = id.split('#');
    const doc = open().load(file ?? '') ?? null;
    const self = doc === null ? undefined : sectionByAnchor(doc, anchor ?? '');
    if (self === undefined) throw new Error(`夹具里没有小节 ${id}`);
    return self;
  };

  it('只算本节自己那几行，后代小节里的链接不算', () => {
    const corpus = open();
    const doc = corpus.load('docs/a.md');
    if (doc === null) throw new Error('读不到夹具 docs/a.md');
    const self = section('docs/a.md#乙');
    expect(outEdges(corpus, doc, self, symbols)).toEqual([
      { kind: 'section', line: 5, nth: 0, text: 'b', to: 'docs/b.md#丙' },
      { kind: 'doc', line: 5, nth: 1, text: 'c', to: 'docs/c.md#c' },
      { kind: 'external', line: 5, nth: 2, text: '外', to: 'https://example.com' },
    ]);
  });

  it('宽松命中的锚点、不存在的锚点、读不到的文档与没有标题的文档', () => {
    const corpus = open();
    const doc = corpus.load('docs/a.md');
    if (doc === null) throw new Error('读不到夹具 docs/a.md');
    const self = section('docs/a.md#戊');
    expect(outEdges(corpus, doc, self, symbols)).toEqual([
      { kind: 'section', line: 12, nth: 0, text: '松', to: 'docs/b.md#丙' },
      { kind: 'section', line: 12, nth: 1, text: '无', to: 'docs/b.md' },
      { kind: 'doc', line: 12, nth: 2, text: '缺', to: 'docs/nodocs.md' },
      { kind: 'doc', line: 12, nth: 3, text: '空', to: 'docs/d.md' },
      { kind: 'ours', line: 12, nth: 4, text: '本地', to: '../src/app/a.ts' },
      { kind: 'source', line: 12, nth: 5, text: '源', to: 'original/x/src/A.java:30 · ready()' },
    ]);
  });

  it('没有打开索引时上游源码的边按文件级归拢', () => {
    const corpus = open();
    const doc = corpus.load('docs/a.md');
    if (doc === null) throw new Error('读不到夹具 docs/a.md');
    const self = section('docs/a.md#戊');
    const last = outEdges(corpus, doc, self, NO_SYMBOLS.lookup).at(-1);
    expect(last).toEqual({
      kind: 'source',
      line: 12,
      nth: 5,
      text: '源',
      to: 'original/x/src/A.java:30',
    });
  });
});

describe('sameAnchor', () => {
  const doc = parseDoc('docs/x.md', '/repo/docs/x.md', '# 上\n\n## 目标\n');
  const self = sectionByAnchor(doc, '目标');
  if (self === undefined) throw new Error('夹具里没有小节 docs/x.md#目标');

  it('精确相同，或去掉标点后相同，都算同一节；只指到文件的不算', () => {
    expect(sameAnchor('目标', self)).toBe(true);
    expect(sameAnchor('目标-', self)).toBe(true);
    expect(sameAnchor(null, self)).toBe(false);
    expect(sameAnchor('别的', self)).toBe(false);
  });
});
