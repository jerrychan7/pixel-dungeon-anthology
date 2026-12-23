// 键和参数的类型检查。下面标了 @ts-expect-error 的每一行都必须编译报错，由 pnpm run typecheck 核对。

import { LANGUAGES } from '@shared/languages';
import { afterEach, expect, onTestFinished, test } from 'vitest';
import {
  indefinite,
  setLanguage,
  translator,
  type Shape,
  type PartialShape,
  type Translation,
  type TranslationSources,
  capitalizeShown,
  upperShown,
} from './i18n';

const en = {
  Item: { full: 'No room for the {item}', prompt: 'Choose', give: 'Give {count} {item}' },
  Color: { red: 'red', blue: 'blue' },
} as const;
const zh = {
  Item: { full: '装不下{item}', prompt: '请选择', give: '给{count}个{item}' },
  Color: { red: '红', blue: '蓝' },
} satisfies Shape<typeof en>;
const t = translator('x', en);
const useChinese = (): void => {
  setLanguage('zh-Hans', { x: zh });
};

afterEach(() => {
  setLanguage('en');
});

// 只做类型检查，不执行。
export function rejected(flag: boolean, dynamic: string, color: 'red' | 'blue' | 'pink'): void {
  // @ts-expect-error 键写错
  t('Item.ful', { item: 'x' });
  // @ts-expect-error 参数整个没传
  t('Item.full');
  // @ts-expect-error 参数名写错
  t('Item.full', { itme: 'x' });
  // @ts-expect-error 漏一个参数
  t('Item.give', { item: 'x' });
  // @ts-expect-error 多传一个
  t('Item.full', { item: 'x', extra: 1 });
  // @ts-expect-error 不带参数的键传了参数
  t('Item.prompt', { item: 'x' });
  // @ts-expect-error string 当键
  t(dynamic);
  // @ts-expect-error 联合里带参数的和不带参数的混着
  t(flag ? 'Item.full' : 'Item.prompt');
  // @ts-expect-error 联合里两个带参数的键，漏掉其中一个要的参数
  t(flag ? 'Item.full' : 'Item.give', { item: 'x' });
  // @ts-expect-error 拼出来的键里有一种颜色没有词条
  t(`Color.${color}`);
}

export const narrowed = (color: 'red' | 'blue'): string => t(`Color.${color}`);

// @ts-expect-error 完整的语言缺键
export const missing = { Item: en.Item, Color: { red: '红' } } satisfies Shape<typeof en>;
// @ts-expect-error 完整的语言多键
export const extra = { ...zh, Color: { red: '红', blue: '蓝', pink: '粉' } } satisfies Shape<
  typeof en
>;
// @ts-expect-error 英文用 + 拼出来的不是字面量
export const joined = (): unknown => translator('x', { a: 'x' + 'y' });

test('按语言取词、填参数', () => {
  expect(t('Item.give', { item: 'gold', count: 2 })).toBe('Give 2 gold');
  useChinese();
  expect([t('Item.full', { item: '金币' }), narrowed('red'), indefinite('金币')]).toEqual([
    '装不下金币',
    '红',
    '金币',
  ]);
  setLanguage('test');
  expect(t('Item.prompt')).toBe('[[Choose]]');
});

// 语言表里现在没有未完成的语言，这里直接用未完成的语言要满足的类型。
export const partial = { Color: { red: '赤' } } satisfies PartialShape<typeof en>;
export const partialExtra = {
  // @ts-expect-error 未完成的语言也不能多键
  Color: { pink: '桃' },
} satisfies PartialShape<typeof en>;
// @ts-expect-error 语言表里标了完整的语言缺键
export const completeMissing = { Color: { red: '赤' } } satisfies Translation<typeof en, 'he'>;

test('未完成的语言缺的键显示英文', () => {
  asIncomplete('he');
  setLanguage('he', { x: partial });
  expect([t('Color.red'), t('Color.blue'), t('Item.full', { item: '剣' })]).toEqual([
    '赤',
    'blue',
    'No room for the 剣',
  ]);
});

const turns = {
  Turns: {
    left: { one: '{count} turn left, {name}', other: '{count} turns left, {name}' },
  },
} as const;
const russian = {
  Turns: {
    left: {
      one: '{count} ход, {name}',
      few: '{count} хода, {name}',
      many: '{count} ходов, {name}',
      other: '{count} хода, {name}',
    },
  },
} satisfies Shape<typeof turns, 'ru'>;
export const missingForm = {
  // @ts-expect-error 完整的语言要写齐自己的复数形式
  Turns: { left: { one: '', other: '' } },
} satisfies Shape<typeof turns, 'ru'>;
export const pluralSources = {
  'Turns.left.few': { own: '英文没有这种形式' },
} satisfies TranslationSources<typeof turns>;
const plural = translator('p', turns);

export function rejectedPlural(): void {
  // @ts-expect-error 复数词条要数字的 count
  plural('Turns.left', { count: '2', name: 'a' });
  // @ts-expect-error 漏 count
  plural('Turns.left', { name: 'a' });
}

test('按数量选复数形式', () => {
  const left = (count: number): string => plural('Turns.left', { count, name: 'A' });
  expect([left(0), left(1), left(2)]).toEqual([
    '0 turns left, A',
    '1 turn left, A',
    '2 turns left, A',
  ]);
  setLanguage('ru', { p: russian });
  expect([left(1), left(2), left(5), left(21)]).toEqual([
    '1 ход, A',
    '2 хода, A',
    '5 ходов, A',
    '21 ход, A',
  ]);
  // 译文里没有这个词条时按英文的规则选：俄语的 21 是 one，英文不是。
  setLanguage('ru');
  expect(left(21)).toBe('21 turns left, A');
});

test('从右往左的语言给填进去的文字加隔离符，回退到英文时不加', () => {
  setLanguage('he', { x: { Item: { full: 'אין {item}' } } });
  expect(t('Item.full', { item: 'x' })).toBe('אין \u2068x\u2069');
  expect(t('Item.give', { item: 'x', count: 1 })).toBe('Give 1 x');
});

test('缺参数时运行也抛错', () => {
  const params: Record<'item', string> = { item: 'x' };
  Reflect.deleteProperty(params, 'item');
  expect(() => t('Item.full', params)).toThrow('缺参数 item');
});

const named = translator('n', {
  Name: {
    armor: 'cloth armor',
    broken: 'broken {item}',
    crippled: 'Crippled',
    slowed: 'Slowed',
    wearing: 'You are wearing the {item}.',
    found: '{name} found.',
  },
} as const);
const japanese = {
  n: { Name: { armor: '布の鎧', broken: '壊れた{item}', crippled: 'Ralenti', slowed: 'Ralenti' } },
};

/** 下面几条测的是没译完的语言：语言表里哪些语言没译完会变，这里临时定下来。 */
function asIncomplete(...codes: readonly ('he' | 'it' | 'nl')[]): void {
  for (const code of codes) {
    const before = LANGUAGES[code].complete;
    Object.assign(LANGUAGES[code], { complete: false });
    onTestFinished(() => {
      Object.assign(LANGUAGES[code], { complete: before });
    });
  }
}

test('整句退回英文时，填进去的名字也用英文', () => {
  asIncomplete('it');
  setLanguage('it', japanese);
  expect(named('Name.wearing', { item: named('Name.armor') })).toBe(
    'You are wearing the cloth armor.',
  );
  // 套了两层、后面带强化等级和数量。
  const item = `${named('Name.broken', { item: named('Name.armor') })}+1 x2 :10`;
  expect(named('Name.wearing', { item })).toBe('You are wearing the broken cloth armor+1 x2 :10.');
});

test('名字里套着带隔离符的后缀时，退回英文的句子仍换得回英文', () => {
  asIncomplete('he');
  setLanguage('he', { n: { Name: { armor: 'שריון', broken: '{item} שבור' } } });
  const armor = `${named('Name.armor')}\u2066+1\u2069`;
  const item = named('Name.broken', { item: armor });
  expect(named('Name.wearing', { item })).toBe(
    '\u2068You are wearing the broken cloth armor+1.\u2069',
  );
});

test('首字母改过大写的名字也换得回来；译文相同的两个英文按最后一次取的换', () => {
  asIncomplete('nl');
  setLanguage('nl', { n: { Name: { ...japanese.n.Name, armor: 'armure' } } });
  named('Name.armor');
  expect(named('Name.found', { name: 'Armure' })).toBe('Cloth armor found.');
  expect(named('Name.found', { name: named('Name.crippled') })).toBe('Crippled found.');
  expect(named('Name.found', { name: named('Name.slowed') })).toBe('Slowed found.');
});

test('译出来的整句和简体中文不换名字', () => {
  asIncomplete('it');
  setLanguage('it', { n: { Name: { armor: '布の鎧', found: '{name}を見つけた。' } } });
  expect(named('Name.found', { name: named('Name.armor') })).toBe('布の鎧を見つけた。');
  setLanguage('zh-Hans', { n: { Name: { armor: '布甲' } } });
  expect(named('Name.found', { name: named('Name.armor') })).toBe('布甲 found.');
});

test('给玩家看的大写按当前语言转，英文和首字母带重音的希腊语不变样', () => {
  const both = (): string[] => [upperShown('iksir'), capitalizeShown('iksir')];
  setLanguage('tr');
  expect(both()).toEqual(['İKSİR', 'İksir']);
  setLanguage('el');
  expect([upperShown('μάγος'), capitalizeShown('άγριος')]).toEqual(['ΜΑΓΟΣ', 'Άγριος']);
  setLanguage('nl');
  expect(capitalizeShown('ijzeren sleutel')).toBe('IJzeren sleutel');
  setLanguage('en');
  expect(both()).toEqual(['IKSIR', 'Iksir']);
  expect(capitalizeShown('')).toBe('');
});

test('从右往左的语言里退回英文的整句加隔离符，名字不加；句首大写越过隔离符', () => {
  const t = translator('test/rtl', {
    Item: { name: 'potion', done: 'You are healed.\n\n{name} is gone!', title: 'Healing' },
    About: { text: 'Try it! ;)\nVisit the website:' },
  });
  setLanguage('ar');
  expect(t('Item.name')).toBe('potion');
  expect(t('Item.title')).toBe('Healing');
  expect(t('Item.done', { name: 'x' })).toBe(
    '\u2068You are healed.\u2069\n\n\u2068x is gone!\u2069',
  );
  expect(t('About.text')).toBe('\u2068Try it! ;)\u2069\n\u2068Visit the website:\u2069');
  expect(capitalizeShown('\u2068potion\u2069 x')).toBe('\u2068Potion\u2069 x');
  setLanguage('de');
  expect(t('Item.done', { name: 'x' })).toBe('You are healed.\n\nx is gone!');
  setLanguage('en');
});
