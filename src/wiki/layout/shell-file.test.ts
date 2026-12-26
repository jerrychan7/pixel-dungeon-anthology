// 共用文件的数据写出、读回，和把页首、页面列表拼进页面。

import { describe, expect, it } from 'vitest';
import {
  assembledPage,
  assemblePage,
  readShellData,
  SHELL_TAG,
  type ShellData,
  shellDataLine,
  shellOfPage,
} from './shell-file';

const data: ShellData = {
  lang: 'zh-Hans',
  game: 'wiki/original/',
  header:
    '<header><search data-url="~/assets/s.json"></search><ul class="languages" data-from-head></ul><a href="~/wiki/original/zh-Hans/" data-without-list>语言</a></header>',
  side: '<nav class="side"><a href="~/wiki/original/zh-Hans/potions/">药剂</a><a href="~/wiki/original/zh-Hans/food/">食物</a></nav>',
  languages: [
    ['en', 'English'],
    ['zh-Hans', '简体中文'],
    ['ja', '日本語'],
  ],
  own: { food: ['en', 'zh-Hans'] },
};

const PATH = 'wiki/original/zh-Hans/potions/index.html';

const pageOf = (name: string, alternates: number): string =>
  `<html lang="zh-Hans" data-page="${name}"><head>` +
  '<link rel="alternate" hreflang="en" href="x">'.repeat(alternates) +
  '<link rel="alternate" hreflang="x-default" href="x">' +
  `<script src="../../../../assets/wiki-shell-zh-Hans.0123456789.js"></script></head><body>${SHELL_TAG}<main></main></body></html>`;

describe('拼页面', () => {
  it('页首和页面列表插在调用那一行的位置，地址换成从本页出发的，当前页做标记', () => {
    const html = assemblePage(PATH, pageOf('potions', 3), data);
    expect(html).not.toContain(SHELL_TAG);
    expect(html).toContain('<body><header><search data-url="../../../../assets/s.json">');
    expect(html).toContain(
      '<a href="../../../../wiki/original/zh-Hans/potions/" aria-current="page">药剂</a>',
    );
    expect(html).toContain(
      '<a href="../../../../wiki/original/zh-Hans/food/">食物</a></nav><main>',
    );
  });

  it('<head> 里的语言齐全时语言列表留空', () => {
    const html = assemblePage(PATH, pageOf('potions', 3), data);
    expect(html).toContain('<ul class="languages" data-from-head></ul>');
    expect(html).toContain('data-without-list');
  });

  it.each([
    ['不收录的页面', 'potions', 0],
    ['首页', 'home', 3],
  ])('%s的语言列表直接写全', (_name, page, alternates) => {
    const html = assemblePage(PATH, pageOf(page, alternates), data);
    expect(html).not.toContain('data-from-head');
    expect(html).not.toContain('data-without-list');
    expect(html.match(/ data-language/g)).toHaveLength(3);
    expect(html).toContain('lang="zh-Hans" hreflang="zh-Hans" data-language aria-current="page"');
  });

  it('没有某种语言版本的页面，列表里不列那种语言', () => {
    const html = assemblePage(PATH, pageOf('food', 0), data);
    expect(html.match(/ data-language/g)).toHaveLength(2);
    expect(html).not.toContain('日本語');
  });

  it('要求写全时不看 <head>', () => {
    const html = assemblePage(PATH, pageOf('potions', 3), data, { allLanguages: true });
    expect(html.match(/ data-language/g)).toHaveLength(3);
  });

  it('按页面引用的文件读数据；没有引用、取不到、没有调用行时原样返回', () => {
    const script = `(() => {\n${shellDataLine(data)}\n})();\n`;
    expect(readShellData(script)).toEqual(data);
    expect(shellOfPage(PATH, pageOf('potions', 0))).toBe('assets/wiki-shell-zh-Hans.0123456789.js');
    const read = (): string => script;
    expect(assembledPage(PATH, pageOf('potions', 0), read)).toContain('<header>');
    expect(assembledPage(PATH, pageOf('potions', 0), () => undefined)).toContain(SHELL_TAG);
    expect(assembledPage(PATH, '<p></p>', read)).toBe('<p></p>');
  });
});
