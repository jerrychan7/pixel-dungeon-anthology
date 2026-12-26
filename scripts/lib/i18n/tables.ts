// 找出 src/ 下全部 i18n/ 目录，读它们的词条，做跨目录的核对。新加的目录不用登记。新写的。

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  isPlural,
  LANGUAGE_CODES,
  LANGUAGES,
  type LanguageCode,
  languageInfo,
} from '../../../src/shared/languages.ts';
import { memberStrings } from './java.ts';

export type JavaSource =
  | readonly [file: string, member: string, index?: number, params?: readonly string[]]
  | { readonly own: string };

/** src/ 下名叫 i18n 的目录，从仓库根算。src/shared/i18n.ts 是文件，不算。 */
export function i18nDirs(root: string): string[] {
  return readdirSync(join(root, 'src'), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name === 'i18n')
    .map((entry) =>
      join(entry.parentPath, entry.name)
        .slice(root.length + 1)
        .replaceAll('\\', '/'),
    )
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

/** wiki 的词条目录。页面是打包时生成的，不用 t 取词，一种语言可以只译一部分，见 wiki.ts。 */
export function isWikiDir(dir: string): boolean {
  return dir.startsWith('src/wiki/');
}

/**
 * 目录里少文件、多出别的文件、index.ts 写得不对、译文文件没按自己的语言检查类型，各报一条。
 * 标为完整的语言每个目录都要有文件：整个文件没有时类型检查发现不了。wiki 的目录没有 index.ts，
 * 只要求英文和简体中文两个文件。
 */
export function layoutProblems(root: string, dir: string): string[] {
  const present = readdirSync(join(root, dir));
  const codes = LANGUAGE_CODES.filter((code) => code !== 'en');
  const wiki = isWikiDir(dir);
  const files = wiki ? ['en.ts'] : FILES;
  const required = wiki ? ['zh-Hans'] : codes.filter((code) => languageInfo(code).complete);
  const needed = [...files, ...required.map((code) => `${code}.ts`)];
  const allowed = new Set([
    ...files,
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
    const type = wiki ? 'WikiTranslation<typeof en>' : `Translation<typeof en, '${code}'>`;
    if (!text.includes(`satisfies ${type}`)) {
      problems.push(`${dir}/${code}.ts：要写 satisfies ${type}`);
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

// 句子之间不用空格的语言，不比句首句末的空格。
const NO_SPACES: readonly LanguageCode[] = ['zh-Hans', 'zh-Hant', 'ja'];

/**
 * 不用懂这门语言就能认出的错：译者写给核对人的备注留在了译文里（空格、叹号、紧跟字母）、
 * 多打的空格、句首或句末的空格和英文不一样（这种空格用来和前后的文字隔开）。
 */
export function typingProblems(en: unknown, translation: unknown, code: LanguageCode): string[] {
  const english = new Map(leaves(en));
  return leaves(translation).flatMap(([key, text]) => {
    const source = english.get(key) ?? english.get(key.replace(/\.\w+$/, '.other'));
    if (source === undefined) {
      return [];
    }
    const spaced = !NO_SPACES.includes(code);
    return [
      ...(/\s!\p{L}/u.test(text) ? [`${key} 里像是混进了译者的备注`] : []),
      ...(text.includes('  ') ? [`${key} 里有连着的两个空格`] : []),
      // 韩语的括号前面不空格，英文是“空格加括号”时译文可以直接以括号开头。
      ...(spaced &&
      text.startsWith(' ') !== source.startsWith(' ') &&
      !(code === 'ko' && source.startsWith(' (') && text.startsWith('('))
        ? [`${key} 句首的空格和英文不一样`]
        : []),
      ...(spaced && text.endsWith(' ') !== source.endsWith(' ')
        ? [`${key} 句末的空格和英文不一样`]
        : []),
    ];
  });
}

/** 和英文一字不差的键。英文里除了占位没有两个连着的字母时不算。 */
export function sameAsEnglish(en: unknown, translation: unknown): string[] {
  const english = new Map(leaves(en));
  return leaves(translation).flatMap(([key, text]) =>
    english.get(key) === text && /[a-z]{2}/i.test(text.replaceAll(/\{\w*\}/g, ' ')) ? [key] : [],
  );
}

export interface NameGroup {
  readonly dirs: readonly string[];
  /** 这一类看哪些键；不写时是 `类名.name`。 */
  readonly keys?: RegExp;
}

const dir = (path: string): string => `src/logic/${path}/i18n`;

/** 同一类的东西放在哪些词条目录里；同一类里两样东西的名字不该译成一样的。 */
export const NAME_GROUPS: Readonly<Record<string, NameGroup>> = {
  附魔: { dirs: [dir('items/weapon/enchantments')] },
  刻印: { dirs: [dir('items/armor/glyphs')] },
  护甲: { dirs: [dir('items/armor')] },
  戒指: { dirs: [dir('items/rings')] },
  药水: { dirs: [dir('items/potions')] },
  卷轴: { dirs: [dir('items/scrolls')] },
  法杖: { dirs: [dir('items/wands')] },
  武器: { dirs: [dir('items/weapon/melee'), dir('items/weapon/missiles')] },
  食物: { dirs: [dir('items/food')] },
  状态: { dirs: [dir('actors/buffs')] },
  怪物: { dirs: [dir('actors/mobs'), dir('actors/mobs/npcs')] },
  植物: { dirs: [dir('plants')] },
  // 没鉴定时的外观：两种药水颜色、戒指宝石、法杖木料译成一样的，玩家就分不出两件东西。
  药水颜色: { dirs: [dir('items/potions')], keys: /^Potion\.colors\.\w+$/ },
  戒指宝石: { dirs: [dir('items/rings')], keys: /^Ring\.gems\.\w+$/ },
  法杖木料: { dirs: [dir('items/wands')], keys: /^Wand\.woods\.\w+$/ },
};

export interface NameExcept {
  /** 语言代码，`*` 是全部语言。 */
  readonly lang: string;
  /** 允许同名的几个键。 */
  readonly keys: readonly string[];
  readonly reason: string;
}

/** 故意译成一样的名字。 */
export const NAME_EXCEPTS: readonly NameExcept[] = [];

/** 这几个同名的键是不是都在同一条例外里。 */
export function exceptedName(
  lang: string,
  same: readonly string[],
  excepts: readonly NameExcept[] = NAME_EXCEPTS,
): boolean {
  return excepts.some(
    (one) => (one.lang === '*' || one.lang === lang) && same.every((key) => one.keys.includes(key)),
  );
}

/**
 * 一类里译名相同、英文名不同的几个键（不分大小写）。原文本来就同名的不算。
 * 每一对 [英文词条, 译文词条] 是一个目录的。
 */
export function duplicateNames(
  tables: readonly (readonly [unknown, unknown])[],
  pattern = /^\w+\.name$/,
): string[][] {
  const found = new Map<string, { key: string; english: string }[]>();
  for (const [en, translation] of tables) {
    const english = new Map(leaves(en));
    for (const [key, text] of leaves(translation)) {
      if (pattern.test(key)) {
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

// 出处的文件名前面写它，指到第三方仓库 pixel-dungeon-gdx 的同名类。只用于 1.9.2a 改过或新增的句子：
// 官方没有公开 1.9.2a 的源码。
const GDX = 'gdx:';
const ORIGINAL_JAVA = 'pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon';
const GDX_JAVA = 'pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon';

/** 出处指到的 Java 文件的内容；带 gdx: 而第三方仓库没取回时返回 null。 */
function javaText(root: string, file: string): string | null {
  const gdx = file.startsWith(GDX);
  const upstream = join(root, gdx ? GDX_JAVA : ORIGINAL_JAVA);
  if (gdx && !existsSync(upstream)) {
    return null;
  }
  return readFileSync(join(upstream, `${gdx ? file.slice(GDX.length) : file}.java`), 'utf8');
}

/** 一条英文有什么问题；没有问题返回 null。出处指到的仓库没取回时不比字句和参数次序。 */
function javaProblem(root: string, value: string, source: unknown): string | null {
  if (typeof source === 'object' && source !== null && 'own' in source) {
    return typeof source.own === 'string' && source.own !== '' ? null : '本项目自写的文字要写原因';
  }
  if (!isSource(source)) {
    return '没有写出处';
  }
  const [file, member, index = 0, params] = source;
  const java = javaText(root, file);
  if (java === null) {
    return null;
  }
  const format = (text: string): string => text.replaceAll(/%d|\{\w+\}/g, '%s');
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
  return leaves(en).flatMap(([key, value]) => {
    const source: unknown =
      typeof sources === 'object' && sources !== null ? Reflect.get(sources, key) : undefined;
    const found = javaProblem(root, value, source);
    return found === null ? [] : [`${key}：${found}`];
  });
}

// 紧挨着参数、从右往左排时会换到另一边的符号。t 只把参数本身隔离起来，写在词条里的这些
// 符号不在里面。前后挨着字母的连字号是前缀（希伯来语的 ה-{item}），不算。
const MOVES = [
  /(?<![\p{L}\p{M}])[+-]\{\w+\}/u,
  /\{\w+\}[+-](?![\p{L}{])/u,
  /\{\w+\}%|%\{\w+\}/u,
  /\{\w+\}\/|\/\{\w+\}/u,
  /(?<![\p{L}\p{M}]):\{\w+\}/u,
  /\{\w+\}[-–]\{\w+\}/u,
  /\{\w+\} \/ \{\w+\}/u,
  /(?<![\p{L}\p{M}])[x×]\{\w+\}/u,
  // 写死在词条里的 +1、-2。
  /(?<![\p{L}\p{M}\d])[+-]\d/u,
];

// 阿拉伯字母后面的数字按阿拉伯数字排，百分号不再跟着它。
const MOVES_IN_ARABIC = [/\d%/u];

/**
 * 从右往左的语言里，紧挨参数的 + - : / % 会错位的键。整段写在 LRI（U+2066）和 PDI（U+2069）
 * 中间的不算。别的语言返回空。
 */
export function mirroredSymbols(translation: unknown, code: LanguageCode): string[] {
  if (LANGUAGES[code].direction !== 'rtl') {
    return [];
  }
  const moves = code === 'ar' ? [...MOVES, ...MOVES_IN_ARABIC] : MOVES;
  return leaves(translation)
    .filter(([, text]) => {
      const loose = text.replaceAll(/\u2066[^\u2069]*\u2069/g, ' ');
      return moves.some((pattern) => pattern.test(loose));
    })
    .map(([key]) => key);
}
