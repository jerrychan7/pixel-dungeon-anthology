import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';
import { glossaryOf, type Line, type TermEntry } from './glossary.ts';
import {
  type Column,
  columnProblems,
  columnText,
  parseColumn,
  unfilled,
  updateTable,
  withColumn,
} from './glossary-column.ts';

const entries: TermEntry[] = [
  { en: 'wand', category: '机制用词', note: '法杖', tr: { de: ['Zauberstab'], fr: ['baguette'] } },
  { en: 'turn', category: '机制用词', tr: { fr: ['tour'] } },
  { en: 'tile', category: '机制用词', tr: {} },
];
const lines: Line[] = [{ where: 'logic:A.turns', en: '{n} turns', text: '{n} Runden' }];
const good: Column = {
  '机制用词/turn': { tr: ['Runde'], from: 'logic:A.turns', grammar: '阴性' },
  '机制用词/tile': { tr: ['Feld'], from: '自译' },
};
const check = (column: Column) => columnProblems(entries, 'de', column, lines);

test('导出的文件一条一行，填好已经有的译法，读回来没有问题', () => {
  const text = columnText(entries, 'de');
  expect(text.split('\n')[1]).toBe('  "机制用词/wand": {"note":"法杖","tr":["Zauberstab"]},');
  const { column, problems } = parseColumn(text);
  expect(problems).toEqual([]);
  expect(column['机制用词/turn']).toEqual({ tr: [], from: '' });
  expect(unfilled(entries, 'de').map((one) => one.en)).toEqual(['turn', 'tile']);
});

describe('核对填好的一列', () => {
  test('都填了、出处对得上时通过', () => {
    expect(check(good)).toEqual([]);
  });

  test('没填的、漏写的、不认识的都报', () => {
    expect(
      check({ '机制用词/turn': { tr: [], from: '' }, '机制用词/cell': { tr: ['Zelle'] } }),
    ).toEqual([
      '机制用词/cell：表里没有这一条。要加的词写进报告，不写在这里',
      '机制用词/turn：没有填',
      '机制用词/tile：没有填',
    ]);
  });

  test('出处指到的词条不存在、或者里面没有这个词，都报', () => {
    const [missing] = check({ ...good, '机制用词/turn': { tr: ['Runde'], from: 'logic:A.no' } });
    expect(missing).toContain('from 要写');
    const [unused] = check({ ...good, '机制用词/turn': { tr: ['Zug'], from: 'logic:A.turns' } });
    expect(unused).toContain('里没有这个词');
    expect(check({ ...good, '机制用词/turn': { tr: ['Zug'], from: 'shattered a.b' } })).toEqual([]);
  });

  test('改掉定下的译法要写原因', () => {
    const changed = { tr: ['Stab'], from: '自译' };
    expect(check({ ...good, '机制用词/wand': changed })[0]).toContain('要写 reason');
    expect(check({ ...good, '机制用词/wand': { ...changed, reason: '更短' } })).toEqual([]);
  });

  test('字段写错时说出是哪一条', () => {
    expect(parseColumn('{"a/b":{"tr":"Runde","form":""}}').problems).toEqual([
      'a/b：不认识 form',
      'a/b：tr 要是一组不为空的词',
    ]);
  });
});

test('写回只改这种语言的一列', () => {
  const next = withColumn(entries, 'de', {
    ...good,
    '机制用词/wand': { tr: ['Stab'], from: '自译', reason: '更短' },
  });
  expect(next.entries[1]).toEqual({
    en: 'turn',
    category: '机制用词',
    tr: { fr: ['tour'], de: ['Runde'] },
    from: { de: 'logic:A.turns' },
    grammar: { de: '阴性' },
  });
  expect(next.entries[0]?.tr).toEqual({ de: ['Stab'], fr: ['baguette'] });
  expect(next.changed).toEqual(['机制用词/wand：「Zauberstab」改成「Stab」，更短']);
});

describe('写表', () => {
  let directory = '';
  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  test('在锁里重新读表，写完放开锁、不留别的文件', () => {
    directory = mkdtempSync(join(tmpdir(), 'glossary-'));
    const file = join(directory, 'glossary.json');
    writeFileSync(file, JSON.stringify({ _source: '来源', terms: entries }));
    for (const lang of ['de', 'nl']) {
      updateTable(resolve('.'), (now) => withColumn(now, lang, good).entries, file);
    }
    expect(readdirSync(directory)).toEqual(['glossary.json']);
    const text = readFileSync(file, 'utf8');
    expect(text).toContain('"_source": "来源"');
    expect(glossaryOf('', directory)[2]?.tr).toEqual({ de: ['Feld'], nl: ['Feld'] });
    expect(text).toContain('"de": ["Feld"]');
  });
});
