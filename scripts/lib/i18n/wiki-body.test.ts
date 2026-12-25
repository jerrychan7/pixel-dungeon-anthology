import { describe, expect, test } from 'vitest';
import { bodyFile, checkBody, digestLine, englishDigest, withDigest } from './wiki-body.ts';

const ENGLISH = [
  '<!-- rules: logic/a.ts | digest: 0123456789ab -->',
  '',
  'Intro with {items.Torch}.',
  '',
  '## Surprise {#surprise}',
  '',
  '<!-- rules: logic/b.ts | digest: 0123456789ab -->',
  '',
  '{rules}',
  '',
  '- The {actors.mobs.Crab} is fast ([more](page:mechanics/combat#surprise)).',
  '- A closed door blocks sight.',
  '',
  '{advice}',
  '',
  'Wait 1 turn by the door.',
  '',
  '## Table {#table}',
  '',
  '{table.works}',
  '',
  '| Part | Value |',
  '|---|---|',
  '| Health | {health} |',
  '',
].join('\n');

const GERMAN = [
  digestLine(ENGLISH),
  '',
  'Einleitung mit {items.Torch}.',
  '',
  '## Hinterhalt {#surprise}',
  '',
  '{rules}',
  '',
  '- Die {actors.mobs.Crab} ist schnell ([mehr](page:mechanics/combat#surprise)).',
  '- Eine geschlossene Tür versperrt die Sicht.',
  '',
  '{advice}',
  '',
  'Warte 1 Zug an der Tür.',
  '',
  '## Tabelle {#table}',
  '',
  '{table.works}',
  '',
  '| Teil | Wert |',
  '|---|---|',
  '| Leben | {health} |',
  '',
].join('\n');

const check = (translation: string, code: 'de' | 'ar' | 'he' | 'zh-Hant' | 'zh-Hans' = 'de') =>
  checkBody({
    english: ENGLISH,
    translation,
    code,
    file: `x.${code}.md`,
    page: 'wiki/tactics/x',
  });

/** 把 GERMAN 里的一处换掉以后报的问题。 */
function changed(from: string, to: string): readonly string[] {
  expect(GERMAN).toContain(from);
  return check(GERMAN.replace(from, to)).problems;
}

test('正确的译文什么都不报', () => {
  expect(check(GERMAN)).toEqual({ problems: [], notes: [] });
});

describe('英文的版本', () => {
  test('摘要不随依据文件的注释行、换行写法和行末空白变', () => {
    const other = ENGLISH.replaceAll('0123456789ab', 'ffffffffffff').replaceAll('\n', '  \r\n');
    expect(englishDigest(other)).toBe(englishDigest(ENGLISH));
    expect(englishDigest(`${ENGLISH}More.\n`)).not.toBe(englishDigest(ENGLISH));
  });

  test('写摘要时换掉原来的第一行，没有时加在前面', () => {
    expect(withDigest('<!-- en: 000000000000 -->\nabc\n', ENGLISH)).toBe(
      `${digestLine(ENGLISH)}\nabc\n`,
    );
    expect(withDigest('abc\n', ENGLISH)).toBe(`${digestLine(ENGLISH)}\nabc\n`);
  });

  test('过期、没写、抄了依据文件的注释行都报出来', () => {
    expect(changed(digestLine(ENGLISH), '<!-- en: 000000000000 -->')).toEqual([
      `x.de.md:1：译文过期：英文改过了。对照现在的英文改好译文以后，第一行写 ${digestLine(ENGLISH)}`,
    ]);
    expect(changed(`${digestLine(ENGLISH)}\n`, '')).toEqual([
      `x.de.md:1：第一行没有写对照的是哪一版英文：${digestLine(ENGLISH)}`,
    ]);
    expect(changed('\n\nEinleitung', '\n<!-- rules: a | digest: 0 -->\nEinleitung')).toEqual([
      'x.de.md:2：译文不写 rules 注释行',
    ]);
  });

  test('简体中文和英文一样不记摘要', () => {
    const found = check(ENGLISH, 'zh-Hans').problems;
    expect(found.filter((one) => one.includes('英文') || one.includes('rules'))).toEqual([]);
  });
});

describe('结构', () => {
  test.each([
    ['## Tabelle {#table}', '## Tabelle {#tabelle}', ['英文里没有', '缺 {#table}']],
    ['## Tabelle {#table}', '### Tabelle {#table}', ['标题要写 2 个 #']],
    ['Einleitung mit', 'Eins.\n\nEinleitung mit', ['开头的段落有 2 个，英文是 1 个']],
    ['- Eine geschlossene', 'eine geschlossene', ['列表项有 1 个，英文是 2 个']],
    ['| Leben | {health} |', '| Leben | {health} |\n| A | b |', ['有 3 行，英文是 2 行']],
    ['| Teil | Wert |', '| Teil | Wert | A |', ['列数和英文不一样']],
    ['{items.Torch}', 'Fackel', ['少了占位符 {items.Torch}']],
    ['Zug an', 'Zug {items.Torch} an', ['多了占位符 {items.Torch}']],
    ['combat#surprise', 'combat#armor', ['少了链接地址', '多了链接地址']],
    ['{advice}\n', '', ['单独成行的标记和英文不一样']],
    ['{table.works}', '{table.other}', ['单独成行的标记和英文不一样']],
    ['Warte 1 Zug', 'Warte 1 Zug und 2 Züge', ['直接写了英文没有的数字 2']],
  ])('把 %j 换成 %j', (from, to, wanted) => {
    const found = changed(from, to);
    expect(found).toHaveLength(wanted.length);
    for (const [i, part] of wanted.entries()) {
      expect(found[i]).toContain(part);
    }
  });

  test('问题写出文件名和行号', () => {
    expect(changed('Warte 1 Zug', 'Warte 2 Züge')).toEqual([
      'x.de.md:14：{#surprise} 一节直接写了英文没有的数字 2',
    ]);
  });
});

test('和英文一字不差的段落只作提示', () => {
  const found = check(GERMAN.replace('Warte 1 Zug an der Tür.', 'Wait 1 turn by the door.'));
  expect(found).toEqual({ problems: [], notes: ['x.de.md:14：和英文相同'] });
});

test('中文查标点和用字，从右往左的语言查会错位的符号', () => {
  const only = (translation: string, code: 'ar' | 'he' | 'zh-Hant'): readonly string[] =>
    check(translation, code).problems.map((one) => one.split('：')[1] ?? '');
  expect(only(GERMAN.replace('der Tür.', 'der Tür,'), 'zh-Hant')).toContain(
    '有半角标点或单个省略号 ,',
  );
  expect(only(GERMAN.replace('der Tür', '裏'), 'zh-Hant')).toContain('有繁体中文不用的写法 裏');
  expect(only(GERMAN.replace('{health} |', '+{health} |'), 'ar')).toEqual([
    '紧挨占位符、数或公式字母的符号会错位，把符号和它一起写在 U+2066、U+2069 中间',
  ]);
  // 公式里的字母是从左往右写的，不隔开时整个公式倒过来。
  const formula = (text: string) => only(GERMAN.replace('{health} |', `{health} ${text} |`), 'he');
  expect(formula('A ÷ D')).toHaveLength(1);
  expect(formula('\u2066A ÷ D\u2069')).toEqual([]);
});

test('术语和同一节同一位置的英文对着查', () => {
  const glossary = [{ en: 'door', category: 'x', tr: { de: ['Pforte'], ja: ['扉'] } }];
  const input = { english: ENGLISH, translation: GERMAN, file: 'x.md', page: 'wiki/tactics/x' };
  // 德语只提示，日语算问题。
  expect(checkBody({ ...input, code: 'de', glossary }).notes).toEqual([
    'x.md:14：door 在术语表里是「Pforte」（例外写 wiki/tactics/x#surprise:paragraph1）',
    'x.md:10：door 在术语表里是「Pforte」（例外写 wiki/tactics/x#surprise:item2）',
  ]);
  expect(checkBody({ ...input, code: 'ja', glossary }).problems).toHaveLength(2);
});

test('译文的文件名', () => {
  expect(bodyFile('src/wiki/mechanics/combat/en.md', 'ru')).toBe('src/wiki/mechanics/combat/ru.md');
  expect(bodyFile('src/wiki/tactics/start.en.md', 'pt-BR')).toBe('src/wiki/tactics/start.pt-BR.md');
});
