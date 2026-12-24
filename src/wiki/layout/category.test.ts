import { describe, expect, it } from 'vitest';
import { LANGUAGE_CODES } from '@shared/languages';
import { trustedHtml } from '../core/html';
import { generateSite, type Site } from '../core/site';
import { storedCollect, testCategory } from '../core/testing';
import { layout } from '.';
import { headingFont } from './fonts';
import { fold, type SearchEntry, searcher } from './search';
import { frameLooseText, keepUnits } from './shell';

testCategory(layout);

describe('按名字搜索', () => {
  const find = searcher([
    ['Ring of Haste', 'Ring of Haste', 'a'],
    ['Pierścień łaski', 'War Hammer', 'b'],
    ['Kılıç', 'Sword', 'c'],
    ['治疗药水', 'Potion of Healing', 'd'],
    ['סם ריפוי', 'Potion of Frost', 'e'],
    ['جُرعة الشِّفاء', 'Potion of Might', 'f'],
    ['Đũa phép', 'Wand', 'g'],
    ['ポーション', 'Potion of Purity', 'h'],
  ]);
  const urls = (query: string): string[] => find(query).map((entry: SearchEntry) => entry[2]);

  it('不分变音符号和 ı、ł、đ 这类字母', () => {
    expect(urls('pierscien laski')).toEqual(['b']);
    expect(urls('KILIC')).toEqual(['c']);
    expect(urls('dua phep')).toEqual(['g']);
    expect(urls('جرعه الشفاء')).toEqual(['f']);
    expect(urls('الشفاو')).toEqual([]);
  });

  it('没有空格的语言按一段字找；片假名按平假名比，浊点不忽略', () => {
    expect(urls('药水')).toEqual(['d']);
    expect(urls('ぽーしょん')).toEqual(['h']);
    expect(urls('ほーしょん')).toEqual([]);
    expect(fold('Ａｂ’ｓ-Ｃ')).toBe('abs c');
  });

  it('英文名也能找，几个词可以换次序、可以连着写；名字对上的排在只有英文名对上的前面', () => {
    expect(urls('warhammer')).toEqual(['b']);
    expect(urls('healing potion')).toEqual(['d']);
    expect(urls('ha')).toEqual(['a', 'b']);
    expect(urls(' - ')).toEqual([]);
  });

  it('名字完全相同的排在只是开头相同的前面', () => {
    const swords = searcher([
      ['Miecz długi', 'Longsword', 'long'],
      ['Miecz', 'Sword', 'plain'],
    ]);
    expect(swords('miecz').map((entry) => entry[2])).toEqual(['plain', 'long']);
  });

  it('德语变音字母写成 ae、oe、ue 也能找；看不见的方向符号不算', () => {
    const german = searcher([
      ['Rüstung', 'Armor', 'armor'],
      ['سيف', 'Sword', 'sword'],
    ]);
    expect(german('ruestung')).toHaveLength(1);
    expect(german('rustung')).toHaveLength(1);
    expect(german('\u200Fسيف')).toHaveLength(1);
  });
});

describe('页面外壳', () => {
  // 第一个用到的检查才生成：这个分类的 data.txt 要等上面的快照检查第一次写出来。
  let cached: Site | null = null;
  const site = (): Site =>
    (cached ??= generateSite({
      languages: LANGUAGE_CODES.map((code) => ({ code })),
      siteUrl: 'https://example.test/sub/',
      collect: storedCollect,
    }));
  const page = (path: string): string => site().pages.find((one) => one.path === path)?.html ?? '';

  it('每一页都有回网站首页的链接，搜索框没有脚本时不显示', () => {
    for (const { path, html } of site().pages) {
      const root = '../'.repeat(path.split('/').length - 1);
      expect(html).toContain(`href="${root}"`);
    }
    expect(page('wiki/original/potions/index.html')).toMatch(/<search\s+hidden/);
  });

  it('从右往左的语言在根元素上写方向，目录页列出各语言版本', () => {
    expect(page('wiki/original/he/potions/index.html')).toContain('<html lang="he" dir="rtl">');
    expect(page('wiki/ar/index.html')).toContain(
      'hreflang="x-default" href="https://example.test/sub/wiki/"',
    );
  });

  it('数和后面的单位之间不换行', () => {
    const { pages } = generateSite({
      languages: [{ code: 'en' }],
      siteUrl: 'https://example.test/',
      categories: ['example'],
      collect: storedCollect,
    });
    const example = pages.find((one) => one.path.includes('/example/'))?.html ?? '';
    // 示例页有一句「Blocks 0 to 1 damage per hit」，两个数后面各跟一个词。
    expect(example).toContain('Blocks 0&nbsp;to 1&nbsp;damage');
  });

  it('标签名以数字结尾时，标签里的空格不动', () => {
    const body = '<h2 id="a" data-sub>1 turn</h2>';
    expect(String(keepUnits(trustedHtml(body)))).toBe('<h2 id="a" data-sub>1&nbsp;turn</h2>');
  });

  it('页首目录列出条目和小标题，超过 12 项时先收起来', () => {
    const combat = page('wiki/original/mechanics/combat/index.html');
    expect(combat).toContain('<li data-level="2"><a href="#attack-order">');
    expect(combat).toContain('<details open>');
    const weapons = page('wiki/original/weapons/index.html');
    expect(weapons).not.toContain('<details open>');
  });

  it('条目之外的内容各自加框，条目本身和没有条目的页面不动', () => {
    const section = '<section id="a"><section></section></section>';
    expect(frameLooseText(`<p>x</p>${section} <table></table>`)).toBe(
      `<div class="frame"><p>x</p></div>${section}<div class="frame"> <table></table></div>`,
    );
    expect(frameLooseText('<p>x</p>')).toBe('<p>x</p>');
  });

  it('标题字体每种语言一个，希伯来语 9 像素，阿拉伯语 10 像素', () => {
    expect([headingFont('en').size, headingFont('ja').size]).toEqual([12, 12]);
    expect([headingFont('he').size, headingFont('ar').size]).toEqual([9, 10]);
    const css = site().files.get('assets/wiki-style.css') ?? '';
    for (const code of LANGUAGE_CODES) {
      expect(css).toContain(`url(../fonts/${headingFont(code).name}.woff2)`);
    }
  });
});
