import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, test } from 'vitest';
import { i18nDirs, javaMismatches, layoutProblems, leaves, paramMismatches } from './tables.ts';
import { hasTranslations, readUpstream, translationProblems } from './translations.ts';

const root = join(import.meta.dirname, '../../..');
const dirs = i18nDirs(root);
const hasUpstream = existsSync(join(root, 'pd.ignore/original/pixel-dungeon'));
const upstream = hasTranslations(root) ? readUpstream(root) : null;
if (!hasUpstream) {
  console.warn('跳过：没有 pd.ignore/original/pixel-dungeon，英文词条没有和原版核对。');
}
if (upstream === null) {
  console.warn('跳过：没有上游仓库的简体中文，译文没有和出处核对。');
}

/** 读词条目录里一个文件的某个导出。 */
async function load(dir: string, file: string, name: string): Promise<unknown> {
  const module: unknown = await import(/* @vite-ignore */ join(root, dir, file));
  return typeof module === 'object' && module !== null ? Reflect.get(module, name) : undefined;
}

test('找得到词条目录', () => {
  expect(dirs.length).toBeGreaterThanOrEqual(6);
});

describe.each(dirs)('%s', (dir) => {
  test('文件齐全，index.ts 接上了中英两份', () => {
    expect(layoutProblems(root, dir)).toEqual([]);
  });

  test('中英文参数名一致', async () => {
    const en = await load(dir, 'en.ts', 'en');
    const zh = await load(dir, 'zh.ts', 'zh');
    expect(paramMismatches(en, zh)).toEqual([]);
  });

  test.skipIf(upstream === null)('中文和登记的出处一致，没照抄的写了原因', async () => {
    const en = new Map(leaves(await load(dir, 'en.ts', 'en')));
    const zh = new Map(leaves(await load(dir, 'zh.ts', 'zh')));
    const sources = await load(dir, 'sources.ts', 'zhSources');
    expect(upstream && translationProblems(en, zh, sources, upstream)).toEqual([]);
  });

  test.skipIf(!hasUpstream)('英文和原版逐字一致', async () => {
    const en = await load(dir, 'en.ts', 'en');
    const sources = await load(dir, 'sources.ts', 'sources');
    expect(javaMismatches(root, en, sources)).toEqual([]);
  });
});

describe('核对本身能发现错误', () => {
  const temp = mkdtempSync(join(tmpdir(), 'i18n-'));
  afterAll(() => {
    rmSync(temp, { recursive: true, force: true });
  });

  test('缺文件、多文件、index.ts 漏接', () => {
    mkdirSync(join(temp, 'src/a/i18n'), { recursive: true });
    writeFileSync(join(temp, 'src/a/i18n/en.ts'), '');
    writeFileSync(join(temp, 'src/a/i18n/old.ts'), '');
    writeFileSync(join(temp, 'src/a/i18n/index.ts'), "import { en } from './en';");
    expect(i18nDirs(temp)).toEqual(['src/a/i18n']);
    expect(layoutProblems(temp, 'src/a/i18n')).toHaveLength(4);
  });

  test('参数名写错和漏写', () => {
    const en = { a: '{item} {count}', b: '{item}' };
    expect(paramMismatches(en, { a: '{itme} {count}', b: '{item}' })).toEqual(['a']);
    expect(paramMismatches(en, { a: '{item}', b: '{item}' })).toEqual(['a']);
    expect(paramMismatches(en, { a: '{count} {item}', b: '{item}' })).toEqual([]);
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

  test('译文和出处不一致、没写出处都能发现', () => {
    const entries = new Map([['k', { en: 'Potion of Healing', zh: '治疗药剂' }]]);
    const empty = new Map<string, { en: string; zh: string }>();
    const repos = { shattered: entries, espd: entries, remixed: empty };
    const english = new Map([['a', 'Potion of Healing']]);
    const check = (zh: string, listed: unknown): number =>
      translationProblems(english, new Map([['a', zh]]), { a: listed }, repos).length;
    expect(check('治疗药剂', ['shattered', 'k'])).toBe(0);
    expect(check('治疗药水', ['shattered', 'k'])).toBe(1);
    expect(check('治疗药水', { own: '说明原因' })).toBe(0);
    expect(check('治疗药剂', undefined)).toBe(1);
    const lower = { ...repos, espd: new Map([['k', { en: 'Potion of Healing', zh: '补血药' }]]) };
    expect(
      translationProblems(english, new Map([['a', '补血药']]), { a: ['espd', 'k'] }, lower),
    ).toHaveLength(1);
    // 更高次序的仓库里键名不同、英文相同的也算。
    const other = { en: 'potion of healing.', zh: '治疗药剂' };
    const renamed = { ...lower, shattered: new Map([['other', other]]) };
    expect(
      translationProblems(english, new Map([['a', '补血药']]), { a: ['espd', 'k'] }, renamed),
    ).toHaveLength(1);
  });
});
