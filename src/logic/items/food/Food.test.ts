// 覆盖：[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#TIME_TO_EAT,AC_EAT,energy,message,Food,actions,execute,info,isUpgradable,isIdentified,price)。

import type { ItemWorld } from '@logic/testing/item-world';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { GLog } from '@logic/GLog';
import { Food } from '@logic/items/food/Food';
import { Item } from '@logic/items/Item';
import { Statistics } from '@logic/Statistics';
import { newItemWorld } from '@logic/testing/item-world';
import { beforeEach, expect, test, vi } from 'vitest';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
});

test('默认值', () => {
  const food = new Food();
  food.setQuantity(3);
  expect(food.name()).toBe('ration of food');
  expect(food.category()).toBe('FOOD');
  expect([food.stackable, food.isUpgradable(), food.isIdentified()]).toEqual([true, false, true]);
  expect(food.price()).toBe(30);
  expect(food.energy).toBe(Hunger.HUNGRY);
  expect(food.actions(world.hero)).toEqual(['DROP', 'THROW', 'EAT']);
  expect(food.info()).toBe('Nothing fancy here: dried meat, some biscuits - things like that.');
});

function eat(heroClass: HeroClass): Food {
  world.hero.heroClass = heroClass;
  const food = new Food();
  food.setQuantity(2);
  food.collectToBackpack();
  world.view.events.length = 0;
  food.execute(world.hero, 'EAT');
  return food;
}

test('吃：填饥饿、写日志、花时间、计数，动作放完才轮到别人', () => {
  const hunger = world.hero.buff(Hunger);
  const satisfy = vi.spyOn(hunger ?? new Hunger(), 'satisfy');
  const spend = vi.spyOn(world.hero, 'spend');
  const next = vi.spyOn(world.hero, 'next');
  const texts: string[] = [];
  GLog.update.add({
    onSignal: ({ text }) => {
      texts.push(text);
    },
  });

  const food = eat(HeroClass.ROGUE);

  expect(food.quantity()).toBe(1);
  expect(satisfy.mock.calls).toEqual([[260]]);
  expect(texts).toContain('That food tasted delicious!');
  expect(spend.mock.calls).toEqual([[3]]);
  expect(next).not.toHaveBeenCalled();
  expect(world.hero.ready).toBe(false);
  expect(Statistics.foodEaten).toBe(1);
  // 吃东西不改当前使用者。
  expect(Item.curUserOrNull).toBeNull();
  const shown = world.view.events.filter(({ kind }) => kind !== 'heroBuffsChanged');
  expect(shown).toEqual([
    expect.objectContaining({ kind: 'act', pose: 'operate', cell: world.hero.pos }),
    expect.objectContaining({ kind: 'spellIcon', icon: 'food' }),
    { kind: 'sound', name: 'snd_eat.mp3' },
  ]);
});

test('战士回血，不超过上限，满血时没有特效', () => {
  const { hero } = world;
  hero.HP = hero.HT - 7;
  eat(HeroClass.WARRIOR);
  expect(hero.HP).toBe(hero.HT - 2);
  eat(HeroClass.WARRIOR);
  expect(hero.HP).toBe(hero.HT);
  expect(world.view.events).toContainEqual(
    expect.objectContaining({ kind: 'particles', name: 'healing', count: 1 }),
  );
  eat(HeroClass.WARRIOR);
  expect(world.view.events.some(({ kind }) => kind === 'particles')).toBe(false);
});

test('法师给法杖充能，盗贼和女猎手没有好处', () => {
  const { hero } = world;
  hero.HP = 1;
  const charge = vi.spyOn(hero.belongings, 'charge');
  eat(HeroClass.ROGUE);
  eat(HeroClass.HUNTRESS);
  expect(charge).not.toHaveBeenCalled();
  eat(HeroClass.MAGE);
  expect(charge.mock.calls).toEqual([[false]]);
  expect(world.view.events).toContainEqual(
    expect.objectContaining({ kind: 'particles', name: 'energy' }),
  );
  expect(hero.HP).toBe(1);
});

test('别的动作交给父类', () => {
  const food = new Food();
  food.execute(world.hero, 'THROW');
  expect(Item.curItemOrNull).toBe(food);
});
