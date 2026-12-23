// 找出 src/ 下全部 i18n/ 目录，读它们的词条，做跨目录的核对。新加的目录不用登记。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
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

const FILES = ['en.ts', 'index.ts', 'zh.ts'];
const OPTIONAL = new Set(['sources.ts']);

/** 目录里少文件、多出别的文件、index.ts 没接上中英两份，各报一条。 */
export function layoutProblems(root: string, dir: string): string[] {
  const present = readdirSync(join(root, dir));
  const problems = [
    ...FILES.filter((file) => !present.includes(file)).map((file) => `${dir}：缺 ${file}`),
    ...present
      .filter((file) => !FILES.includes(file) && !OPTIONAL.has(file))
      .map((file) => `${dir}/${file}：没有用到的词条文件`),
  ];
  if (present.includes('index.ts')) {
    const index = readFileSync(join(root, dir, 'index.ts'), 'utf8');
    if (!index.includes("from './en'") || !index.includes("from './zh'")) {
      problems.push(`${dir}/index.ts：没有接上 en 和 zh`);
    }
    if (!/translator\(\{\s*en,\s*zh\s*\}\)/.test(index)) {
      problems.push(`${dir}/index.ts：没有用 translator({ en, zh }) 造 t`);
    }
  }
  return problems;
}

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

function names(text: string): string {
  const found = [...text.matchAll(/\{(\w*)\}/g)].map((match) => match[1] ?? '');
  return [...new Set(found)].toSorted((a, b) => a.localeCompare(b)).join(',');
}

/** 中英文同一个键的参数名不一样的那些键。 */
export function paramMismatches(en: unknown, zh: unknown): string[] {
  const chinese = new Map(leaves(zh));
  return leaves(en)
    .filter(([key, value]) => names(value) !== names(chinese.get(key) ?? ''))
    .map(([key]) => key);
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
