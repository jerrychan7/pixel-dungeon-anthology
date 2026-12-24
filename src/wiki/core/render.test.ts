import { describe, expect, it } from 'vitest';
import { createContext } from './context';
import { draftProblems } from './draft-format';
import { common } from './draft';
import { fill, html, percent, range, table } from './html';
import { checkLinks } from './links';
import { markdownProblems, renderMarkdown } from './markdown';
import { pageLanguage, pagePath, relativeUrl } from './pages';
import { sharedProblems } from './shared-check';
import { openScene } from './scene';

const context = (language: 'en' | 'ar' | 'zh-Hant' | 'ja') => {
  openScene();
  return createContext({
    language,
    page: 'potions',
    shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
    category: 'potions-scrolls',
    drafts: new Map(),
  });
};

describe('html', () => {
  it('填进去的字符串转义，Html 原样接上', () => {
    const inner = html`<b>${'<a href="x">&'}</b>`;
    expect(String(html`<p>${inner}${[1, null, false]}</p>`)).toBe(
      '<p><b>&lt;a href=&quot;x&quot;&gt;&amp;</b>1</p>',
    );
    expect(String(fill('{a} & {b}', { a: inner, b: '<' }))).toBe(`${String(inner)} &amp; &lt;`);
    expect(() => fill('{a}', {})).toThrow('{a}');
  });

  it('范围和百分数从左往右', () => {
    expect(String(range(1, 5))).toBe('<bdi dir="ltr">1–5</bdi>');
    expect(String(range(3, 3))).toBe('<bdi dir="ltr">3</bdi>');
    expect(String(percent(10 / 42))).toBe('<bdi dir="ltr">23.8%</bdi>');
    expect(String(percent(0.0001))).toBe('<bdi dir="ltr">&lt;0.1%</bdi>');
    expect(String(table(['a'], [['b']]))).toContain('<div class="scroll">');
  });
});

describe('地址', () => {
  it('英文不带语言一段，相对地址从本页目录算', () => {
    expect(pagePath('potions', 'en')).toBe('wiki/original/potions/');
    expect(pagePath('', 'ja')).toBe('wiki/original/ja/');
    expect(relativeUrl('wiki/original/ja/potions/', 'wiki/original/ja/wands/')).toBe('../wands/');
    expect(relativeUrl('wiki/original/potions/', 'assets/wiki-style.css')).toBe(
      '../../../assets/wiki-style.css',
    );
    expect(relativeUrl('wiki/original/', 'wiki/original/')).toBe('./');
  });

  it('没有某种语言的机制说明时繁体退到简体，别的退到英文', () => {
    expect(pageLanguage('mechanics/hunger', 'zh-Hant')).toBe('zh-Hans');
    expect(pageLanguage('mechanics/hunger', 'ja')).toBe('en');
    expect(pageLanguage('potions', 'ja')).toBe('ja');
  });

  it('链到退回语言的页面时注明语言', () => {
    expect(String(context('zh-Hant').pageLink('mechanics/hunger'))).toContain(
      '../../zh-Hans/mechanics/hunger/',
    );
    expect(String(context('zh-Hant').pageLink('mechanics/hunger'))).toContain('简体中文');
  });

  it('同一页的链接只写锚点，指到没有条目的编号时抛错', () => {
    const ctx = context('en');
    expect(String(ctx.link('items.potions.PotionOfMight', 'x'))).toBe(
      '<a href="#potion-of-might">x</a>',
    );
    expect(String(ctx.link('items.wands.WandOfBlink', 'x'))).toBe(
      '<a href="../wands/#wand-of-blink">x</a>',
    );
    expect(() => ctx.link('items.potions.PotionOfNothing')).toThrow('PotionOfNothing');
  });
});

describe('小标题和草稿占位符', () => {
  it('小标题可以传渲染好的文字，只转义一次，字体用的文字不带标记', () => {
    const ctx = context('en');
    expect(String(ctx.heading(html`<i>${'a & b'}</i>`))).toBe('<h3><i>a &amp; b</i></h3>');
    expect(ctx.headings).toEqual(['a & b']);
    expect(() => ctx.entry('items.potions.PotionOfMight', '')).toThrow('空');
  });
});

describe('单复数', () => {
  it('数量是一时用单数，别的语言跟着英文，中文只有一种', () => {
    const turns = (language: 'en' | 'ja', n: number) =>
      String(context(language).common('turns', { n }));
    expect(turns('en', 1)).toBe('1 turn');
    expect(turns('en', 2)).toBe('2 turns');
    expect(turns('ja', 1)).toBe('1 turn');
    expect(String(context('en').common('turns', { n: range(1, 3) }))).toContain('turns');
  });
});

describe('共用数据的检查', () => {
  it('编号、状态页和草稿键不存在时报', () => {
    const source = {
      buff: 'actors.buffs.Nothing',
      from: { draft: 'effects' as const, key: 'none' },
      turns: null,
      strength: null,
      chance: 1,
      sampled: false,
      condition: null,
      byLevel: null,
    };
    expect(sharedProblems({ buffSources: [source] }, new Map())).toHaveLength(3);
  });
});

describe('机制说明', () => {
  const source =
    '# 标题\n第一行\n第二行 {a.b} **粗**\n\n- [法杖](page:wands)\n\n|x|y|\n|-|-|\n|1|2|';

  it('渲染标题、段落、列表、表格，占位符填上，标题记下来', () => {
    const ctx = context('en');
    const out = String(renderMarkdown(source, { 'a.b': 7 }, ctx));
    expect(ctx.headings).toEqual(['标题']);
    expect(out).toContain('<p>第一行第二行 <bdi dir="ltr">7</bdi> <strong>粗</strong></p>');
    expect(out).toContain('<li><a href="../wands/">法杖</a></li>');
    expect(out).toContain('<th>x</th>');
    expect(() => renderMarkdown('{c}', {}, ctx)).toThrow('{c}');
  });

  it('两种语言的占位符不同、正文直接写数字时报', () => {
    expect(markdownProblems({ en: '{a} and 3', 'zh-Hans': '{b}' })).toEqual([
      'zh-Hans 用的占位符和 en 不一样',
      'en 正文里直接写了数字 3',
    ]);
    expect(markdownProblems({ en: 'x 3' }, ['3'])).toEqual([]);
  });
});

describe('草稿检查', () => {
  it('共用标签没有问题', () => {
    expect(draftProblems(common)).toEqual([]);
  });

  it('缺译、占位符、数字、摘要不对都报', () => {
    const rules = { files: ['logic/items/wands/WandOfLightning.ts'], digest: 'old' };
    const problems = draftProblems({
      a: { en: '', 'zh-Hans': '甲' },
      b: { en: '{n} turns', 'zh-Hans': '回合' },
      c: { en: 'deals 5', 'zh-Hans': '造成伤害', rules },
    });
    expect(problems).toHaveLength(4);
    expect(problems.at(-1)).toMatch(/改过.*'[0-9a-f]{12}'/);
  });
});

describe('checkLinks', () => {
  const rules = {
    game: 'wiki/original/',
    unfinished: new Set(['wiki/original/wands/']),
    absent: new Set(['wiki/original/rings/']),
    files: new Set(['assets/wiki-style.css']),
    source: 'https://github.com/x',
  };
  const page = (path: string, html: string) => ({ path, html });

  it('页面、锚点和文件不存在时报；没做完和没生成的页面放过', () => {
    const problems = checkLinks(
      [
        page(
          'wiki/original/potions/index.html',
          '<a href="#a">1</a><a href="../wands/#gone">2</a><a href="../rings/#x">3</a>' +
            '<a href="#gone">4</a><a href="../nothing/">5</a>' +
            '<link rel="stylesheet" href="../../../assets/wiki-style.css" /><i id="a"></i>' +
            '<span style="background-image:url(../../../assets/wiki-none.png)"></span>',
        ),
        page('wiki/original/wands/index.html', ''),
      ],
      rules,
    );
    expect(problems.map((line) => line.split('链接 ')[1]?.split(' ')[0])).toEqual([
      '#gone',
      '../nothing/',
      '../../../assets/wiki-none.png',
    ]);
  });
});
