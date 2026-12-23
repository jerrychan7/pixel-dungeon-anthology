// 找出 src/ 下全部 i18n/ 目录，读它们的词条，做跨目录的核对。新加的目录不用登记。新写的。

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  isPlural,
  LANGUAGE_CODES,
  LANGUAGES,
  type LanguageCode,
} from '../../../src/shared/languages.ts';
import { memberStrings } from './java.ts';

export type JavaSource =
  | readonly [file: string, member: string, index?: number, params?: readonly string[]]
  | { readonly own: string };

/** src/ 下名叫 i18n 的目录，从仓库根算。src/shared/i18n.ts 是文件，不算。 */
export function i18nDirs(root: string): string[] {
  return readdirSync(join(root, 'src'), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name === 'i18n')
    .map((entry) => join(entry.parentPath, entry.name).slice(root.length + 1))
    .toSorted((a, b) => a.localeCompare(b));
}

const FILES = ['en.ts', 'index.ts'];

/** 词条目录从 src/ 起、不带 /i18n 的路径。译文按它查。 */
export function scopeOf(dir: string): string {
  return dir.slice('src/'.length, -'/i18n'.length);
}

/** 这个目录里有词条文件的语言（不算英文）。 */
export function translatedCodes(root: string, dir: string): LanguageCode[] {
  return LANGUAGE_CODES.filter(
    (code) => code !== 'en' && existsSync(join(root, dir, `${code}.ts`)),
  );
}

/**
 * 目录里少文件、多出别的文件、index.ts 写得不对、译文文件没按自己的语言检查类型，各报一条。
 * 标为完整的语言每个目录都要有文件：整个文件没有时类型检查发现不了。
 */
export function layoutProblems(root: string, dir: string): string[] {
  const present = readdirSync(join(root, dir));
  const codes = LANGUAGE_CODES.filter((code) => code !== 'en');
  const needed = [
    ...FILES,
    ...codes.filter((code) => LANGUAGES[code].complete).map((code) => `${code}.ts`),
  ];
  const allowed = new Set([
    ...FILES,
    'sources.ts',
    ...codes.flatMap((code) => [`${code}.ts`, `${code}.sources.ts`]),
  ]);
  const problems = [
    ...needed.filter((file) => !present.includes(file)).map((file) => `${dir}：缺 ${file}`),
    ...present
      .filter((file) => !allowed.has(file))
      .map((file) => `${dir}/${file}：没有用到的词条文件`),
  ];
  if (present.includes('index.ts')) {
    const index = readFileSync(join(root, dir, 'index.ts'), 'utf8');
    if (!index.includes(`translator('${scopeOf(dir)}', en)`) || !index.includes("from './en'")) {
      problems.push(`${dir}/index.ts：要用 translator('${scopeOf(dir)}', en) 造 t`);
    }
  }
  for (const code of translatedCodes(root, dir)) {
    const text = readFileSync(join(root, dir, `${code}.ts`), 'utf8');
    if (!text.includes(`satisfies Translation<typeof en, '${code}'>`)) {
      problems.push(`${dir}/${code}.ts：要写 satisfies Translation<typeof en, '${code}'>`);
    }
  }
  return problems;
}

/** 每个字符串和它的键。复数词条的每种形式各是一条。 */
export function leaves(node: unknown, prefix = ''): [string, string][] {
  if (typeof node === 'string') {
    return [[prefix, node]];
  }
  if (typeof node !== 'object' || node === null) {
    return [];
  }
  return Object.entries(node).flatMap(([key, value]: [string, unknown]) =>
    leaves(value, prefix === '' ? key : `${prefix}.${key}`),
  );
}

/** 全部键。复数词条算一个键。 */
export function keys(node: unknown, prefix = ''): string[] {
  if (typeof node === 'string' || isPlural(node)) {
    return [prefix];
  }
  if (typeof node !== 'object' || node === null) {
    return [];
  }
  return Object.entries(node).flatMap(([key, value]: [string, unknown]) =>
    keys(value, prefix === '' ? key : `${prefix}.${key}`),
  );
}

function at(node: unknown, key: string): unknown {
  let found = node;
  for (const part of key.split('.')) {
    found = typeof found === 'object' && found !== null ? Reflect.get(found, part) : undefined;
  }
  return found;
}

/** 英文有而译文没有的键。 */
export function missingKeys(en: unknown, translation: unknown): string[] {
  const translated = new Set(keys(translation));
  return keys(en).filter((key) => !translated.has(key));
}

/** 译文有而英文没有的键。 */
export function extraKeys(en: unknown, translation: unknown): string[] {
  return missingKeys(translation, en);
}

/** 英文有字、译文是空白的键。复数词条按每种形式查。 */
export function emptyKeys(en: unknown, translation: unknown): string[] {
  const english = new Map(leaves(en));
  return leaves(translation).flatMap(([key, text]) =>
    text.trim() === '' && (english.get(key) ?? '').trim() !== '' ? [key] : [],
  );
}

/** 和英文一字不差的键。英文里除了占位没有两个连着的字母时不算。 */
export function sameAsEnglish(en: unknown, translation: unknown): string[] {
  const english = new Map(leaves(en));
  return leaves(translation).flatMap(([key, text]) =>
    english.get(key) === text && /[a-z]{2}/i.test(text.replaceAll(/\{\w*\}/g, ' ')) ? [key] : [],
  );
}

/** 同一类东西的名字放在哪些词条目录里；同一类里两样东西的名字不该译成一样的。 */
export const NAME_GROUPS: Readonly<Record<string, readonly string[]>> = {
  附魔: ['src/logic/items/weapon/enchantments/i18n'],
  刻印: ['src/logic/items/armor/glyphs/i18n'],
  戒指: ['src/logic/items/rings/i18n'],
  药水: ['src/logic/items/potions/i18n'],
  卷轴: ['src/logic/items/scrolls/i18n'],
  法杖: ['src/logic/items/wands/i18n'],
  武器: ['src/logic/items/weapon/melee/i18n', 'src/logic/items/weapon/missiles/i18n'],
  状态: ['src/logic/actors/buffs/i18n'],
};

/**
 * 一类里译名相同、英文名不同的几个键（不分大小写）。只看 `类名.name`；原文本来就同名的不算。
 * 每一对 [英文词条, 译文词条] 是一个目录的。
 */
export function duplicateNames(tables: readonly (readonly [unknown, unknown])[]): string[][] {
  const found = new Map<string, { key: string; english: string }[]>();
  for (const [en, translation] of tables) {
    const english = new Map(leaves(en));
    for (const [key, text] of leaves(translation)) {
      if (/^\w+\.name$/.test(key)) {
        const same = found.get(text.toLowerCase()) ?? [];
        same.push({ key, english: (english.get(key) ?? '').toLowerCase() });
        found.set(text.toLowerCase(), same);
      }
    }
  }
  return [...found.values()]
    .filter((same) => new Set(same.map((one) => one.english)).size > 1)
    .map((same) => same.map((one) => one.key));
}

function names(text: string): Set<string> {
  return new Set([...text.matchAll(/\{(\w*)\}/g)].map((match) => match[1] ?? ''));
}

function sameNames(found: Set<string>, wanted: Set<string>): boolean {
  return found.size === wanted.size && [...found].every((name) => wanted.has(name));
}

/**
 * 两边都有的键里，参数名和英文不一样的那些。复数词条的每种形式可以不写 count（例如「一回合」），
 * 别的参数要写全。一边是复数词条、另一边不是的也算。
 */
export function paramMismatches(en: unknown, translation: unknown): string[] {
  return keys(en).filter((key) => {
    const english = at(en, key);
    const other = at(translation, key);
    if (other === undefined) {
      return false;
    }
    if (typeof english === 'string') {
      return typeof other !== 'string' || !sameNames(names(other), names(english));
    }
    if (!isPlural(english) || !isPlural(other)) {
      return true;
    }
    const wanted = names(Object.values(english).join());
    return Object.values(other).some((form) => {
      const found = names(form);
      if (wanted.has('count')) {
        found.add('count');
      }
      return !sameNames(found, wanted);
    });
  });
}

/** 复数词条里语言表要求写而没写的形式。 */
export function missingForms(translation: unknown, code: LanguageCode): string[] {
  return keys(translation).flatMap((key) => {
    const node = at(translation, key);
    return isPlural(node)
      ? LANGUAGES[code].plurals
          .filter((form) => !Object.hasOwn(node, form))
          .map((form) => `${key}.${form}`)
      : [];
  });
}

type Listed = Exclude<JavaSource, { readonly own: string }>;

function isSource(value: unknown): value is Listed {
  return Array.isArray(value) && typeof value[0] === 'string' && typeof value[1] === 'string';
}

function order(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? '');
}

/** 一条英文有什么问题；没有问题返回 null。 */
function javaProblem(upstream: string, value: string, source: unknown): string | null {
  if (typeof source === 'object' && source !== null && 'own' in source) {
    return typeof source.own === 'string' && source.own !== '' ? null : '本项目自写的文字要写原因';
  }
  if (!isSource(source)) {
    return '没有写出处';
  }
  const [file, member, index = 0, params] = source;
  const format = (text: string): string => text.replaceAll(/%d|\{\w+\}/g, '%s');
  const java = readFileSync(join(upstream, `${file}.java`), 'utf8');
  const original = memberStrings(java, member)[index];
  if (original === undefined || format(original) !== format(value)) {
    return `和原版不一致：${original ?? '（找不到这个字符串）'}`;
  }
  const names = order(value);
  if (names.length >= 2 && params?.join(',') !== names.join(',')) {
    return `参数次序要按原版写在出处里，现在英文里是 ${names.join(',')}`;
  }
  return null;
}

/** 返回和原版对不上、或者没写出处的键和原因。 */
export function javaMismatches(root: string, en: unknown, sources: unknown): string[] {
  const upstream = join(root, 'pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon');
  return leaves(en).flatMap(([key, value]) => {
    const source: unknown =
      typeof sources === 'object' && sources !== null ? Reflect.get(sources, key) : undefined;
    const found = javaProblem(upstream, value, source);
    return found === null ? [] : [`${key}：${found}`];
  });
}
