import { describe, expect, test } from 'vitest';
import {
  answerPage,
  findWiki,
  parseSearch,
  WIKI_LIMIT,
  type WikiFound,
  type WikiPageText,
  wikiText,
} from './wiki-text';

const zh = parseSearch([
  ['药剂', 'Potions', 'potions/'],
  ['操作', 'Controls', 'interface/controls/'],
  ['饥饿', 'Hunger', 'mechanics/hunger/'],
  ['治疗药剂', 'Potion of Healing', 'potions/#potion-of-healing', ['红药']],
  ['药剂', 'Potions', 'other-items/#potions'],
  ['长按', 'Hold', 'interface/controls/#gestures'],
  ['诅咒', 'Curse', 'weapons/#curse'],
  ['诅咒', 'Curse', 'armor/#curse'],
  ['吃东西', 'Eating', '../zh-Hans/mechanics/hunger/#eating'],
]);

const ar = parseSearch([
  ['الجرعات', 'Potions', 'potions/'],
  ['جرعة الشفاء', 'Potion of Healing', 'potions/#potion-of-healing'],
]);

const answer = (found: WikiFound) => {
  if (found.type !== 'answer') {
    throw new Error('要的是直接的回答。');
  }
  return found.result;
};

describe('找名字', () => {
  test('没有 q 时列页面，不含 interface/*', () => {
    const result = answer(findWiki(zh, ''));
    expect(result.hits.map((hit) => hit.address)).toEqual(['potions', 'mechanics/hunger']);
  });

  test.each([
    ['治疗药剂'],
    ['potion of healing'],
    ['红药'],
    ['potions#potion-of-healing'],
    ['药剂#治疗药剂'],
  ])('%s 找到那一节', (q) => {
    expect(findWiki(zh, q)).toMatchObject({ page: 'potions', anchor: 'potion-of-healing' });
  });

  test('从右往左的语言按名字、页名、页#小节都能查到', () => {
    expect(findWiki(ar, 'جرعة الشفاء')).toMatchObject({ anchor: 'potion-of-healing' });
    expect(findWiki(ar, 'الجرعات')).toMatchObject({ page: 'potions', anchor: null });
    expect(findWiki(ar, 'potions#potion-of-healing')).toMatchObject({
      anchor: 'potion-of-healing',
    });
  });

  test('页名和某个小节同名时给页面', () => {
    for (const q of ['药剂', 'potions', 'POTIONS', 'potions/', 'potions/#']) {
      expect(findWiki(zh, q)).toMatchObject({ type: 'page', page: 'potions', anchor: null });
    }
  });

  test('小节依次按锚点、名字、别的叫法找，别名不抢锚点', () => {
    const heroes = parseSearch([
      ['英雄', 'Heroes', 'heroes/'],
      ['专精', 'Subclasses', 'heroes/#subclasses', ['gladiator']],
      ['角斗士', 'Gladiator', 'heroes/#gladiator'],
    ]);
    expect(findWiki(heroes, 'heroes#gladiator')).toMatchObject({ anchor: 'gladiator' });
    expect(findWiki(heroes, 'heroes#角斗士')).toMatchObject({ anchor: 'gladiator' });
  });

  test('匹配超过 20 条时写明还有几条，太长的查询截短', () => {
    const many = parseSearch(
      Array.from({ length: 23 }, (_, i) => [`药${i}`, `p${i}`, `potions/#p${i}`]),
    );
    expect(answer(findWiki(many, '药')).text).toContain('(+3 more; use a longer q)');
    expect(answer(findWiki(many, 'x'.repeat(500))).text).toBe(`not found: ${'x'.repeat(60)}…`);
  });

  test('重名时列出名字和地址', () => {
    expect(answer(findWiki(zh, '诅咒')).text).toBe('诅咒 → weapons#curse\n诅咒 → armor#curse');
  });

  test('没有全等时按包含列出，只列名字和地址', () => {
    expect(answer(findWiki(zh, '治疗')).text).toBe('治疗药剂 → potions#potion-of-healing');
  });

  test('没查到，以及 interface 的内容查不到', () => {
    for (const q of ['龙', '长按', 'interface/controls', 'nothing#x']) {
      expect(answer(findWiki(zh, q)).status).toBe('notFound');
    }
  });

  test('另一种语言目录里的页面，页面名不带语言', () => {
    expect(findWiki(zh, '吃东西')).toMatchObject({
      page: 'mechanics/hunger',
      path: '../zh-Hans/mechanics/hunger/',
    });
  });

  test('搜索数据格式不对时抛错', () => {
    expect(() => parseSearch({})).toThrow('搜索数据');
    expect(() => parseSearch([['a']])).toThrow('认不出');
  });
});

const page: WikiPageText = {
  lines: [
    { text: '## 页面', level: 1 },
    { text: '## 甲', level: 2 },
    { text: '甲的内容' },
    { text: '## 甲一', level: 3 },
    { text: '甲一的内容' },
    { text: '## 乙', level: 2 },
    { text: '- 一项' },
  ],
  anchors: [
    { id: 'a', start: 1 },
    { id: 'item', start: 6, end: 7 },
  ],
};

describe('取一节', () => {
  test('小标题上的锚点取到下一个同级小标题', () => {
    expect(answerPage({ page: 'p', anchor: 'a' }, page).text).toBe(
      '## 甲\n甲的内容\n## 甲一\n甲一的内容',
    );
  });

  test('列表项上的锚点只取那一项', () => {
    expect(answerPage({ page: 'p', anchor: 'item' }, page).text).toBe('- 一项');
  });

  test('页面列表按页面顺序列出各节，没有锚点的小标题用标题文字', () => {
    const result = answerPage({ page: 'p', anchor: null }, page);
    expect(result.hits.map((hit) => hit.address)).toEqual(['p#a', 'p#乙']);
    expect(answerPage({ page: 'p', anchor: '乙' }, page).text).toBe('## 乙\n- 一项');
  });

  test('开头的正文是 intro，小节以外的正文是 other，没有小节的页面给整页', () => {
    const mixed: WikiPageText = {
      lines: [
        { text: '## 页面', level: 1 },
        { text: '开头' },
        { text: '## 节', level: 2 },
        { text: '节的内容' },
        { text: '尾巴' },
      ],
      anchors: [{ id: 's', start: 2, end: 4 }],
    };
    const list = answerPage({ page: 'p', anchor: null }, mixed);
    expect(list.hits.map((hit) => hit.address)).toEqual(['p#intro', 'p#s', 'p#other']);
    expect(answerPage({ page: 'p', anchor: 'intro' }, mixed).text).toBe('## 页面\n开头');
    const whole = { lines: [{ text: '只有正文' }], anchors: [] };
    expect(answerPage({ page: 'p', anchor: null }, whole)).toMatchObject({
      status: 'text',
      text: '只有正文',
    });
  });

  test('大标题那一节里另外列出的小节只写名字和地址', () => {
    const nested: WikiPageText = {
      lines: [
        { text: '## 战士', level: 2 },
        { text: '特长' },
        { text: '## 角斗士', level: 3 },
        { text: '连击' },
      ],
      anchors: [
        { id: 'warrior', start: 0 },
        { id: 'gladiator', start: 2 },
      ],
    };
    expect(answerPage({ page: 'heroes', anchor: 'warrior' }, nested).text).toBe(
      '## 战士\n特长\n- 角斗士 → heroes#gladiator',
    );
  });

  test('没有这个锚点', () => {
    expect(answerPage({ page: 'p', anchor: 'none' }, page).status).toBe('notFound');
  });
});

describe('分段', () => {
  const long: WikiPageText = {
    lines: [
      { text: '## 一', level: 2 },
      { text: 'a'.repeat(1500) },
      { text: '## 二', level: 2 },
      { text: 'b'.repeat(1500) },
      { text: '😀'.repeat(2500) },
    ],
    anchors: [{ id: 'all', start: 0, end: 5 }],
  };

  test('每段连末尾那一行不超过上限，按小标题切，全部接起来不丢字', () => {
    const texts: string[] = [];
    let part: number | null = 1;
    while (part !== null) {
      const result = answerPage({ page: 'p', anchor: 'all' }, long, part);
      expect(wikiText(result).length).toBeLessThanOrEqual(WIKI_LIMIT);
      expect(result.text.isWellFormed()).toBe(true);
      texts.push(result.text);
      part = result.more;
    }
    expect(texts[0]).toBe(`## 一\n${'a'.repeat(1500)}`);
    expect(texts[1]?.startsWith('## 二')).toBe(true);
    const all = (lines: string[]): string => lines.join('').replaceAll('\n', '');
    expect(all(texts)).toBe(all(long.lines.map((line) => line.text)));
  });

  test('超出段数', () => {
    expect(answerPage({ page: 'p', anchor: null }, page, 2)).toMatchObject({
      status: 'notFound',
      text: 'no part 2; this has 1',
    });
  });

  test('列表也分段，命中列表给全部', () => {
    const many = parseSearch(
      Array.from({ length: 200 }, (_, i) => [`名字名字名字名字${i}`, `n${i}`, `p${i}/`]),
    );
    const result = answer(findWiki(many, ''));
    expect([result.hits.length, result.more]).toEqual([200, 2]);
    expect(wikiText(result).endsWith('more: part 2')).toBe(true);
  });
});
