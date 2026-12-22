// 覆盖：[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#AC_OPEN,owner,items,size,actions,execute,collect,onDetach,isUpgradable,isIdentified,clear,ITEMS,storeInBundle,restoreFromBundle,contains,grab,iterator,index,nested,hasNext,next)。

import type { ItemWorld } from '@logic/testing/item-world';
import { itemRef } from '@logic/item-refs';
import { Bag } from '@logic/items/bags/Bag';
import { Item } from '@logic/items/Item';
import { files } from '@logic/outside';
import { newItemWorld } from '@logic/testing/item-world';
import { registerStored } from '@logic/testing/register-stored';
import { beforeEach, expect, test } from 'vitest';

class Pebble extends Item {}

class PebbleBag extends Bag {
  constructor() {
    super();
    this.size = 2;
  }

  override grab(item: Item): boolean {
    return item instanceof Pebble;
  }
}

let world: ItemWorld;
let backpack: Bag;
beforeEach(() => {
  world = newItemWorld();
  ({ backpack } = world.hero.belongings);
  registerStored([
    { id: 'test.Pebble', restorable: true, cl: Pebble },
    { id: 'test.Item', restorable: true, cl: Item },
    { id: 'test.PebbleBag', restorable: true, cl: PebbleBag },
  ]);
});

test('默认值', () => {
  const bag = new Bag();
  expect(bag.isBag()).toBe(true);
  expect([bag.size, bag.image(), bag.defaultAction, bag.owner]).toEqual([1, 11, 'OPEN', null]);
  expect(bag.isUpgradable()).toBe(false);
  expect(bag.isIdentified()).toBe(true);
  expect(bag.grab(new Item())).toBe(false);
  expect(bag.actions(world.hero)).toEqual(['DROP', 'THROW']);
});

test('打开时通知界面，别的动作交给父类', () => {
  const bag = new Bag();
  bag.execute(world.hero, 'OPEN');
  expect(world.view.events).toEqual([{ kind: 'bagOpened', bag: itemRef(bag) }]);
  expect(Item.curItemOrNull).toBeNull();
  bag.execute(world.hero, 'THROW');
  expect(Item.curItemOrNull).toBe(bag);
});

test('放进背包时记下主人，把外层里肯收的搬进来，装不下的丢失', () => {
  const pebbles = [new Pebble(), new Pebble(), new Pebble()];
  const other = new Item();
  for (const item of [...pebbles, other]) {
    item.collect(backpack);
  }
  const bag = new PebbleBag();
  expect(bag.collect(backpack)).toBe(true);
  expect(bag.owner).toBe(world.hero);
  expect(bag.items).toEqual(pebbles.slice(0, 2));
  expect(backpack.items).toEqual([other, bag]);

  bag.detachAll(backpack);
  expect(bag.owner).toBeNull();
});

test('放不进去时返回假，不记主人', () => {
  backpack.size = 0;
  const bag = new PebbleBag();
  expect(bag.collect(backpack)).toBe(false);
  expect(bag.owner).toBeNull();
});

test('遍历先给出小包自己，再给出里面的，再继续外层；contains 也查小包', () => {
  const bag = new PebbleBag();
  bag.collect(backpack);
  const inside = [new Pebble(), new Pebble()];
  const last = new Item();
  for (const item of [...inside, last]) {
    item.collect(backpack);
  }
  expect([...backpack]).toEqual([bag, ...inside, last]);
  expect(inside.every((item) => backpack.contains(item))).toBe(true);
  expect(backpack.contains(last)).toBe(true);
  expect(backpack.contains(new Pebble())).toBe(false);
  expect([...new Bag()]).toEqual([]);
});

test('clear 清空列表', () => {
  const bag = new Bag();
  const list = bag.items;
  new Item().collect(bag);
  bag.clear();
  expect(bag.items).toBe(list);
  expect(list).toEqual([]);
});

test('存取里面的物品，恢复时重新 collect', () => {
  const bag = new PebbleBag();
  bag.collect(backpack);
  const pebble = new Pebble();
  pebble.setLevel(1);
  pebble.collect(backpack);
  const bundle = files.newBundle();
  backpack.storeInBundle(bundle);
  expect(bundle.contains('inventory')).toBe(true);

  backpack.clear();
  backpack.restoreFromBundle(bundle);
  const [restored] = backpack.items;
  if (!(restored instanceof PebbleBag)) {
    throw new TypeError('应该恢复出小包');
  }
  expect(restored.owner).toBe(world.hero);
  expect(restored.items.map((item) => [item.constructor, item.level()])).toEqual([[Pebble, 1]]);
});

test('有一项恢复失败时抛错', () => {
  const bundle = files.newBundle();
  const bag = new Bag();
  bag.storeInBundle(bundle);
  const broken = { ...bundle, getCollection: () => [null] };
  const prototype: unknown = Object.getPrototypeOf(bundle);
  if (typeof prototype !== 'object') {
    throw new TypeError('bundle 没有原型。');
  }
  Object.setPrototypeOf(broken, prototype);
  expect(() => {
    new Bag().restoreFromBundle(broken);
  }).toThrow(TypeError);
});
