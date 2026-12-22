import { Item } from '@logic/items/Item';
import { beforeEach, expect, test } from 'vitest';
import { Dungeon } from './Dungeon';
import { itemOf, itemRef } from './item-refs';
import { resetAll } from './reset';

beforeEach(() => {
  resetAll();
});

test('同一件物品编号不变，同一种的两件物品编号不同', () => {
  const a = new Item();
  const b = new Item();
  const ref = itemRef(a);
  expect(itemRef(b)).not.toBe(ref);
  expect(itemRef(a)).toBe(ref);
});

test('测试的重置让编号从头数，以前发过的编号作废', () => {
  const a = new Item();
  const b = new Item();
  const first = itemRef(a);
  itemRef(b);
  resetAll();
  expect(itemRef(b)).toBe(first);
  expect(itemRef(a)).not.toBe(first);
});

test('按编号只找得到英雄身上的物品，没有发过的编号也找不到', () => {
  const carried = new Item();
  const other = new Item();
  // 遍历装备和背包是 Belongings 的事，这里只用一个能遍历的对象代替。
  Reflect.set(Dungeon, 'heroOrNull', { belongings: [new Item(), carried] });
  expect(itemOf(itemRef(carried))).toBe(carried);
  expect(itemOf(itemRef(other))).toBeNull();
  expect(itemOf(999)).toBeNull();
});
