// 覆盖：[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#TXT_VALUE,Dewdrop,doPickUp,info)。

import type { ItemWorld } from '@logic/testing/item-world';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Dungeon } from '@logic/Dungeon';
import { Dewdrop } from '@logic/items/Dewdrop';
import { DewVial } from '@logic/items/DewVial';
import { newItemWorld } from '@logic/testing/item-world';
import { beforeEach, expect, test, vi } from 'vitest';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
  world.hero.heroClass = HeroClass.ROGUE;
});

function pickUp(quantity: number): number {
  const before = world.hero.HP;
  const dew = new Dewdrop();
  dew.setQuantity(quantity);
  expect(dew.doPickUp(world.hero)).toBe(true);
  expect(world.hero.belongings.backpack.items.includes(dew)).toBe(false);
  return world.hero.HP - before;
}

test('每颗回的血按深度每五层加一，女猎手再多一', () => {
  world.hero.HP = 1;
  Dungeon.depth = 5;
  expect(pickUp(2)).toBe(2);
  Dungeon.depth = 6;
  expect(pickUp(2)).toBe(4);
  world.hero.heroClass = HeroClass.HUNTRESS;
  expect(pickUp(1)).toBe(3);
});

test('不超过上限，显示实际回的数；花掉捡起的时间', () => {
  const { hero } = world;
  hero.HP = hero.HT - 1;
  const spend = vi.spyOn(hero, 'spendAndNext');
  expect(pickUp(5)).toBe(1);
  expect(world.view.events).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ kind: 'particles', name: 'healing', count: 1 }),
      { kind: 'text', char: hero.sprite.ref, text: '+1HP', tone: 'positive' },
      { kind: 'sound', name: 'snd_dewdrop.mp3' },
    ]),
  );
  expect(spend.mock.calls).toEqual([[1]]);
});

test('满血并且没有瓶子时白白用掉', () => {
  expect(pickUp(1)).toBe(0);
  expect(world.view.events.map(({ kind }) => kind)).not.toContain('text');
});

test('满血时装进瓶子；瓶子满了，或者血不满，就不装', () => {
  const vial = new DewVial();
  vial.collectToBackpack();
  const collectDew = vi.spyOn(vial, 'collectDew');
  pickUp(2);
  expect(collectDew).toHaveBeenCalledTimes(1);

  vial.fill();
  pickUp(1);
  expect(collectDew).toHaveBeenCalledTimes(1);

  const empty = new DewVial();
  vial.detachAll(world.hero.belongings.backpack);
  empty.collectToBackpack();
  const collectIntoEmpty = vi.spyOn(empty, 'collectDew');
  world.hero.HP -= 1;
  expect(pickUp(1)).toBe(1);
  expect(collectIntoEmpty).not.toHaveBeenCalled();
});

test('能堆叠，说明写在 info 里', () => {
  const dew = new Dewdrop();
  expect([dew.name(), dew.stackable]).toEqual(['dewdrop', true]);
  expect(dew.info()).toBe('A crystal clear dewdrop.');
});
