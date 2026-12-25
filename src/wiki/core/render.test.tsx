import type { JSX } from '@solidjs/web';
import { describe, expect, it } from 'vitest';
import { Intro, ItemIntro, MobIntro } from '../components/Intro';
import { EntryLink, PageLink, StatusLink } from '../components/links';
import { EntryLinks, List, Names } from '../components/List';
import { Markdown } from '../components/Markdown';
import {
  ltr,
  percent,
  percentRange,
  range,
  signed,
  times,
  Turns,
  wholePercent,
} from '../components/numbers';
import { Entry, Heading, Rules, Section } from '../components/sections';
import { mobPicture, Sprite } from '../components/Sprite';
import { Facts, Table } from '../components/Table';
import { checkBody, contentsOf, emphasize, listedOf } from './body';
import { common } from './draft';
import { digestOf, draftProblems } from './draft-format';
import { fill } from './fill';
import { floorSpans } from './floor-spans';
import { checkLinks } from './links';
import { markdownProblems, rulesProblems } from './markdown';
import { markupOf, plainText, scriptCode, scriptData } from './markup';
import { markupIn } from './page-context';
import { createPageInfo, type PageOptions } from './page-info';
import { MECHANICS_LANGUAGES, pageLanguage, pagePath, relativeUrl } from './pages';
import { sharedProblems } from './shared-check';
import { openScene } from './scene';
import { NO_SHARED, TEST_ATLAS } from './testing';

const options = (language: 'en' | 'ar' | 'zh-Hans' | 'zh-Hant' | 'ja'): PageOptions => {
  openScene();
  return {
    language,
    page: 'potions',
    shared: NO_SHARED,
    category: 'potions-scrolls',
    drafts: new Map(),
    atlas: TEST_ATLAS,
  };
};
const english = (view: Parameters<typeof markupIn>[1]): string =>
  markupIn(createPageInfo(options('en')), view);

describe('组件变成 HTML', () => {
  it('填进去的文字和属性都转义，不会变成标签', () => {
    const text = '<a href="x">&\'';
    expect(markupOf(() => <b title={text}>{text}</b>)).toBe(
      `<b title="&lt;a href=&quot;x&quot;>&amp;'">&lt;a href="x">&amp;'</b>`,
    );
    expect(plainText(<b title="a > b">{text}</b>)).toBe(text);
  });

  it('没有注释和编号，挨着的文字直接接上，空值不显示', () => {
    const parts = ['a', 'b', 1, null, undefined, false];
    expect(markupOf(() => <p>{parts}</p>)).toBe('<p>ab1</p>');
    expect(
      markupOf(() => (
        <>
          {parts[0]}
          {parts[1]} c<br />
        </>
      )),
    ).toBe('ab c<br>');
  });

  it('属性：样式变量、只写名字的、不写出的、写成文字 false 的', () => {
    const missing: string | undefined = undefined;
    expect(
      markupOf(() => (
        <p style={{ '--row': 2, width: '4px' }} data-x hidden={false} lang={missing}>
          <input aria-current="false" spellcheck="false" />
        </p>
      )),
    ).toBe(
      '<p style="--row:2;width:4px" data-x><input aria-current="false" spellcheck="false"></p>',
    );
  });

  it('写死的箭头、中文和表情原样输出，尖括号仍然转义，脚本里的内容不动', () => {
    expect(
      markupOf(() => (
        <p title="→ 中">
          a → 中文 – 😀 &lt;<b>{'&#8594;'}</b>
        </p>
      )),
    ).toBe('<p title="→ 中">a → 中文 – 😀 &lt;<b>&amp;#8594;</b></p>');
    expect(plainText(<i>1 → 2</i>)).toBe('1 → 2');
    expect(markupOf(() => <script innerHTML={'"&#8594;"'} />)).toBe('<script>"&#8594;"</script>');
  });

  it('占位符填组件，缺值时抛错', () => {
    expect(markupOf(() => fill('{a} & {b}', { a: <i>1</i>, b: '<' }))).toBe('<i>1</i> &amp; &lt;');
    expect(() => fill('{a}', {})).toThrow('{a}');
  });

  it('范围和百分数从左往右', () => {
    expect(markupOf(() => range(1, 5))).toBe('<bdi dir="ltr">1–5</bdi>');
    expect(markupOf(() => range(3, 3))).toBe('<bdi dir="ltr">3</bdi>');
    expect(markupOf(() => percent(10 / 42))).toBe('<bdi dir="ltr">23.8%</bdi>');
    expect(markupOf(() => percent(0.0001))).toBe('<bdi dir="ltr">&lt;0.1%</bdi>');
  });

  it('有表头的表格和没有表头的几项数值，写出来太长的值自己占一行', () => {
    expect(markupOf(() => <Table head={['a']} rows={[['b']]} />)).toBe(
      '<div class="scroll"><table><thead><tr><th>a</th></tr></thead><tbody><tr><td>b</td></tr></tbody></table></div>',
    );
    const facts = (value: JSX.Element) => markupOf(() => <Facts rows={[['a', value]]} />);
    expect(facts(1)).toBe(
      '<table class="facts"><tbody><tr><th scope="row">a</th><td>1</td></tr></tbody></table>',
    );
    // 汉字算两个字母宽，标签不算。
    expect(facts('x'.repeat(20))).not.toContain('class="long"');
    expect(facts(<b>{'字'.repeat(10)}</b>)).not.toContain('class="long"');
    expect(facts('字'.repeat(11))).toContain('<tr class="long">');
  });
});

describe('几个分类都用的写法', () => {
  const shown = (language: Parameters<typeof options>[0], view: Parameters<typeof markupIn>[1]) =>
    markupIn(createPageInfo(options(language)), view);

  it('名字连成一行：按语言用顿号或逗号', () => {
    const items = ['a', <b>b</b>, 'c'];
    expect(shown('zh-Hans', () => <Names items={items} />)).toBe('a、<b>b</b>、c');
    expect(shown('zh-Hant', () => <Names items={items} />)).toBe('a、<b>b</b>、c');
    expect(shown('zh-Hant', () => <Names items={items} traditional />)).toBe('a、<b>b</b>、c');
    expect(shown('ja', () => <Names items={items} traditional />)).toBe('a、<b>b</b>、c');
    expect(shown('en', () => <Names items={items} />)).toBe('a, <b>b</b>, c');
    const ids = ['items.potions.PotionOfMight', 'items.potions.PotionOfFrost'];
    expect(english(() => <EntryLinks ids={ids} />)).toBe(
      '<a href="#potion-of-might">Potion of Might</a>, <a href="#potion-of-frost">Potion of Frost</a>',
    );
    expect(english(() => <StatusLink name="Burning" />)).toMatch(
      /^<a href="..\/effects\/#burning">[^<]+<\/a>$/,
    );
  });

  it('回合数：数原样写，范围和 ltr 套上标记，一回合用单数', () => {
    expect(english(() => <Turns n={1} />)).toBe('1 turn');
    expect(english(() => <Turns n={ltr(2)} />)).toBe('<bdi dir="ltr">2</bdi> turns');
    expect(english(() => <Turns n={{ min: 1, max: 3 }} />)).toBe('<bdi dir="ltr">1–3</bdi> turns');
  });

  it('负号平常是连字符，也可以用 U+2212', () => {
    expect(plainText([signed(2), ' ', signed(-1), ' ', signed(-1, '\u2212')])).toBe(
      '+2 -1 \u22121',
    );
  });

  it('概率和倍数：只写整数的、写成一段的、写出来一样时只写一个', () => {
    expect(plainText(wholePercent(0.126))).toBe('13%');
    expect(plainText(percentRange(0.1, 0.25))).toBe('10%–25%');
    expect(plainText(percentRange(0.1, 0.10001))).toBe('10%');
    expect(plainText(percentRange(0.121, 0.124, wholePercent))).toBe('12%');
    expect(plainText(times(1.5))).toBe('×1.5');
    expect(floorSpans([1, 2, 3, 6, 8, 9])).toEqual(['1–3', '6', '8–9']);
    expect(floorSpans([])).toEqual([]);
  });

  it('条目开头：图在前，说明在后，说明可以换；标题已经写着名字，图不带名字', () => {
    const potion = english(() => <ItemIntro id="items.potions.PotionOfMight" />);
    expect(potion).toMatch(
      /^<span class="slot"><span class="sprite item-potion-\w+"[^>]*><\/span><\/span><p class="about">/,
    );
    expect(potion).not.toContain('aria-');
    const rat = english(() => <MobIntro id="actors.mobs.Rat">x</MobIntro>);
    expect(rat).toMatch(/class="sprite mob-rat".*<\/span><p class="about">x<\/p>$/);
    expect(english(() => <Intro>x</Intro>)).toBe('<p class="about">x</p>');
    expect(() => english(() => <MobIntro id="items.potions.PotionOfMight" />)).toThrow('不是怪物');
  });

  it('条目和带锚点的一节的图记在它的锚点下，页首目录和页首画面用它', () => {
    const page = createPageInfo(options('en'));
    const rat = mobPicture('actors.mobs.Rat');
    markupIn(page, () => (
      <>
        <Entry id="items.potions.PotionOfMight">
          <Intro picture={rat} />
        </Entry>
        <Section anchor="some-part" title="x">
          <Intro picture={rat} />
        </Section>
        <Section title="y">
          <Intro picture={rat} />
        </Section>
        <Intro picture={rat} />
      </>
    ));
    expect([...page.entryPictures.keys()]).toEqual(['potion-of-might', 'some-part']);
    expect(page.entryPictures.get('some-part')).toEqual(rat);
    // 同一张图只站一个，指到第一节。
    expect([...page.standing.values()]).toEqual([{ anchor: 'potion-of-might', picture: rat }]);
  });

  it('站到页首画面里的图和目录的图各记各的，同一个 kind 只站第一个', () => {
    const page = createPageInfo(options('en'));
    const rat = mobPicture('actors.mobs.Rat');
    const other = { ...rat, x: rat.x + rat.width };
    page.stand('first', rat, 'level');
    page.stand('second', other, 'level');
    page.stand('third', other);
    expect([...page.standing.values()].map(({ anchor }) => anchor)).toEqual(['first', 'third']);
    expect(page.entryPictures.size).toBe(0);
  });
});

describe('写进 <script> 的内容', () => {
  it('数据里的 < 换成 JSON 的写法，读出来不变', () => {
    const data = { name: '</script><!-- a & "b"' };
    const written = markupOf(() => <script type="application/json" innerHTML={scriptData(data)} />);
    const [, inside = ''] = /<script[^>]*>(.*)<\/script>$/.exec(written) ?? [];
    expect(inside).not.toContain('<');
    expect(JSON.parse(inside)).toEqual(data);
  });

  it('代码原样写出，会让标签提前结束时抛错', () => {
    expect(scriptCode('if (a < b && c) {}')).toBe('if (a < b && c) {}');
    expect(() => scriptCode('"</SCRIPT>"')).toThrow('</SCRIPT');
    expect(() => scriptCode('"<!--"')).toThrow('<!--');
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
    const own = (code: 'zh-Hant' | 'ja') => MECHANICS_LANGUAGES.includes(code);
    expect(pageLanguage('mechanics/hunger', 'zh-Hant')).toBe(
      own('zh-Hant') ? 'zh-Hant' : 'zh-Hans',
    );
    expect(pageLanguage('mechanics/hunger', 'ja')).toBe(own('ja') ? 'ja' : 'en');
    expect(pageLanguage('potions', 'ja')).toBe('ja');
  });

  it('链到退回语言的页面时注明语言', () => {
    const page = createPageInfo(options('zh-Hant'));
    const link = markupIn(page, () => <PageLink page="mechanics/hunger" />);
    if (MECHANICS_LANGUAGES.includes('zh-Hant')) {
      expect(link).toMatch(/^<a href="..\/mechanics\/hunger\/">[^<]+<\/a>$/);
    } else {
      expect(link).toMatch(
        /^<a href="..\/..\/zh-Hans\/mechanics\/hunger\/">[^<]+<\/a> \(<span lang="zh-Hans">简体中文<\/span>\)$/,
      );
    }
  });

  it('同一页的链接只写锚点，指到没有条目的编号时抛错', () => {
    expect(english(() => <EntryLink id="items.potions.PotionOfMight">x</EntryLink>)).toBe(
      '<a href="#potion-of-might">x</a>',
    );
    expect(english(() => <EntryLink id="items.wands.WandOfBlink" />)).toBe(
      '<a href="../wands/#wand-of-blink">Wand of Blink</a>',
    );
    expect(() => english(() => <EntryLink id="items.potions.PotionOfNothing" />)).toThrow(
      'PotionOfNothing',
    );
  });
});

describe('小标题的级别和目录', () => {
  it('条目外是 h2，条目里是 h3，带锚点的进目录', () => {
    // 小标题写在另一个组件里、放在列表里，级别也跟着位置。
    const Part = () => <Heading anchor="might-rules">a & b</Heading>;
    const body = english(() => (
      <>
        <Heading anchor="rules">Rules</Heading>
        <Entry id="items.potions.PotionOfMight">
          <Part />
          {['plain'].map((text) => (
            <Heading depth={1}>{text}</Heading>
          ))}
        </Entry>
      </>
    ));
    expect(body).toBe(
      '<h2 id="rules">Rules</h2><section id="potion-of-might"><h2>Potion of Might</h2>' +
        '<h3 id="might-rules">a &amp; b</h3><h4>plain</h4></section>',
    );
    expect(contentsOf(body)).toEqual([
      { anchor: 'rules', title: 'Rules', level: 2 },
      { anchor: 'potion-of-might', title: 'Potion of Might', level: 2 },
      { anchor: 'might-rules', title: 'a & b', level: 3 },
    ]);
  });

  it('锚点写了两次、不是小写时抛错', () => {
    const twice = () => ['x', 'y'].map((text) => <Heading anchor="rules">{text}</Heading>);
    expect(() => english(twice)).toThrow('两次');
    expect(() => english(() => <Heading anchor="Bad Anchor">x</Heading>)).toThrow('小写');
  });

  // 生成一段并做生成页面时的检查。
  const checked = (view: Parameters<typeof markupIn>[1]) => (): void => {
    const page = createPageInfo(options('en'));
    checkBody(markupIn(page, view), page.anchors);
  };
  const id = 'items.potions.PotionOfMight';

  it('条目没有正文、先算好小标题再放进条目、别的东西是空的时抛错', () => {
    expect(checked(() => <Entry id={id}>{''}</Entry>)).toThrow('空');
    expect(
      checked(() => {
        const early = <Heading>early</Heading>;
        return <Entry id={id}>{early}</Entry>;
      }),
    ).toThrow('early');
    expect(checked(() => <Rules title="x">{null}</Rules>)).toThrow('收起的一栏');
    expect(checked(() => <Heading anchor="x">{''}</Heading>)).toThrow('没有内容');
    expect(checked(() => <p>{false}</p>)).toThrow('<p>');
    expect(checked(() => <List items={[]} />)).toThrow('<ul>');
    expect(
      checked(() => (
        <>
          <Rules title="x">y</Rules>
          <Entry id={id}>
            <Heading>fine</Heading>
          </Entry>
        </>
      )),
    ).not.toThrow();
  });

  it('标签多了属性、换了次序、多包一层，目录和检查照样认得', () => {
    const entry = (rest: string): string =>
      `<section class="a > b" id="x"><div><h2 class="name">X</h2></div>${rest}</section>`;
    const anchors = new Map([['x', 'entry']] as const);
    expect(
      contentsOf(`${entry('<h3 class="c" id="y">Y</h3>')}<h2 class="d" id="z">Z</h2>`),
    ).toEqual([
      { anchor: 'x', title: 'X', level: 2 },
      { anchor: 'y', title: 'Y', level: 3 },
      { anchor: 'z', title: 'Z', level: 2 },
    ]);
    expect(() => {
      checkBody(entry('<div class="rest"> </div>'), anchors);
    }).toThrow('正文是空的');
    expect(() => {
      checkBody(entry('<h2 class="d">early</h2>'), anchors);
    }).toThrow('early');
    const items =
      '<li data-find class="k" id="p">1 <b><bdi dir="auto">P</bdi></b></li><li id="q">Q</li>';
    expect(listedOf(items)).toEqual([{ anchor: 'p', title: 'P', level: 2 }]);
    expect(() => listedOf('<li data-find><bdi>P</bdi></li>')).toThrow('data-find');
  });

  it('登记过的锚点在正文里认不出来时抛错', () => {
    expect(() => {
      checkBody('<div id="x"><h2>X</h2>y</div>', new Map([['x', 'entry']] as const));
    }).toThrow('认不出锚点 x');
    expect(() => {
      checkBody('<p id="y">Y</p>', new Map([['y', 'heading']] as const));
    }).toThrow('认不出锚点 y');
  });

  it('机制说明的标题没写锚点、重复、两种语言不同时报', () => {
    expect(() => english(() => <Markdown source="## 标题" values={{}} />)).toThrow('锚点');
    const out = english(() => <Markdown source={'## A {#a}\n\n### B {#b}'} values={{}} />);
    expect(out).toBe('<h2 id="a">A</h2><h3 id="b">B</h3>');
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
    const body = '<p title="a_b_c > d_e_f">deals _damage_ to a_b</p>';
    expect(emphasize(body)).toBe(
      '<p title="a_b_c > d_e_f">deals <strong>damage</strong> to a_b</p>',
    );
  });
});

describe('单复数', () => {
  it('数量是一时用单数，别的语言跟着英文，中文只有一种', () => {
    const turns = (language: 'en' | 'ja', n: number) =>
      plainText(createPageInfo(options(language)).common('turns', { n }));
    expect(turns('en', 1)).toBe('1 turn');
    expect(turns('en', 2)).toBe('2 turns');
    expect(turns('ja', 1)).toBe('1ターン');
    const page = createPageInfo(options('en'));
    expect(plainText(page.common('turns', { n: range(1, 3) }))).toBe('1–3 turns');
    expect(plainText(page.common('turns', { n: range(1, 1) }))).toBe('1 turn');
  });
});

describe('共用数据的检查', () => {
  it('编号、状态页和词条键不存在时报', () => {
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
    expect(english(() => <Markdown source={`${good}\ny`} values={{}} />)).toBe('<p>y</p>');
  });

  const source =
    '## 标题 {#first-part}\n第一行\n第二行 {a.b} **粗**\n\n- [法杖](page:wands)\n\n|x|y|\n|-|-|\n|1|2|';

  it('渲染标题、段落、列表、表格，占位符填上', () => {
    const out = english(() => <Markdown source={source} values={{ 'a.b': 7 }} />);
    expect(out).toContain('<h2 id="first-part">标题</h2>');
    expect(out).toContain('<p>第一行第二行 <bdi dir="ltr">7</bdi> <strong>粗</strong></p>');
    expect(out).toContain('<li><a href="../wands/">法杖</a></li>');
    expect(out).toContain('<th>x</th>');
    expect(() => english(() => <Markdown source="{c}" values={{}} />)).toThrow('{c}');
  });

  it('单独占一行的 {table.名字} 换成给的表，没有这张表时抛错', () => {
    const text = '前面\n\n{table.one}\n\n后面';
    const out = english(() => (
      <Markdown source={text} values={{}} tables={{ one: <Facts rows={[['a', 'b']]} /> }} />
    ));
    expect(out).toMatch(/^<p>前面<\/p><table class="facts">.*<\/table><p>后面<\/p>$/);
    expect(() => english(() => <Markdown source={text} values={{}} />)).toThrow('one');
  });

  it('正文分栏写规则和建议：到下一栏或下一个标题为止，规则后面跟着建议时包在一起', () => {
    const text = [
      '前面\n\n{rules}\n\n- 甲\n\n{advice}\n- 乙\n\n丙',
      '## 标题 {#b}\n\n中间\n\n{advice}\n\n丁',
    ].join('\n\n');
    const asides = { fact: '规则', advice: '建议' };
    const out = english(() => <Markdown source={text} values={{}} asides={asides} />);
    // 建议前面的木牌是装饰。
    expect(out.replaceAll(/<span class="sprite [^>]*><\/span>/g, '#')).toBe(
      '<p>前面</p><div class="pair">' +
        '<div class="fact"><p class="kind">规则</p><ul><li>甲</li></ul></div>' +
        '<div class="advice"><p class="kind">#建议</p><ul><li>乙</li></ul><p>丙</p></div></div>' +
        '<h2 id="b">标题</h2><p>中间</p>' +
        '<div class="advice"><p class="kind">#建议</p><p>丁</p></div>',
    );
    // 不分栏的页面写了栏标记时抛错。
    expect(() => english(() => <Markdown source="{rules}" values={{}} />)).toThrow('rules');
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

describe('词条检查', () => {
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
  it('默认收起，标题和正文照给', () => {
    const page = createPageInfo(options('en'));
    const out = markupIn(page, () => (
      <Rules title="General rules">{page.common('timerRestarts')}</Rules>
    ));
    expect(out).toContain('<details class="rules"><summary>General rules</summary>');
    expect(out).toContain('durations do not add up');
    expect(markupOf(() => page.common('shopFloor21'))).toContain('floor <bdi dir="ltr">21</bdi>');
    expect(plainText(page.common('pickupNote'))).not.toContain('{');
  });
});

describe('链到别的页的某一节', () => {
  it('地址带锚点，同一页只写锚点', () => {
    expect(
      english(() => (
        <PageLink page="mechanics/levelling" anchor="enchantment-loss">
          x
        </PageLink>
      )),
    ).toBe('<a href="../mechanics/levelling/#enchantment-loss">x</a>');
    expect(
      english(() => (
        <PageLink page="potions" anchor="top">
          x
        </PageLink>
      )),
    ).toBe('<a href="#top">x</a>');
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
  const ref = { name: 'item-a', sheet: 'items.png', x: 32, y: 16, width: 16, height: 16 };

  it('页面里只写类名，放大倍数不是两倍时另写一个', () => {
    const page = createPageInfo(options('en'));
    expect(markupIn(page, () => <Sprite of={ref} />)).toBe('<span class="sprite item-a"></span>');
    expect(markupIn(page, () => <Sprite of={ref} scale={1} name="A" />)).toBe(
      '<span class="sprite item-a x1" role="img" aria-label="A"></span>',
    );
  });

  it('同一个名字指到两块图、名字不能当类名时抛错', () => {
    const page = createPageInfo(options('en'));
    markupIn(page, () => <Sprite of={ref} />);
    expect(() => markupIn(page, () => <Sprite of={{ ...ref, x: 0 }} />)).toThrow('都叫 item-a');
    expect(() => markupIn(page, () => <Sprite of={{ ...ref, name: 'Item A' }} />)).toThrow('类名');
  });

  it('大图里没有的原图、超出原图的图块都抛错', () => {
    const cut = (change: Partial<typeof ref>) => () =>
      english(() => <Sprite of={{ ...ref, ...change }} name="x" />);
    expect(cut({})).not.toThrow();
    expect(cut({ sheet: 'none.png' })).toThrow('none.png');
    expect(cut({ x: 120 })).toThrow('超出了原图');
    expect(cut({ y: -1 })).toThrow('超出了原图');
  });
});
