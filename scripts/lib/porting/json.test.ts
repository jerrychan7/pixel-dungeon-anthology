// 手写的 exclude.json 先当成 unknown 读进来：字段写错的条目把问题一次列全，别的条目照常交出去。
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { parseExclude, readJson } from './json.ts';

describe('parseExclude：exclude.json 的形状', () => {
  const entry = {
    repo: 'original/pixel-dungeon',
    file: 'src/com/watabou/pixeldungeon/actors/hero/Hero.java',
    name: 'preview',
    reason: '只在预览界面用',
  };

  it('写名字的条目原样解析', () => {
    expect(parseExclude([entry])).toEqual({ value: [entry], errors: [] });
  });

  it('lines 写成「起-止」，并且要和 name 一起写', () => {
    const { name: _name, ...whole } = entry;
    const parsed = parseExclude([
      { ...entry, lines: '12-34' },
      { ...entry, lines: 'L12-L34' },
      { ...entry, lines: 12 },
      { ...whole, lines: '12-34' },
    ]);
    expect(parsed.errors).toEqual([
      '第 2 条的 lines 应该写成「起-止」，例如 12-34，现在是「L12-L34」',
      '第 3 条的 lines 应该是非空的字符串，现在是12',
      '第 4 条写了 lines，就要同时写 name',
    ]);
    expect(parsed.value[0]).toEqual({ ...entry, lines: '12-34' });
  });

  it('不写名字表示整个文件', () => {
    const { repo, file, reason } = entry;
    const parsed = parseExclude([{ repo, file, reason }]);
    expect(parsed.errors).toEqual([]);
    expect(parsed.value).toEqual([{ repo, file, reason }]);
    expect(parsed.value[0]?.name).toBeUndefined();
  });

  it('不是数组、条目不是对象', () => {
    expect(parseExclude({ repo: 'x' })).toEqual({
      value: [],
      errors: ['排除清单 应该是数组，现在是对象'],
    });
    expect(parseExclude(['x'])).toEqual({
      value: [{ repo: '', file: '', name: undefined, reason: '' }],
      errors: ['第 1 条 应该是对象，现在是「x」'],
    });
  });

  it('缺 reason、reason 是空白、缺 repo、name 不是字符串都记下来', () => {
    const parsed = parseExclude([
      { repo: entry.repo, file: entry.file },
      { repo: entry.repo, file: entry.file, reason: '  ' },
      { file: entry.file, reason: entry.reason },
      { repo: entry.repo, file: entry.file, name: 7, reason: entry.reason },
      { repo: entry.repo, file: entry.file, name: '', reason: entry.reason },
    ]);
    expect(parsed.errors).toEqual([
      '第 1 条的 reason 应该是非空的字符串，现在是缺的',
      '第 2 条的 reason 应该是非空的字符串，现在是只有空白的字符串',
      '第 3 条的 repo 应该是非空的字符串，现在是缺的',
      '第 4 条的 name 应该是非空的字符串，现在是7',
      '第 5 条的 name 应该是非空的字符串，现在是空字符串',
    ]);
  });

  it('有不认识的字段时报出是第几条、字段叫什么', () => {
    // 字段名写错时，这条排除要么不生效，要么少了原因，所以不能悄悄放过。
    const { repo, file } = entry;
    const parsed = parseExclude([
      { repo, file, pattern: 'Hero', reason: 'x' },
      { repo, file, name: 'ready', kind: 'method', reason: 'y' },
      entry,
    ]);
    expect(parsed.errors).toEqual([
      '第 1 条 有不认识的字段 pattern，只认 repo、file、name、lines、reason',
      '第 2 条 有不认识的字段 kind，只认 repo、file、name、lines、reason',
    ]);
    // 形状对的那一条照常交出去。
    expect(parsed.value[2]).toEqual(entry);
  });

  it('同一条里多出来的字段按写下的顺序都报出来，这一条认识的字段照样读出来', () => {
    const parsed = parseExclude([{ ...entry, first: 1, second: 2 }]);
    expect(parsed.errors).toEqual([
      '第 1 条 有不认识的字段 first，只认 repo、file、name、lines、reason',
      '第 1 条 有不认识的字段 second，只认 repo、file、name、lines、reason',
    ]);
    expect(parsed.value).toEqual([entry]);
  });
});

describe('readJson', () => {
  const dirs: string[] = [];
  const tempFile = (name: string, text: string): string => {
    const dir = mkdtempSync(join(tmpdir(), 'porting-json-'));
    dirs.push(dir);
    const file = join(dir, name);
    writeFileSync(file, text);
    return file;
  };
  afterEach(() => {
    for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
  });

  it('读到的是 JSON 里的值', () => {
    expect(readJson(tempFile('a.json', '{"repos": [1, 2]}'))).toEqual({ repos: [1, 2] });
  });

  it('读不了文件、内容不是 JSON 时抛错，错误里带文件路径', () => {
    const missing = join(tmpdir(), 'porting-no-such-dir', 'x.json');
    expect(() => readJson(missing)).toThrow(`读不了 ${missing}：`);
    const broken = tempFile('b.json', '{ "repos": [');
    expect(() => readJson(broken)).toThrow(`${broken} 不是合法的 JSON：`);
  });
});
