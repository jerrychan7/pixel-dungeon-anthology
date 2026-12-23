import { describe, expect, test } from 'vitest';
import {
  actionNames,
  compareRemaining,
  earlyCalls,
  findText,
  lowerRemaining,
  translators,
  unusedKeys,
} from './check.ts';

const texts = (source: string): string[] => findText('a.tsx', source).map((hit) => hit.text);

describe('应当报出来', () => {
  test.each([
    ["GLog.p('Newfound strength surges.');", 'Newfound strength surges.'],
    ['GLog.i(`The flask shatters ${x}`);', 'The flask shatters {}'],
    ["hero.sprite.showStatus('positive', 'invisible');", 'invisible'],
    ["mob.yell('arise');", 'arise'],
    ["this.tell('farewell');", 'farewell'],
    ["talk(ghost, 'please');", 'please'],
    ['const view = <h2>Catalogus</h2>;', 'Catalogus'],
    ['const view = <Item healthLabel="Durability" />;', 'Durability'],
    ["class A { desc() { return 'sword'; } }", 'sword'],
    ["this.name = 'rat';", 'rat'],
    ["const TITLE = 'Crystal chest';", 'Crystal chest'],
    ["const text = 'The ' + word + ' is gone';", 'The {} is gone'],
    ["this.nameText = () => 'rat';", 'rat'],
    ["const NAME = () => 'sword';", 'sword'],
    ["ask({ title: 'sword' });", 'sword'],
    ["ask({ kind: 'cell', prompt: 'aim' });", 'aim'],
    ["GLog.w('ouch');", 'ouch'],
    ['const view = <button aria-label="Home" />;', 'Home'],
    ["GLog.i('HELLO');", 'HELLO'],
    ["present('Your sword', '说明');", 'Your sword'],
    ["class A { nameText = () => 'rat'; }", 'rat'],
    ["const view = <p>{ok ? 'yes' : 'no'}</p>;", 'yes'],
    ["GLog.i(t('Item.full', { item: 'gold' }));", 'gold'],
  ])('%s', (source, expected) => {
    expect(texts(source)).toContain(expected);
  });
});

describe('不应当报', () => {
  test.each([
    "GLog.i(t('Potion.shatter', { color }));",
    "const KEY = 'Potion.yes';",
    "throw new RangeError('Potion has no such look');",
    "console.error('could not load the game');",
    "import { x } from '@logic/items/Item';",
    "type Tone = 'positive' | 'negative';",
    "const AC = 'DRINK';",
    "const Q = '(prefers-reduced-motion: reduce)';",
    'const q = `(resolution: ${density}dppx)`;',
    'const font = `${size}px/${line}px ${family}, system-ui, sans-serif`;',
    "if (event.key !== 'Enter') { go(); }",
    "hero.sprite.showStatus('positive', t('PotionOfStrength.status'));",
    'const view = <div class="pd-actions pd-wide">{label}</div>;',
    "const kind = 'sound';",
    'const width = `calc(var(--px) * ${n})`;',
    "const message = '读不出来 file';",
    "notify({ kind: 'particles', name: 'discover' });",
    "const view = <p>{mode === 'open' ? label : null}</p>;",
    "const NAME = () => t('Potion.name');",
    "present(value, 'Item.curUser is empty');",
    "const AC = 'END_OF';",
  ])('%s', (source) => {
    expect(texts(source)).toEqual([]);
  });
});

test('没人用的键；拼出来的键按固定的前缀算', () => {
  const sources = ["t('A.b')", 't(`A.colors.${x}`)'];
  expect(unusedKeys(['A.b', 'A.c', 'A.colors.red'], sources)).toEqual(['A.c']);
});

const HEAD =
  "import { t } from './i18n';\nimport { t as heroText } from '@logic/actors/hero/i18n';\n";

test('认出取词函数来自哪个目录', () => {
  expect([...translators('src/logic/items/Item.ts', HEAD)]).toEqual([
    ['t', 'src/logic/items/i18n'],
    ['heroText', 'src/logic/actors/hero/i18n'],
  ]);
});

test.each([
  ["const A = t('A.b');", 1],
  ["class C { static a = heroText('A.b'); }", 1],
  ["class C { constructor() { this.a = t('A.b'); } }", 1],
  ["const NAME = () => t('A.b'); class C { constructor() { this.a = NAME(); } }", 1],
  ["const A = (() => t('A.b'))();", 1],
  ["const A = ['x'].map(() => t('A.b'));", 1],
  ["class C { constructor() { this.nameText = () => t('A.b'); } }", 1],
  ["class C { nameText = () => t('A.b'); }", 1],
  ["class C { static nameText = () => t('A.b'); }", 0],
  ["const A = () => t('A.b');", 0],
  ["const NAME = () => t('A.b'); class C { constructor() { this.nameText = NAME; } }", 0],
  ["class C { name() { return ['x'].map(() => t('A.b')); } }", 0],
])('加载或构造时取词：%s', (source, count) => {
  expect(earlyCalls('src/a.ts', HEAD + source)).toHaveLength(count);
});

test('从 i18n/index 引入的取词函数也认得', () => {
  const source = "import { t } from './i18n/index';\nconst A = t('A.b');";
  expect([...translators('src/ui/a.ts', source)]).toEqual([['t', 'src/ui/i18n']]);
  expect(earlyCalls('src/ui/a.ts', source)).toHaveLength(1);
});

test('剩余处数只许减少', () => {
  const recorded = { 'a.ts': 2, 'b.ts': 1 };
  expect(compareRemaining(recorded, { 'a.ts': 3, 'b.ts': 1, 'c.ts': 1 })).toEqual({
    more: ['a.ts', 'c.ts'],
    fewer: [],
  });
  expect(compareRemaining(recorded, { 'a.ts': 2 })).toEqual({ more: [], fewer: ['b.ts'] });
  expect(lowerRemaining(recorded, { 'a.ts': 5, 'c.ts': 1 })).toEqual({ 'a.ts': 2 });
  expect(lowerRemaining(null, { 'b.ts': 1, 'a.ts': 0 })).toEqual({ 'b.ts': 1 });
});

test('存进存档的标识不计数', () => {
  expect(findText('src/content/item-looks.ts', "const A = [{ label: 'holly' }];")).toEqual([]);
});

test('着色器源码不计数', () => {
  expect(findText('src/render/webgl2/shaders.ts', "const A = 'out vec4 color;';")).toEqual([]);
});

test('动作名单独列出', () => {
  expect(
    actionNames("static readonly AC_ZAP = 'ZAP'; const AC_END: string = 'END THE GAME';"),
  ).toEqual(['ZAP', 'END THE GAME']);
});
