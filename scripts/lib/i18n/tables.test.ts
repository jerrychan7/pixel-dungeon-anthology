import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, test } from 'vitest';
import { LANGUAGE_CODES, LANGUAGES } from '../../../src/shared/languages.ts';
import { buildLanguages, translationModules } from './bundle.ts';
import {
  extraKeys,
  i18nDirs,
  javaMismatches,
  layoutProblems,
  leaves,
  missingForms,
  missingKeys,
  paramMismatches,
  scopeOf,
  translatedCodes,
  emptyKeys,
  sameAsEnglish,
  typingProblems,
  duplicateNames,
  exceptedName,
  mirroredSymbols,
} from './tables.ts';
import { hasTranslations, readUpstream, translationProblems } from './translations.ts';

const root = join(import.meta.dirname, '../../..');
const dirs = i18nDirs(root);
const hasUpstream = existsSync(join(root, 'pd.ignore/original/pixel-dungeon'));
const hasGdx = existsSync(join(root, 'pd.ignore/pixel-dungeon-gdx'));
const hasRepos = hasTranslations(root);
if (!hasUpstream) {
  console.warn('跳过：没有 pd.ignore/original/pixel-dungeon，英文词条没有和原版核对。');
}
if (!hasGdx) {
  console.warn('跳过：没有 pd.ignore/pixel-dungeon-gdx，出处带 gdx: 的英文词条没有核对。');
}
if (!hasRepos) {
  console.warn('跳过：没有上游仓库的译文，译文没有和出处核对。');
}
const built = await buildLanguages(root);
const translations = dirs.flatMap((dir) =>
  translatedCodes(root, dir).map((code) => [dir, code] as const),
);

/** 读词条目录里一个文件的某个导出。 */
async function load(dir: string, file: string, name: string): Promise<unknown> {
  const module: unknown = await import(/* @vite-ignore */ join(root, dir, file));
  return typeof module === 'object' && module !== null ? Reflect.get(module, name) : undefined;
}

test('找得到词条目录', () => {
  expect(dirs.length).toBeGreaterThanOrEqual(6);
});

describe.each(dirs)('%s', (dir) => {
  test('文件齐全，index.ts 写对了', () => {
    expect(layoutProblems(root, dir)).toEqual([]);
  });

  // 核对的是发给浏览器的 JSON。
  test('各语言的 JSON 里参数名和英文一致，没有多出的键', async () => {
    const en = await load(dir, 'en.ts', 'en');
    for (const { code, json } of built) {
      const table: unknown = JSON.parse(json);
      const messages: unknown = Reflect.get(Object(table), scopeOf(dir)) ?? {};
      expect([code, paramMismatches(en, messages), extraKeys(en, messages)]).toEqual([
        code,
        [],
        [],
      ]);
    }
  });

  test.skipIf(!hasUpstream)('英文和原版逐字一致', async () => {
    const en = await load(dir, 'en.ts', 'en');
    const sources = await load(dir, 'sources.ts', 'sources');
    expect(javaMismatches(root, en, sources)).toEqual([]);
  });
});

describe.skipIf(!hasRepos)('译文和登记的出处一致，没照抄的写了原因', () => {
  test.each(translations)('%s %s', async (dir, code) => {
    const en = new Map(leaves(await load(dir, 'en.ts', 'en')));
    const translated = new Map(leaves(await load(dir, `${code}.ts`, 'default')));
    const sources = await load(dir, `${code}.sources.ts`, 'default');
    const upstream = readUpstream(root, code);
    expect(translationProblems(en, translated, sources, upstream)).toEqual([]);
  });
});

test('每种语言在登记的仓库里都读得到译文', () => {
  if (hasRepos) {
    for (const code of LANGUAGE_CODES) {
      const found = Object.values(readUpstream(root, code)).some((entries) => entries.size > 0);
      expect([code, found]).toEqual([code, code !== 'en']);
    }
  }
});

// 缺不缺键由 check-i18n 按 complete 核对，这里核对 autoSelect。
test('只有全部文字迁完并且语言齐全时才自动选', () => {
  const file = join(root, 'scripts/lib/i18n/remaining.json');
  const remaining: unknown = JSON.parse(readFileSync(file, 'utf8'));
  expect(typeof remaining).toBe('object');
  const counts: unknown[] = Object.values(remaining ?? {});
  const migrated = counts.every((count) => count === 0);
  for (const code of LANGUAGE_CODES.filter((one) => one !== 'en')) {
    const expected = migrated && LANGUAGES[code].complete;
    expect([code, LANGUAGES[code].autoSelect]).toEqual([code, expected]);
  }
});

test('打进脚本里的译文源文件认得出来', () => {
  const ids = ['/r/src/ui/i18n/en.ts', '/r/src/ui/i18n/sources.ts', '/r/src/ui/i18n/index.ts'];
  const leaked = ['/r/src/ui/i18n/zh-Hans.ts', 'C:\\r\\src\\ui\\i18n\\ja.sources.ts'];
  expect(translationModules([...ids, ...leaked])).toEqual(leaked);
});

describe('核对本身能发现错误', () => {
  const temp = mkdtempSync(join(tmpdir(), 'i18n-'));
  afterAll(() => {
    rmSync(temp, { recursive: true, force: true });
  });

  test('缺文件、多文件、index.ts 和译文文件写错', () => {
    mkdirSync(join(temp, 'src/a/i18n'), { recursive: true });
    writeFileSync(join(temp, 'src/a/i18n/en.ts'), '');
    writeFileSync(join(temp, 'src/a/i18n/old.ts'), '');
    writeFileSync(join(temp, 'src/a/i18n/index.ts'), "import { en } from './en';");
    writeFileSync(join(temp, 'src/a/i18n/ja.ts'), "satisfies Translation<typeof en, 'zh-Hans'>");
    expect(i18nDirs(temp)).toEqual(['src/a/i18n']);
    // 缺其余完整语言的文件、多 old.ts、index.ts、ja.ts 标错语言。
    const lacking = LANGUAGE_CODES.filter(
      (code) => code !== 'en' && code !== 'ja' && LANGUAGES[code].complete,
    );
    expect(layoutProblems(temp, 'src/a/i18n')).toHaveLength(lacking.length + 3);
  });

  test('参数名写错和漏写、缺键、多键、缺复数形式', () => {
    const en = { a: '{item} {count}', b: '{item}', c: { one: '{count} x', other: '{count} xs' } };
    expect(paramMismatches(en, { a: '{itme} {count}', b: '{item}' })).toEqual(['a']);
    expect(paramMismatches(en, { a: '{item}', b: '{item}' })).toEqual(['a']);
    expect(paramMismatches(en, { a: '{count} {item}' })).toEqual([]);
    expect(paramMismatches(en, { c: { one: '一个', other: '{count}个' } })).toEqual([]);
    expect(paramMismatches(en, { c: { one: '{n}', other: '{count}' } })).toEqual(['c']);
    expect(paramMismatches(en, { c: '{count}' })).toEqual(['c']);
    expect(missingKeys(en, { a: '' })).toEqual(['b', 'c']);
    expect(extraKeys(en, { a: '', d: '' })).toEqual(['d']);
    expect(missingForms({ c: { one: '', other: '' } }, 'ru')).toEqual(['c.few', 'c.many']);
  });

  test.skipIf(!hasUpstream)('两条互换、两种药水的说明互换', async () => {
    const dir = 'src/logic/items/potions/i18n';
    const en = await load(dir, 'en.ts', 'en');
    const sources = await load(dir, 'sources.ts', 'sources');
    const table = new Map(leaves(en));
    const pairs = [
      ['Potion.yes', 'Potion.no'],
      ['PotionOfFrost.desc', 'PotionOfHealing.desc'],
      ['PotionOfMindVision.others', 'PotionOfMindVision.alone'],
    ];
    for (const [a = '', b = ''] of pairs) {
      const swapped = { ...Object.fromEntries(table), [a]: table.get(b), [b]: table.get(a) };
      const wrong = javaMismatches(root, swapped, sources).map((line) => line.split('：')[0]);
      expect(wrong).toEqual(expect.arrayContaining([a, b]));
    }
  });

  test.skipIf(!hasUpstream)('两个参数写反、自写文字没写原因', () => {
    const source = ['actors/Char', 'TXT_HIT', 0, ['attacker', 'defender']];
    const check = (en: string, listed: unknown = source): number =>
      javaMismatches(root, { a: en }, { a: listed }).length;
    expect(check('{attacker} hit {defender}')).toBe(0);
    expect(check('{defender} hit {attacker}')).toBe(1);
    expect(check('{attacker} hit {defender}', ['actors/Char', 'TXT_HIT'])).toBe(1);
    expect(check('Anything', { own: '' })).toBe(1);
  });

  test('gdx: 出处读第三方仓库的同名类，仓库没取回时不比字句', () => {
    const write = (tree: string, text: string): void => {
      const folder = join(temp, 'pd.ignore', tree, 'com/watabou/pixeldungeon/actors');
      mkdirSync(folder, { recursive: true });
      writeFileSync(join(folder, 'Char.java'), `class Char { String TXT = "${text}"; }`);
    };
    const check = (en: string, file: string): string[] =>
      javaMismatches(temp, { a: en }, { a: [file, 'TXT'] });
    write('original/pixel-dungeon/src', 'old %s');
    expect(check('new {n}', 'gdx:actors/Char')).toEqual([]);
    write('pixel-dungeon-gdx/core/src', 'new %d');
    expect(check('new {n}', 'gdx:actors/Char')).toEqual([]);
    expect(check('old {n}', 'gdx:actors/Char')).toEqual(['a：和原版不一致：new %d']);
    expect(check('old {n}', 'actors/Char')).toEqual([]);
    expect(check('new {n}', 'actors/Char')).toEqual(['a：和原版不一致：old %s']);
  });

  test('译文和出处不一致、没写出处都能发现', () => {
    const entries = new Map([['k', { en: 'Potion of Healing', text: '治疗药剂' }]]);
    const empty = new Map<string, { en: string; text: string }>();
    const repos = { shattered: entries, espd: entries, remixed: empty };
    const english = new Map([['a', 'Potion of Healing']]);
    const check = (zh: string, listed: unknown): number =>
      translationProblems(english, new Map([['a', zh]]), { a: listed }, repos).length;
    expect(check('治疗药剂', ['shattered', 'k'])).toBe(0);
    expect(check('治疗药水', ['shattered', 'k'])).toBe(1);
    expect(check('治疗药水', { own: '说明原因' })).toBe(0);
    expect(check('治疗药剂', undefined)).toBe(1);
    const edited = { from: ['shattered', 'k'], edits: [['药剂', '药水']], reason: '说明原因' };
    expect(check('治疗药水', edited)).toBe(0);
    expect(check('治疗药剂', edited)).toBe(1);
    expect(check('治疗药水', { ...edited, edits: [['没有', '']] })).toBe(1);
    expect(check('治疗药水', { ...edited, reason: '' })).toBe(1);
    const kana = { ...repos, shattered: new Map([['k', { en: 'x', text: 'フィリングとリング' }]]) };
    const cut = { from: ['shattered', 'k'], edits: [['リング', '指輪']], reason: '说明原因' };
    expect(
      translationProblems(english, new Map([['a', 'フィ指輪とリング']]), { a: cut }, kana),
    ).toHaveLength(1);
    const lower = { ...repos, espd: new Map([['k', { en: 'Potion of Healing', text: '补血药' }]]) };
    expect(
      translationProblems(english, new Map([['a', '补血药']]), { a: ['espd', 'k'] }, lower),
    ).toHaveLength(1);
    // 更高次序的仓库里键名不同、英文相同的也算。
    const other = { en: 'potion of healing.', text: '治疗药剂' };
    const renamed = { ...lower, shattered: new Map([['other', other]]) };
    expect(
      translationProblems(english, new Map([['a', '补血药']]), { a: ['espd', 'k'] }, renamed),
    ).toHaveLength(1);
  });
});

test('空白的译文和与英文一字不差的译文分别找得出来', () => {
  const en = { A: { name: 'Ring of {gem}', hp: '+{n}', yog: 'Yog', turns: { one: 'turn' } } };
  const it = { A: { name: 'Ring of {gem}', hp: '+{n}', yog: ' ', turns: { one: '' } } };
  expect(emptyKeys(en, it)).toEqual(['A.yog', 'A.turns.one']);
  expect(sameAsEnglish(en, it)).toEqual(['A.name']);
});

test('混进译文的备注、多打的空格、和英文不一样的首尾空格认得出来', () => {
  const en = { a: 'Grim. ', b: 'x  {n}', c: ' y', turns: { one: '1', other: '{count}' } };
  const it = { a: 'Letale. !Grim non tradotto ', b: 'x  {n}', c: 'y', turns: { few: '{count} ' } };
  expect(typingProblems(en, it, 'it')).toEqual([
    'a 里像是混进了译者的备注',
    'b 里有连着的两个空格',
    'c 句首的空格和英文不一样',
    'turns.few 句末的空格和英文不一样',
  ]);
  expect(typingProblems(en, { a: '致命。', c: '是' }, 'zh-Hans')).toEqual([]);
  expect(typingProblems({ a: 'Hi! ' }, { a: '¡Hola! ' }, 'es')).toEqual([]);
});

test('同一类里译名撞在一起的找得出来，跨目录也算，英文本来同名的不算', () => {
  const melee = { Spear: { name: 'spear' }, Sword: { name: 'sword', info: 'x' } };
  const missiles = { Javelin: { name: 'javelin' }, Blade: { name: 'Sword' } };
  expect(
    duplicateNames([
      [melee, { Spear: { name: 'lança' }, Sword: { name: 'espada', info: 'lança' } }],
      [missiles, { Javelin: { name: 'Lança' }, Blade: { name: 'espada' } }],
    ]),
  ).toEqual([['Spear.name', 'Javelin.name']]);
});

test('外观名按给的键查；记了例外的同名只放过那种语言的那几个键', () => {
  const en = { Potion: { colors: { jade: 'jade', azure: 'azure' }, name: 'potion' } };
  const de = { Potion: { colors: { jade: 'Blau', azure: 'blau' }, name: 'Blau' } };
  const found = duplicateNames([[en, de]], /^Potion\.colors\.\w+$/);
  expect(found).toEqual([['Potion.colors.jade', 'Potion.colors.azure']]);
  const excepts = [{ lang: 'de', keys: found[0] ?? [], reason: '德语不分这两种蓝' }];
  const same = found[0] ?? [];
  expect([
    exceptedName('de', same, excepts),
    exceptedName('fr', same, excepts),
    exceptedName('de', [...same, 'Potion.colors.gold'], excepts),
  ]).toEqual([true, false, false]);
});

test('从右往左的语言里，紧挨参数、会错位的符号报出来', () => {
  const table = {
    plus: '+{n}',
    percent: '{n}%',
    slash: '{n}/{m}',
    colon: ':{n}',
    range: '{n}-{m}',
    after: '{n}- x',
    isolated: 'x \u2066+{n}\u2069',
    label: '{name}: x',
    prefix: 'ה-{item}',
    spaced: '{n} - {m}',
  };
  expect(mirroredSymbols(table, 'he')).toEqual([
    'plus',
    'percent',
    'slash',
    'colon',
    'range',
    'after',
  ]);
  expect(mirroredSymbols(table, 'de')).toEqual([]);
});

test('前缀乘号、区间、带空格的斜线和写死的数字符号也报，冒号紧跟着字母的不报', () => {
  const table = {
    times: 'x{n}',
    cross: '×{n}',
    dash: '{a}–{b}',
    slash: '{a} / {b}',
    plus: 'קיבלת +1',
    percent: 'زيادة 5%',
    colon: 'السعر:{n}',
    word: 'box{n}',
    isolated: '\u2066+1 5%\u2069',
  };
  const both = ['times', 'cross', 'dash', 'slash', 'plus'];
  expect(mirroredSymbols(table, 'ar')).toEqual([...both, 'percent']);
  // 希伯来语里数字后面的百分号跟着数字走，不错位。
  expect(mirroredSymbols(table, 'he')).toEqual(both);
});
