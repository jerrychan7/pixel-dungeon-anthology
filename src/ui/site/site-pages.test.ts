// 首页和 404 页面里手写的内容：网站地址、英文文字、和游戏界面相同的那几条词条。新写的。

import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { describe, expect, test } from 'vitest';
import { LANGUAGE_CODES } from '@shared/languages';
import { SITE_URL, SOURCE_URL } from '@shared/project-url';
import { en } from './i18n/en';

const root = join(import.meta.dirname, '../../..');
const read = (file: string): string => readFileSync(join(root, file), 'utf8');
const index = read('index.html');
const notFound = read('public/404.html');

// index.html 里 data-t 的值 → 英文词条。
const SHOWN: Readonly<Record<string, string>> = {
  title: en.Hub.title,
  language: en.Hub.language,
  close: en.Hub.close,
  unofficial: en.Hub.unofficial,
  unreviewed: en.Hub.unreviewed,
  sourceCode: en.Hub.sourceCode,
  licenses: en.Hub.licenses,
  pixelDungeonName: en.PixelDungeon.name,
  play: en.PixelDungeon.play,
  wiki: en.PixelDungeon.wiki,
  portedFrom: en.PixelDungeon.portedFrom.replace('{game}', 'Pixel Dungeon __PORTED_VERSION__'),
};

test.each([
  ['index.html', SITE_URL],
  ['original/index.html', `${SITE_URL}original/`],
])('%s 的规范地址是这一页的完整网址', (file, address) => {
  const found = [...read(file).matchAll(/<link rel="canonical" href="([^"]*)"/g)];
  expect(found.map(([, url]) => url)).toEqual([address]);
});

test('首页的标题、描述和源码链接', () => {
  expect(index).toContain(`<title>${en.Hub.pageTitle}</title>`);
  expect(index).toContain(`content="${en.Hub.description}"`);
  expect(index).toContain(`href="${SOURCE_URL}"`);
});

test('不跑脚本时看到的英文和词条一致', () => {
  const found = [...index.matchAll(/<([a-z0-9]+)[^<>]*?\sdata-t="(\w+)"[^<>]*>([^<]*)<\/\1/g)];
  expect(new Set(found.map(([, , key]) => key))).toEqual(new Set(Object.keys(SHOWN)));
  for (const [, , key = '', text = ''] of found) {
    expect([key, text.replaceAll(/\s+/g, ' ').trim()]).toEqual([key, SHOWN[key]]);
  }
});

describe('404.html', () => {
  test('链接写完整的网站地址，不引用别的文件', () => {
    const links = [...notFound.matchAll(/\s(?:href|src)="([^"]*)"/g)].map(([, url]) => url);
    expect(links).toEqual(['data:,', SITE_URL]);
    expect(notFound).not.toMatch(/url\(|@import|<script/);
  });
});

test.each([
  ['Hub.pageTitle', 'ui', 'App.pageTitle'],
  ['Hub.language', 'ui/windows', 'Language.label'],
  ['Hub.unreviewed', 'ui/windows', 'Language.unreviewed'],
  ['Hub.close', 'ui', 'App.close'],
  ['Hub.sourceCode', 'ui', 'About.sourceCode'],
  ['Hub.licenses', 'ui', 'About.licenses'],
  ['PixelDungeon.name', 'ui/pages', 'TitleScene.name'],
  ['PixelDungeon.play', 'ui/pages', 'TitleScene.play'],
  ['PixelDungeon.portedFrom', 'ui/pages', 'AboutScene.portedFrom'],
])('%s 在每种语言里都和游戏界面的 %s %s 一样', async (mine, dir, theirs) => {
  const lookup = async (file: string, key: string): Promise<unknown> => {
    const module: unknown = await import(/* @vite-ignore */ join(root, 'src', file));
    let node: unknown = Reflect.get(Object(module), file.endsWith('en.ts') ? 'en' : 'default');
    for (const part of key.split('.')) {
      node = Reflect.get(Object(node), part);
    }
    return node;
  };
  for (const code of LANGUAGE_CODES) {
    const game = await lookup(`${dir}/i18n/${code}.ts`, theirs);
    expect(typeof game).toBe('string');
    expect([code, await lookup(`ui/site/i18n/${code}.ts`, mine)]).toEqual([code, game]);
  }
});

// 游戏页标题里有的语言中英两份连写，当前语言的名字在全角括号里；别的语言整串就是名字。
test.each(LANGUAGE_CODES)('%s 的首页大标题和游戏页标题里这种语言的名字一样', async (code) => {
  const load = async (file: string): Promise<unknown> => {
    const module: unknown = await import(/* @vite-ignore */ join(root, 'src', file));
    return Reflect.get(Object(module), code === 'en' ? 'en' : 'default');
  };
  const game: unknown = Reflect.get(Object(await load(`ui/i18n/${code}.ts`)), 'App');
  const site: unknown = Reflect.get(Object(await load(`ui/site/i18n/${code}.ts`)), 'Hub');
  const full = String(Reflect.get(Object(game), 'pageTitle'));
  expect(Reflect.get(Object(site), 'title')).toBe(/（(.+)）$/.exec(full)?.[1] ?? full);
});

// 一个模块运行时引入的本项目模块。只引类型的 import 打包时去掉，不算。
function importsOf(file: string): string[] {
  const source = readFileSync(file, 'utf8');
  const found = source.matchAll(/^(?:import|export)\s+(?!type\s)(?:[^'";]*?\sfrom\s+)?'([^']+)'/gm);
  return [...found].flatMap(([, from = '']) => {
    const alias = /^@(logic|render|ui|platform|content|shared)\/(.*)$/.exec(from);
    let path: string;
    if (alias !== null) {
      path = join(root, 'src', alias[1] ?? '', alias[2] ?? '');
    } else if (from.startsWith('.')) {
      path = join(dirname(file), from);
    } else {
      return [];
    }
    if (/\.(css|png|json)(\?url)?$/.test(path)) {
      return [];
    }
    const module = ['', '.ts', '.tsx', '/index.ts']
      .map((end) => `${path}${end}`)
      .find((each) => existsSync(each) && statSync(each).isFile());
    if (module === undefined) {
      throw new Error(`${file} 引入的 ${from} 找不到。`);
    }
    return [module];
  });
}

test('首页的脚本连同它引入的共用模块，不带进规则代码和画图代码', () => {
  const seen = new Set([join(import.meta.dirname, 'main.ts')]);
  for (const file of seen) {
    for (const next of importsOf(file)) {
      seen.add(next);
    }
  }
  const reached = [...seen].map((file) => relative(root, file));
  expect(reached).toContain('src/shared/i18n.ts');
  expect(reached.filter((file) => /^src\/(logic|render)\//.test(file))).toEqual([]);
});
