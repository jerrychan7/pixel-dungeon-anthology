// 覆盖：[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#execute,readAnimation)、[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#doRead,confirmCancelation,itemSelector)、[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#execute,drink,doThrow,onThrow)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { itemRef } from '@logic/item-refs';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { writableGrid } from '@logic/levels/LevelGrid';
import { answerQuestion } from '@logic/questions';
import { openItemScene } from '@logic/testing/item-scene';
import { finishWait } from '@logic/waits';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
});

function lastQuestion(): number {
  const question = scene.view.questions.at(-1);
  if (question === undefined) {
    throw new Error('没有提问。');
  }
  return question.id;
}

function stack<T extends PotionOfHealing | PotionOfToxicGas | ScrollOfIdentify>(
  item: T,
  quantity: number,
): T {
  item.setQuantity(quantity);
  item.collect(scene.hero.belongings.backpack);
  return item;
}

describe('选物品的卷轴取消时', () => {
  test('本来就认识：放回背包，不花时间', () => {
    new ScrollOfIdentify().setKnown();
    const scrolls = stack(new ScrollOfIdentify(), 2);
    scrolls.execute(scene.hero, 'READ');
    expect(scrolls.quantity()).toBe(1);
    answerQuestion(lastQuestion(), null);
    expect(scrolls.quantity()).toBe(2);
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('靠这次阅读才认识：要确认，确认以后卷轴没了，花一回合', () => {
    const scrolls = stack(new ScrollOfIdentify(), 1);
    scrolls.execute(scene.hero, 'READ');
    answerQuestion(lastQuestion(), null);
    expect(scene.view.questions.at(-1)).toMatchObject({ kind: 'dialog', closable: false });
    answerQuestion(lastQuestion(), { option: 0 });
    expect(scene.hero.belongings.backpack.items).toEqual([]);
    expect(scene.hero.cooldown()).toBe(1);
  });

  test('确认时反悔：回到选物品', () => {
    stack(new ScrollOfIdentify(), 1).execute(scene.hero, 'READ');
    answerQuestion(lastQuestion(), null);
    answerQuestion(lastQuestion(), { option: 1 });
    expect(scene.view.questions.at(-1)).toMatchObject({ kind: 'item' });
    expect(scene.hero.cooldown()).toBe(0);
  });
});

test('选定物品以后：花一回合、做阅读动作，打破隐形', () => {
  Buff.affect(scene.hero, Invisibility, 10);
  vi.spyOn(scene.hero, 'visibleEnemies').mockReturnValue(1);
  const read = vi.spyOn(scene.hero.sprite, 'read');
  const potion = stack(new PotionOfHealing(), 1);
  stack(new ScrollOfIdentify(), 1).execute(scene.hero, 'READ');
  expect(scene.hero.buff(Invisibility)).not.toBeNull();
  answerQuestion(lastQuestion(), { item: itemRef(potion) });
  expect(scene.hero.cooldown()).toBe(1);
  expect(read).toHaveBeenCalledOnce();
  expect(scene.hero.buff(Invisibility)).toBeNull();
});

describe('喝药水', () => {
  test('取出一瓶，花一回合，效果在动作放完之前就生效', () => {
    const potions = stack(new PotionOfHealing(), 2);
    scene.hero.HP = 1;
    potions.execute(scene.hero, 'DRINK');
    expect(potions.quantity()).toBe(1);
    expect(scene.hero.HP).toBe(scene.hero.HT);
    expect(scene.hero.cooldown()).toBe(1);
  });

  test('动作放完以前英雄不能接着操作', () => {
    scene.hero.ready = true;
    stack(new PotionOfHealing(), 1).execute(scene.hero, 'DRINK');
    expect(scene.hero.ready).toBe(false);
  });

  test('不认识的有害药水直接喝', () => {
    const potions = stack(new PotionOfToxicGas(), 1);
    potions.execute(scene.hero, 'DRINK');
    expect(scene.view.questions).toEqual([]);
    expect(scene.hero.belongings.backpack.items).not.toContain(potions);
  });

  test('认识的有害药水要确认，不喝时不消耗', () => {
    new PotionOfToxicGas().setKnown();
    const potions = stack(new PotionOfToxicGas(), 1);
    potions.execute(scene.hero, 'DRINK');
    answerQuestion(lastQuestion(), { option: 1 });
    expect(potions.quantity()).toBe(1);
    expect(scene.hero.cooldown()).toBe(0);
  });
});

describe('扔药水', () => {
  test('落进深坑不打碎', () => {
    writableGrid.pit[scene.center + 3] = true;
    const potion = new PotionOfHealing();
    const shatter = vi.spyOn(potion, 'shatter');
    potion.onThrow(scene.center + 3);
    expect(shatter).not.toHaveBeenCalled();
  });

  test('取消选格子：不消耗', () => {
    const potions = stack(new PotionOfHealing(), 1);
    potions.execute(scene.hero, 'THROW');
    answerQuestion(lastQuestion(), null);
    expect(scene.hero.belongings.backpack.items).toContain(potions);
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('飞到以后才消耗一瓶、花时间，扔到别处只是打碎', () => {
    const potions = stack(new PotionOfHealing(), 2);
    Buff.affect(scene.hero, Invisibility, 10);
    scene.hero.HP = 1;
    potions.execute(scene.hero, 'THROW');
    scene.view.events.length = 0;
    answerQuestion(lastQuestion(), { cell: scene.center + 3 });
    expect(potions.quantity()).toBe(2);

    for (const event of scene.view.events) {
      if (event.kind === 'missile' && event.wait !== undefined) {
        finishWait(event.wait);
      }
    }
    expect(potions.quantity()).toBe(1);
    expect(scene.hero.HP).toBe(1);
    expect(scene.hero.cooldown()).toBe(1);
  });
});
