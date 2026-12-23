// 读几个上游仓库的简体中文，核对中文词条和登记的出处一致。新写的。

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** 优先级从高到低。 */
export const REPOS = ['shattered', 'espd', 'remixed'] as const;
export type Repo = (typeof REPOS)[number];

export interface Entry {
  readonly en: string;
  readonly zh: string;
}

export type Upstream = Readonly<Record<Repo, ReadonlyMap<string, Entry>>>;

function unescape(text: string): string {
  return text
    .replaceAll(/\\u([0-9a-fA-F]{4})/g, (_match, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replaceAll(String.raw`\n`, '\n')
    .replaceAll(/\\([:=#! \\'"@?])/g, '$1');
}

function properties(file: string): Map<string, string> {
  const found = new Map<string, string>();
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const at = line.indexOf('=');
    if (at > 0 && !line.startsWith('#')) {
      found.set(line.slice(0, at).trim(), unescape(line.slice(at + 1).trim()));
    }
  }
  return found;
}

function bundles(messages: string): Map<string, Entry> {
  const found = new Map<string, Entry>();
  for (const name of readdirSync(messages)) {
    const english = properties(join(messages, name, `${name}.properties`));
    const chinese = properties(join(messages, name, `${name}_zh.properties`));
    for (const [key, en] of english) {
      const zh = chinese.get(key);
      if (zh !== undefined) {
        found.set(key, { en, zh });
      }
    }
  }
  return found;
}

function xml(file: string): Map<string, string> {
  const found = new Map<string, string>();
  const text = readFileSync(file, 'utf8');
  for (const [, key = '', body = ''] of text.matchAll(
    /<string name="([^"]+)"[^>]*>([\s\S]*?)<\/string>/g,
  )) {
    found.set(key, unescape(body.replaceAll(/^"|"$/g, '')));
  }
  return found;
}

function android(res: string): Map<string, Entry> {
  const english = xml(join(res, 'values/strings_all.xml'));
  const chinese = xml(join(res, 'values-zh-rCN/strings_all.xml'));
  return new Map(
    [...english].flatMap(([key, en]) => {
      const zh = chinese.get(key);
      return zh === undefined ? [] : [[key, { en, zh }] satisfies [string, Entry]];
    }),
  );
}

const PLACES = {
  shattered: 'shattered-pixel-dungeon/core/src/main/assets/messages',
  espd: 'espd/app/src/main/resources/com/github/epd/sprout/messages',
  remixed: 'remixed-dungeon/RemixedDungeon/src/main/res',
} as const;

export function hasTranslations(root: string): boolean {
  return REPOS.every((repo) => existsSync(join(root, 'pd.ignore', PLACES[repo])));
}

export function readUpstream(root: string): Upstream {
  const place = (repo: Repo): string => join(root, 'pd.ignore', PLACES[repo]);
  return {
    shattered: bundles(place('shattered')),
    espd: bundles(place('espd')),
    remixed: android(place('remixed')),
  };
}

/** 占位的写法统一成 {}，好比较。 */
export function shape(text: string): string {
  return text.replaceAll(/%(\d\$)?[+]?[sd]|\{\w*\}/g, '{}');
}

/** 比较两句英文时忽略大小写、空白和句末标点。 */
export function sameEnglish(left: string, right: string): boolean {
  const norm = (text: string): string =>
    shape(text)
      .replaceAll(/\s+/g, ' ')
      .trim()
      .toLowerCase()
      .replace(/[.!]+$/, '');
  return norm(left) === norm(right);
}

function reasonOf(source: unknown): string | null {
  if (typeof source !== 'object' || source === null || Array.isArray(source)) {
    return null;
  }
  const own: unknown = Reflect.get(source, 'own');
  return typeof own === 'string' && own.trim() !== '' ? own : null;
}

/** 一条中文和登记的出处有什么问题；没有问题返回 null。 */
function problem(en: string, zh: string, source: unknown, upstream: Upstream): string | null {
  if (reasonOf(source) !== null) {
    return null;
  }
  if (!Array.isArray(source)) {
    return '没有写出处，也没有写没照抄的原因';
  }
  const [repo, key, drop = ''] = source as unknown[];
  const found = REPOS.find((name) => name === repo);
  if (found === undefined || typeof key !== 'string' || typeof drop !== 'string') {
    return '出处写得不对';
  }
  const entry = upstream[found].get(key);
  if (entry === undefined) {
    return `${found} 里没有 ${key}`;
  }
  const original = drop === '' ? entry.zh : entry.zh.replace(new RegExp(`${drop}$`), '');
  if (shape(original) !== shape(zh)) {
    return `和 ${found} 的 ${key} 不一致：${original}`;
  }
  // 优先级更高的仓库里有同一句英文（不论它的键叫什么），译法里又没有现在这一种时，应当用它的。
  for (const higher of REPOS.slice(0, REPOS.indexOf(found))) {
    const others = [...upstream[higher].values()].filter((other) => sameEnglish(other.en, en));
    if (others.length > 0 && others.every((other) => shape(other.zh) !== shape(zh))) {
      return `${higher} 有同一句英文而且译法不同：${others[0]?.zh ?? ''}`;
    }
  }
  return null;
}

export function translationProblems(
  english: ReadonlyMap<string, string>,
  chinese: ReadonlyMap<string, string>,
  sources: unknown,
  upstream: Upstream,
): string[] {
  return [...english].flatMap(([key, en]) => {
    const source: unknown =
      typeof sources === 'object' && sources !== null ? Reflect.get(sources, key) : undefined;
    const found = problem(en, chinese.get(key) ?? '', source, upstream);
    return found === null ? [] : [`${key}：${found}`];
  });
}
