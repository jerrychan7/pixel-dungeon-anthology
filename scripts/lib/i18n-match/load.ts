// 读本项目的词条、几个来源仓库的译文和人工整理的两张表。新写的。

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isPlural, type LanguageCode } from '../../../src/shared/languages.ts';
import { defaultExport, english } from '../i18n/bundle.ts';
import { glossaryFile, glossaryOf } from '../i18n/glossary.ts';
import { i18nDirs, keys, leaves, scopeOf, translatedCodes } from '../i18n/tables.ts';
import { hasTranslations, readUpstream } from '../i18n/translations.ts';
import { type Candidate, indexOf, type Index, type Rejected, type Term } from './match.ts';
import type { Source } from './variants.ts';

export interface Catalog {
  readonly dir: string;
  readonly scope: string;
  readonly en: unknown;
  /** 复数词条算一个键。 */
  readonly keys: readonly string[];
}

export async function catalogs(root: string): Promise<Catalog[]> {
  return Promise.all(
    i18nDirs(root).map(async (dir) => {
      const en = await english(root, dir);
      return { dir, scope: scopeOf(dir), en, keys: keys(en) };
    }),
  );
}

export function at(node: unknown, key: string): unknown {
  let found = node;
  for (const part of key.split('.')) {
    found = typeof found === 'object' && found !== null ? Reflect.get(found, part) : undefined;
  }
  return found;
}

/** 复数词条按 other 那一种比较和显示。 */
export function textAt(node: unknown, key: string): string | undefined {
  const found = at(node, key);
  const value: unknown = isPlural(found) ? found['other'] : found;
  return typeof value === 'string' ? value : undefined;
}

export interface Translated {
  readonly table: unknown;
  readonly sources: unknown;
}

export async function translated(
  root: string,
  dir: string,
  code: LanguageCode,
): Promise<Translated> {
  const load = async (name: string): Promise<unknown> => {
    const file = join(root, dir, name);
    return existsSync(file) ? defaultExport(file) : {};
  };
  return { table: await load(`${code}.ts`), sources: await load(`${code}.sources.ts`) };
}

/** 已经提交了这种语言词条的语言。 */
export function startedCodes(root: string): LanguageCode[] {
  return [...new Set(i18nDirs(root).flatMap((dir) => translatedCodes(root, dir)))];
}

/** 本项目已经审过的译文，当作一个来源。 */
async function memory(
  root: string,
  list: readonly Catalog[],
  code: LanguageCode,
): Promise<Candidate[]> {
  const found = await Promise.all(
    list.map(async ({ dir, scope, en }) => {
      const { table, sources } = await translated(root, dir, code);
      const mine = new Map(leaves(table));
      return leaves(en).flatMap(([key, value]): Candidate[] => {
        const text = mine.get(key);
        const origin: unknown =
          typeof sources === 'object' && sources !== null ? Reflect.get(sources, key) : undefined;
        return text === undefined
          ? []
          : [{ source: 'project', key: `${scope}:${key}`, en: value, text, origin }];
      });
    }),
  );
  return found.flat();
}

export interface Sources {
  /** 按取用次序。 */
  readonly order: readonly Source[];
  /** 在移植的是哪个来源仓库自己的游戏。 */
  readonly own?: Source | undefined;
  /** project 来源读哪个项目根目录的词条：总是读它全部目录。 */
  readonly memoryRoot: string;
}

/** 按取用次序返回各来源的索引。来源仓库没有这种语言时是空的。 */
export async function indexes(
  root: string,
  code: LanguageCode,
  { order, own, memoryRoot }: Sources,
): Promise<Index[]> {
  if (!hasTranslations(root)) {
    throw new Error('pd.ignore/ 下缺上游仓库，按 README「目录」一节取回。');
  }
  const upstream = readUpstream(root, code);
  return Promise.all(
    order.map(async (source) => {
      const entries =
        source === 'project'
          ? await memory(memoryRoot, await catalogs(memoryRoot), code)
          : [...upstream[source]].map(([key, entry]): Candidate => ({ source, key, ...entry }));
      return indexOf(source, entries, own);
    }),
  );
}

function data(name: string): unknown {
  return JSON.parse(readFileSync(join(import.meta.dirname, 'data', name), 'utf8'));
}

function isRejected(value: unknown): value is Rejected {
  return (
    typeof value === 'object' &&
    value !== null &&
    ['repo', 'key', 'lang', 'reason'].every((name) => typeof Reflect.get(value, name) === 'string')
  );
}

export function rejected(): Rejected[] {
  const list = data('rejected.json');
  return Array.isArray(list) ? list.filter(isRejected) : [];
}

/** 术语对照表里这种语言定下的译法，和配译文时要换掉的别的译法。 */
export function terms(code: LanguageCode, variant: string): Term[] {
  const glossary = glossaryOf(existsSync(glossaryFile(variant)) ? variant : '');
  return glossary.flatMap((entry): Term[] => {
    const [adopted] = entry.tr[code] ?? [];
    return adopted === undefined
      ? []
      : [{ en: entry.en, adopted, others: entry.replaces?.[code] ?? [] }];
  });
}

/** 来源仓库当前的提交，写进生成文件的开头。 */
export function commitOf(root: string, source: Source): string {
  if (source === 'project') {
    return '本项目';
  }
  const dir = {
    shattered: 'shattered-pixel-dungeon',
    espd: 'espd',
    remixed: 'remixed-dungeon',
  }[source];
  const head = execFileSync(
    'git',
    ['-C', join(root, 'pd.ignore', dir), 'log', '-1', '--format=%h'],
    {
      encoding: 'utf8',
    },
  );
  return `${dir}（提交 ${head.trim()}）`;
}
