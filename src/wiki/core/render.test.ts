import { describe, expect, it } from 'vitest';
import { contentsOf, createContext } from './context';
import { digestOf, draftProblems } from './draft-format';
import { common } from './draft';
import { emphasize, fill, html, percent, range, table } from './html';
import { checkLinks } from './links';
import { markdownProblems, renderMarkdown, rulesProblems } from './markdown';
import { pageLanguage, pagePath, relativeUrl } from './pages';
import { sharedProblems } from './shared-check';
import { openScene } from './scene';
import { TEST_ATLAS } from './testing';

const context = (language: 'en' | 'ar' | 'zh-Hant' | 'ja') => {
  openScene();
  return createContext({
    language,
    page: 'potions',
    shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
    category: 'potions-scrolls',
    drafts: new Map(),
    atlas: TEST_ATLAS,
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
    expect(String(ctx.heading(html`<i>${'a & b'}</i>`))).toBe('<h2 data-sub><i>a &amp; b</i></h2>');
    expect(ctx.headings).toEqual(['a & b']);
    expect(() => ctx.entry('items.potions.PotionOfMight', '')).toThrow('空');
  });
});

describe('小标题的级别和目录', () => {
  it('条目外是 h2，条目里是 h3，带锚点的进目录', () => {
    const ctx = context('en');
    const outside = ctx.heading('Rules', 'rules');
    const inside = ctx.entry(
      'items.potions.PotionOfMight',
      html`${ctx.heading('a & b', 'might-rules')}${ctx.heading('plain')}`,
    );
    expect(String(outside)).toBe('<h2 id="rules" data-sub>Rules</h2>');
    expect(String(inside)).toContain('<h3 id="might-rules" data-sub>a &amp; b</h3><h3 data-sub>');
    expect(contentsOf(html`${outside}${inside}`)).toEqual([
      { anchor: 'rules', title: 'Rules', level: 2 },
      { anchor: 'potion-of-might', title: 'Potion of Might', level: 2 },
      { anchor: 'might-rules', title: 'a & b', level: 3 },
    ]);
    expect(() => ctx.heading('again', 'rules')).toThrow('两次');
    expect(() => ctx.heading('x', 'Bad Anchor')).toThrow('小写');
  });

  it('机制说明的标题没写锚点、重复、两种语言不同时报', () => {
    expect(() => renderMarkdown('## 标题', {}, context('en'))).toThrow('锚点');
    const out = String(renderMarkdown('## A {#a}\n\n### B {#b}', {}, context('en')));
    expect(out).toBe('<h2 id="a" data-sub>A</h2><h3 id="b" data-sub>B</h3>');
    expect(
      markdownProblems({ en: '## A {#a-2}\n## B', 'zh-Hans': '## 甲 {#x}\n## 乙 {#x}' }),
    ).toEqual([
      'en 的标题「B」没有写 {#锚点}',
      'zh-Hans 里锚点 x 写了两次',
      'zh-Hans 的标题锚点和 en 不一样',
    ]);
  });
});

describe('游戏说明里的强调', () => {
  it('一对下划线换成 strong，标记里的下划线不动', () => {
    const body = html`<p title="${'a_b_c'}">${'deals _damage_ to a_b'}</p>`;
    expect(String(emphasize(body))).toBe(
      '<p title="a_b_c">deals <strong>damage</strong> to a_b</p>',
    );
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
  const file = 'logic/items/wands/WandOfLightning.ts';

  it('有文字的每一节要写依据的规则文件，摘要对不上时报', () => {
    const good = `<!-- rules: ${file} | digest: ${digestOf([file])} -->`;
    const stale = `<!-- rules: ${file} | digest: 000000000000 -->`;
    expect(rulesProblems({ en: `## A {#a}\n${good}\ntext\n### B {#b}\nmore` })).toEqual([]);
    expect(rulesProblems({ en: '## A {#a}\ntext' })).toHaveLength(1);
    expect(rulesProblems({ en: `## A {#a}\n${good}\nx\n## B {#b}\ny` })).toHaveLength(1);
    expect(rulesProblems({ en: `${stale}\n## A {#a}\ny` })).toEqual([
      expect.stringContaining(digestOf([file])),
    ]);
    expect(rulesProblems({ en: '<!-- rules: logic/none.ts | digest: ab -->\ny' })).toEqual([
      expect.stringContaining('读不到'),
    ]);
    expect(String(renderMarkdown(`${good}\ny`, {}, context('en')))).toBe('<p>y</p>');
  });

  const source =
    '## 标题 {#first-part}\n第一行\n第二行 {a.b} **粗**\n\n- [法杖](page:wands)\n\n|x|y|\n|-|-|\n|1|2|';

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
    const rules = `<!-- rules: ${file} | digest: ${digestOf([file])} -->\n`;
    expect(markdownProblems({ en: `${rules}{a} and 3`, 'zh-Hans': `${rules}{b}` })).toEqual([
      'zh-Hans 用的占位符和 en 不一样',
      'en 正文里直接写了数字 3',
    ]);
    expect(markdownProblems({ en: `${rules}x 3` }, ['3'])).toEqual([]);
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

describe('页首收起的通用规则', () => {
  it('默认收起，标题和正文照给；正文为空时抛错', () => {
    const ctx = context('en');
    const out = String(ctx.rules('General rules', ctx.common('timerRestarts')));
    expect(out).toContain('<details class="rules">');
    expect(out).toContain('<summary>General rules</summary>');
    expect(out).toContain('durations do not add up');
    expect(String(ctx.common('shopFloor21'))).toContain('floor <bdi dir="ltr">21</bdi>');
    expect(String(ctx.common('pickupNote'))).not.toContain('{');
    expect(() => ctx.rules('x', '')).toThrow('通用规则');
  });
});

describe('链到别的页的某一节', () => {
  it('地址带锚点，同一页只写锚点', () => {
    const ctx = context('en');
    expect(String(ctx.pageLink('mechanics/levelling', 'x', 'enchantment-loss'))).toContain(
      'href="../mechanics/levelling/#enchantment-loss"',
    );
    expect(String(ctx.pageLink('potions', 'x', 'top'))).toContain('href="#top"');
  });

  it('那一页没有这个锚点时整站生成报问题', () => {
    const problems = checkLinks(
      [
        { path: 'wiki/original/a/index.html', html: '<a href="../b/#nothing">x</a>' },
        { path: 'wiki/original/b/index.html', html: '<h2 id="other">y</h2>' },
      ],
      {
        game: 'wiki/original/',
        unfinished: new Set(),
        absent: new Set(),
        files: new Set(),
        source: 'https://example.test/',
      },
    );
    expect(problems).toEqual(['wiki/original/a/index.html：链接 ../b/#nothing 指到的锚点不存在']);
  });
});

describe('图从大图上切', () => {
  const ref = { sheet: 'items.png', x: 32, y: 16, width: 16, height: 16 };

  it('背景位置是原图在大图里的位置加图块在原图里的位置，背景大小按整张大图放大', () => {
    const atlas = { ...TEST_ATLAS, images: { 'items.png': [100, 200, 128, 112] as const } };
    openScene();
    const ctx = createContext({
      language: 'en',
      page: 'potions',
      shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
      category: 'potions-scrolls',
      drafts: new Map(),
      atlas,
    });
    const out = String(ctx.sprite(ref, '', 2));
    expect(out).toContain('background-image:url(../../../original-assets/atlas-test.webp)');
    expect(out).toContain('background-position:-264px -432px');
    expect(out).toContain(`background-size:${atlas.width * 2}px ${atlas.height * 2}px`);
    expect(out).toContain('width:32px;height:32px');
  });

  it('大图里没有的原图、超出原图的图块都抛错', () => {
    const ctx = context('en');
    expect(() => ctx.sprite({ ...ref, sheet: 'none.png' })).toThrow('none.png');
    expect(() => ctx.sprite({ ...ref, x: 120 })).toThrow('超出了原图');
    expect(() => ctx.sprite({ ...ref, y: -1 })).toThrow('超出了原图');
  });
});
