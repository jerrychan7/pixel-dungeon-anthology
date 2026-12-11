// 上游源码位置：位置串怎么拆、一行归到哪个方法或按文件级归拢，以及裸文件名怎么对到源码树里的路径。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { SymbolNode } from '../refs/codegraph.ts';
import {
  findSourceFile,
  isSourceFile,
  isSourceId,
  ownerLabel,
  ownerNote,
  ownerOf,
  parseSourceId,
  sourceKey,
  sourceNodeName,
  type SourcePos,
  type SymbolAnswer,
} from './source.ts';

const node = (
  kind: string,
  name: string,
  startLine: number,
  endLine: number,
  qualifiedName?: string,
): SymbolNode => ({ kind, name, startLine, endLine, qualifiedName });

const NODES: readonly SymbolNode[] = [
  node('class', 'A', 1, 90, 'com.x::A'),
  node('field', 'bar', 5, 5),
  node('method', 'ready', 20, 40, 'com.x::A::ready'),
  node('method', 'inner', 25, 28, 'com.x::A::B::inner'),
  node('method', 'foo', 50, 60, 'com.x::A::foo'),
  node('method', 'foo', 70, 80, 'com.x::A::B::foo'),
];
const INDEXED: SymbolAnswer = { nodes: NODES, problem: null };
const NONE: SymbolAnswer = { nodes: undefined, problem: '没有 CodeGraph 索引' };
const pos = (line: number | null, name: string | null = null): SourcePos => ({
  file: 'a/A.java',
  line,
  name,
});

describe('parseSourceId', () => {
  it('行号的两种写法', () => {
    expect(parseSourceId('a/A.java#L802')).toEqual({ file: 'a/A.java', line: 802, name: null });
    expect(parseSourceId('a/A.java#L412-L426')).toEqual({
      file: 'a/A.java',
      line: 412,
      name: null,
    });
    expect(parseSourceId('a/A.java:802')).toEqual({ file: 'a/A.java', line: 802, name: null });
    expect(parseSourceId('a/A.java:802-810')).toEqual({ file: 'a/A.java', line: 802, name: null });
  });

  it('只给文件，或给符号名、符号名带行段', () => {
    expect(parseSourceId('a/A.java')).toEqual({ file: 'a/A.java', line: null, name: null });
    expect(parseSourceId('a/A.java#ready')).toEqual({
      file: 'a/A.java',
      line: null,
      name: 'ready',
    });
    expect(parseSourceId('a/A.java#ready:466-470')).toEqual({
      file: 'a/A.java',
      line: 466,
      name: 'ready',
    });
    expect(parseSourceId('a/A.java#ready,actInteract')).toEqual({
      file: 'a/A.java',
      line: null,
      name: 'ready',
    });
  });
});

describe('isSourceId / isSourceFile', () => {
  it('.md 之外的都当源码位置', () => {
    expect(isSourceId('a/A.java')).toBe(true);
    expect(isSourceId('a/A.java#L1')).toBe(true);
    expect(isSourceId('a.md')).toBe(false);
    expect(isSourceId('a.md#x')).toBe(false);
  });

  it('只有 .java / .ts / .tsx 算源码文件', () => {
    expect(isSourceFile('a/A.java')).toBe(true);
    expect(isSourceFile('a/b.ts')).toBe(true);
    expect(isSourceFile('a/c.tsx')).toBe(true);
    expect(isSourceFile('a/d.cs')).toBe(false);
    expect(isSourceFile('a/A.java.bak')).toBe(false);
    expect(isSourceFile('a/dir/')).toBe(false);
    expect(isSourceFile('a.png')).toBe(false);
  });
});

describe('ownerOf', () => {
  it('行在方法里就归到那个方法，嵌套时取行段最小的', () => {
    expect(ownerOf(pos(30), INDEXED)).toEqual({
      name: 'ready',
      start: 20,
      end: 40,
      qualified: 'com.x.A.ready',
      why: null,
    });
    expect(ownerOf(pos(26), INDEXED)).toEqual({
      name: 'inner',
      start: 25,
      end: 28,
      qualified: 'com.x.A.B.inner',
      why: null,
    });
  });

  it('行落在方法体外按文件级归拢，没给行号也是', () => {
    expect(ownerOf(pos(10), INDEXED)).toEqual({
      name: null,
      start: null,
      end: null,
      qualified: null,
      why: 'outside',
    });
    expect(ownerOf(pos(null), INDEXED).why).toBe('no-line');
  });

  it('没有索引时按文件级归拢，原因是 no-index', () => {
    expect(ownerOf(pos(30), NONE)).toEqual({
      name: null,
      start: null,
      end: null,
      qualified: null,
      why: 'no-index',
    });
  });

  it('给了符号名：是方法就归到它，重载里按行号挑', () => {
    expect(ownerOf(pos(null, 'foo'), INDEXED)).toMatchObject({ start: 50, end: 60 });
    expect(ownerOf(pos(75, 'foo'), INDEXED)).toMatchObject({ start: 70, end: 80, name: 'foo' });
  });

  it('给了符号名，但它是类或字段：按文件级归拢', () => {
    expect(ownerOf(pos(null, 'bar'), INDEXED).why).toBe('outside');
    expect(ownerOf(pos(null, 'A'), INDEXED)).toMatchObject({ name: null, why: 'outside' });
  });

  it('索引里没有这个名字时只有名字，范围无从确认', () => {
    expect(ownerOf(pos(null, 'nope'), INDEXED)).toEqual({
      name: 'nope',
      start: null,
      end: null,
      qualified: null,
      why: null,
    });
    expect(ownerOf(pos(30, 'ready'), NONE)).toMatchObject({
      name: 'ready',
      why: null,
      start: null,
    });
  });
});

describe('归属的写法', () => {
  it('ownerLabel', () => {
    expect(ownerLabel(ownerOf(pos(30), INDEXED))).toBe('ready()');
    expect(ownerLabel(ownerOf(pos(null), INDEXED))).toBe('— 文件级 —');
  });

  it('ownerNote：归到方法给限定名，按文件级归拢给原因', () => {
    expect(ownerNote(ownerOf(pos(30), INDEXED), null)).toBe('com.x.A.ready(codegraph 确认了范围)');
    expect(ownerNote(ownerOf(pos(30, 'ready'), NONE), NONE.problem)).toBe(
      '没有 CodeGraph 索引 —— 方法名取自链接,范围无从确认',
    );
    expect(ownerNote(ownerOf(pos(null, 'nope'), INDEXED), null)).toBe(
      '索引里没有这个名字的方法 —— 方法名取自链接,范围无从确认',
    );
    expect(ownerNote(ownerOf(pos(null), INDEXED), null)).toBe('入参没给行号,查的是文件级那一档');
    expect(ownerNote(ownerOf(pos(10), INDEXED), null)).toBe(
      '落在方法体外(字段区 / 类头 / 数据表),按文件级归拢',
    );
    expect(ownerNote(ownerOf(pos(30), NONE), NONE.problem)).toBe(
      '没有 CodeGraph 索引 —— 行号归不到方法,按文件级归拢',
    );
  });

  it('sourceNodeName 与 sourceKey', () => {
    const ready = ownerOf(pos(30), INDEXED);
    expect(sourceNodeName('a/A.java', pos(30), ready)).toBe('a/A.java:30 · ready()');
    expect(sourceNodeName('a/A.java', pos(null), ready)).toBe('a/A.java · ready()');
    expect(sourceNodeName('a/A.java', pos(null), ownerOf(pos(null), INDEXED))).toBe('a/A.java');
    expect(sourceNodeName('a/A.java', pos(30), ownerOf(pos(30), NONE))).toBe('a/A.java:30');
    expect(sourceKey('a/A.java', ready)).toBe('a/A.java · ready()');
    expect(sourceKey('a/A.java', ownerOf(pos(null), INDEXED))).toBe('a/A.java · — 文件级 —');
  });
});

describe('findSourceFile', () => {
  let root: string;
  const touch = (file: string): void => {
    const abs = join(root, file);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, '');
  };

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'mdg-source-'));
    touch('original/pixel-dungeon/src/Hero.java');
    touch('other/Hero.java');
    touch('only/Bundle.java');
    touch('.codegraph/Hero.java');
    touch('node_modules/Hero.java');
  });

  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
  });

  it('写了路径就用它，裸文件名全树找，唯一的那个直接给', () => {
    expect(findSourceFile(root, 'original/pixel-dungeon/src/Hero.java')).toBe(
      'original/pixel-dungeon/src/Hero.java',
    );
    expect(findSourceFile(root, 'Bundle.java')).toBe('only/Bundle.java');
  });

  it('同名的不止一个时给全部，按路径排好；索引与依赖目录不算', () => {
    expect(findSourceFile(root, 'Hero.java')).toEqual([
      'original/pixel-dungeon/src/Hero.java',
      'other/Hero.java',
    ]);
    expect(findSourceFile(root, 'Nope.java')).toEqual([]);
  });
});
