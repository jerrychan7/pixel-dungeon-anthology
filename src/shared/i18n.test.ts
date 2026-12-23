// 键和参数的类型检查。下面标了 @ts-expect-error 的每一行都必须编译报错，由 pnpm run typecheck 核对。

import { afterEach, expect, test } from 'vitest';
import { indefinite, setLanguage, translator, type Shape } from './i18n';

const en = {
  Item: { full: 'No room for the {item}', prompt: 'Choose', give: 'Give {count} {item}' },
  Color: { red: 'red', blue: 'blue' },
} as const;
const zh = {
  Item: { full: '装不下{item}', prompt: '请选择', give: '给{count}个{item}' },
  Color: { red: '红', blue: '蓝' },
} satisfies Shape<typeof en>;
const t = translator({ en, zh });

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

// @ts-expect-error 中文缺键
export const missing = { Item: en.Item, Color: { red: '红' } } satisfies Shape<typeof en>;
// @ts-expect-error 中文多键
export const extra = { ...zh, Color: { red: '红', blue: '蓝', pink: '粉' } } satisfies Shape<
  typeof en
>;
// @ts-expect-error 英文用 + 拼出来的不是字面量
export const joined = (): unknown => translator({ en: { a: 'x' + 'y' }, zh: { a: '' } });

test('按语言取词、填参数', () => {
  expect(t('Item.give', { item: 'gold', count: 2 })).toBe('Give 2 gold');
  setLanguage('zh');
  expect([t('Item.full', { item: '金币' }), narrowed('red'), indefinite('金币')]).toEqual([
    '装不下金币',
    '红',
    '金币',
  ]);
  setLanguage('test');
  expect(t('Item.prompt')).toBe('[[Choose]]');
});

test('缺参数时运行也抛错', () => {
  const params: Record<'item', string> = { item: 'x' };
  Reflect.deleteProperty(params, 'item');
  expect(() => t('Item.full', params)).toThrow('缺参数 item');
});
