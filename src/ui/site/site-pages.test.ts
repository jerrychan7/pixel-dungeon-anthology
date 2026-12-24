// 首页和 404 页面里手写的内容：网站地址、英文文字、和游戏界面相同的那几条词条。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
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
  portedFrom: en.PixelDungeon.portedFrom.replace('{game}', 'Pixel Dungeon __PORTED_VERSION__'),
};

test('首页的规范地址、标题和描述', () => {
  expect(index).toContain(`<link rel="canonical" href="${SITE_URL}" />`);
  expect(index).toContain(`<title>${en.Hub.title}</title>`);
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
  // 日语界面里游戏名是英文原名，术语对照表要求新写的词条把 dungeon 写成ダンジョン。
  const codes = LANGUAGE_CODES.filter((code) => !(mine === 'PixelDungeon.name' && code === 'ja'));
  for (const code of codes) {
    const game = await lookup(`${dir}/i18n/${code}.ts`, theirs);
    expect(typeof game).toBe('string');
    expect([code, await lookup(`ui/site/i18n/${code}.ts`, mine)]).toEqual([code, game]);
  }
});

test('首页的代码不引入规则代码和画图代码', () => {
  const directory = import.meta.dirname;
  const imports = readdirSync(directory)
    .filter((file) => file.endsWith('.ts') && !file.includes('.test.'))
    .flatMap((file) => [
      ...readFileSync(join(directory, file), 'utf8').matchAll(/from '([^']+)'/g),
    ]);
  expect(imports.filter(([, from]) => /@logic|@render/.test(from ?? ''))).toEqual([]);
});
