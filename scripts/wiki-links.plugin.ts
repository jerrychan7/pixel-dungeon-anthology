// vite 插件：游戏里的 wiki 链接要的那张表。原版没有内置 wiki。新写的。
// 表从 wiki 自己的锚点表生成，经 `virtual:wiki-links` 交给界面，游戏的脚本里不带 wiki 的代码。
// 键是游戏逻辑给出的「这个窗口讲的是什么」（见 src/logic/queries/subject.ts），值是「页面#锚点」，
// 整页的链接没有 #。表里没有的键，窗口里不放链接。

import type { Plugin } from 'vite';
import { ANCHORS, SAME_AS } from '../src/wiki/core/anchors.ts';
import { TERRAIN_ANCHORS } from '../src/wiki/core/terrain-anchors.ts';
import { isPage, pagePath, routes } from '../src/wiki/core/pages.ts';
import { LANGUAGE_CODES, type LanguageCode } from '../src/shared/languages.ts';

const MODULE = 'virtual:wiki-links';

/** 这些前缀的条目有自己的窗口。状态、附魔和刻印没有窗口，楼层和房间不由类决定。 */
const SHOWN = /^(items\.(?!weapon\.enchantments\.|armor\.glyphs\.)|plants\.|actors\.mobs\.)/;

/** 玩家还认不出种类的药剂、卷轴、法杖和戒指，只链到这一类的整页。 */
const KINDS = ['potions', 'scrolls', 'wands', 'rings'] as const;

/** 查看地形时链到房间页的几种地形。 */
const ROOM_TERRAIN = {
  WELL: 'rooms.MAGIC_WELL',
  ALCHEMY: 'rooms.LABORATORY',
} as const;

function target(id: string): string {
  const found = ANCHORS[id];
  if (found === undefined) {
    throw new Error(`锚点表里没有 ${id}。`);
  }
  return `${found[0]}#${found[1]}`;
}

export function wikiLinkTable(): Record<string, string> {
  const entries: [string, string][] = [
    ...Object.keys(ANCHORS)
      .filter((id) => SHOWN.test(id))
      .map((id): [string, string] => [id, target(id)]),
    ...Object.entries(SAME_AS)
      .filter(([id]) => SHOWN.test(id))
      .map(([id, same]): [string, string] => [id, target(same)]),
    ...KINDS.map((page): [string, string] => [page, page]),
    ...Object.entries(TERRAIN_ANCHORS).map(([name, anchor]): [string, string] => [
      `terrain.${name}`,
      `floors#${anchor}`,
    ]),
    ...Object.entries(ROOM_TERRAIN).map(([name, id]): [string, string] => [
      `terrain.${name}`,
      target(id),
    ]),
  ];
  return Object.fromEntries(entries);
}

/**
 * 游戏能给出的每个链接在生成出的页面里都要有页面和锚点，每种语言都查。
 * pages 是生成出的全部页面，languages 是这次生成了哪些语言。
 */
export function checkGameLinks(
  pages: readonly { readonly path: string; readonly html: string }[],
  languages: readonly LanguageCode[] = LANGUAGE_CODES,
  table: Readonly<Record<string, string>> = wikiLinkTable(),
): string[] {
  const html = new Map(pages.map((page) => [page.path, page.html]));
  const made = new Set(routes(languages).map((route) => route.path));
  const problems: string[] = [];
  // 多个键可以指到同一处，只查一次。首页是标题页和菜单里的链接。
  for (const link of new Set(['', ...Object.values(table)])) {
    const [page = '', anchor] = link.split('#');
    for (const language of languages) {
      if (!isPage(page)) {
        throw new Error(`没有 ${page} 这一页。`);
      }
      const path = pagePath(page, language);
      const found = made.has(path) ? html.get(`${path}index.html`) : undefined;
      if (found === undefined) {
        problems.push(`游戏里的链接指到的页面不存在：${path}`);
      } else if (anchor !== undefined && !found.includes(` id="${anchor}"`)) {
        problems.push(`游戏里的链接指到的锚点不存在：${path}#${anchor}`);
      }
    }
  }
  // 同一页上的几个锚点缺页时是同一句话。
  return [...new Set(problems)];
}

export function wikiLinks(): Plugin {
  const resolved = `\0${MODULE}`;
  return {
    name: 'wiki-links',
    resolveId(id) {
      return id === MODULE ? resolved : undefined;
    },
    load(id) {
      return id === resolved ? `export default ${JSON.stringify(wikiLinkTable())};` : undefined;
    },
  };
}
