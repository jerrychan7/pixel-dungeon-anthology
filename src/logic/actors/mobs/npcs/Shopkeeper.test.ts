// 覆盖：[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#act,damage,add,flee,reset,interact)、[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#TXT_GREETINGS,seenBefore,act,flee)、[RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#defenseSkill,speed,damage,add,reset,interact)。

import type { GameEvent } from '@logic/GameEvent';
import type { ItemScene } from '@logic/testing/item-scene';
import { Burning } from '@logic/actors/buffs/Burning';
import { ImpShopkeeper } from '@logic/actors/mobs/npcs/ImpShopkeeper';
import { RatKing } from '@logic/actors/mobs/npcs/RatKing';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Dungeon } from '@logic/Dungeon';
import { HeapType } from '@logic/items/HeapType';
import { CorpseDust } from '@logic/items/quest/CorpseDust';
import { putMob } from '@logic/testing/item-scene';
import { lastQuestion, openNpcScene } from '@logic/testing/npc-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

let scene: ItemScene;

afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  scene = openNpcScene();
});

function goods(): void {
  for (const offset of [2, 3]) {
    scene.level.drop(new CorpseDust(), scene.center + offset).type = HeapType.FOR_SALE;
  }
  scene.level.drop(new CorpseDust(), scene.center + 4);
}

function heapCells(): number[] {
  return [...scene.level.heaps.values()].map((heap) => heap.pos - scene.center);
}

function particles(events: readonly GameEvent[]): [string, number][] {
  return events.flatMap((e) =>
    e.kind === 'particles' && typeof e.count === 'number' ? [[e.name, e.count]] : [],
  );
}

describe.each([
  ['Shopkeeper', () => new Shopkeeper()],
  ['ImpShopkeeper', () => new ImpShopkeeper()],
])('%s 逃走', (_name, make) => {
  test.each([
    [
      '受伤（伤害是 0 也算）',
      (keeper: Shopkeeper) => {
        keeper.damage(0, scene.hero);
      },
    ],
    [
      '被加状态',
      (keeper: Shopkeeper) => {
        keeper.add(new Burning());
      },
    ],
  ])('%s', (_case, hurt) => {
    const keeper = putMob(make(), scene.center + 1);
    goods();
    hurt(keeper);
    expect(scene.level.mobs.has(keeper)).toBe(false);
    // 只有待售的物品堆消失。
    expect(heapCells()).toEqual([4]);
    expect(scene.view.events.some((e) => e.kind === 'charRemoved' && e.how === 'vanish')).toBe(
      true,
    );
  });
});

describe('逃走时的粒子', () => {
  test('店主：每堆货一次，自己一次', () => {
    const keeper = putMob(new Shopkeeper(), scene.center + 1);
    goods();
    scene.view.events.length = 0;
    keeper.damage(1, scene.hero);
    expect(particles(scene.view.events)).toEqual([
      ['elmo', 4],
      ['elmo', 4],
      ['elmo', 6],
    ]);
  });

  test('小恶魔店主：自己变成毛絮', () => {
    const keeper = putMob(new ImpShopkeeper(), scene.center + 1);
    goods();
    scene.view.events.length = 0;
    keeper.damage(1, scene.hero);
    expect(particles(scene.view.events)).toEqual([
      ['elmo', 4],
      ['elmo', 4],
      ['wool', 15],
    ]);
  });
});

test('店主每回合花一个时间单位，扔开脚下的东西，复活时留下', () => {
  const keeper = putMob(new Shopkeeper(), scene.center + 1);
  scene.level.drop(new CorpseDust(), keeper.pos);
  const before = keeper.cooldown();
  expect(keeper.act()).toBe(true);
  expect(keeper.cooldown() - before).toBe(1);
  expect(scene.level.heaps.get(keeper.pos)).toBeNull();
  expect(keeper.reset()).toBe(true);
});

test('和店主说话是问卖哪一件', () => {
  putMob(new Shopkeeper(), scene.center + 1).interact();
  const question = lastQuestion(scene);
  expect(question.kind === 'item' && question.mode).toBe('forSale');
});

test('小恶魔店主第一次被看见时打一次招呼', () => {
  const keeper = putMob(new ImpShopkeeper(), scene.center + 1);
  const greetings = () => scene.logs.filter((m) => m.text.includes('Hello, friend!')).length;
  Dungeon.visible[keeper.pos] = false;
  keeper.act();
  expect(greetings()).toBe(0);
  Dungeon.visible[keeper.pos] = true;
  keeper.act();
  keeper.act();
  expect(greetings()).toBe(1);
});

test('鼠王：第一次说话醒过来开始游荡，打不中、不受伤、加不上状态', () => {
  const king = putMob(new RatKing(), scene.center + 1);
  const said = (text: string) => scene.logs.some((m) => m.text.includes(text));
  expect(king.state).toBe(king.SLEEPEING);
  king.interact();
  expect(said("I'm not sleeping!")).toBe(true);
  expect(king.state).toBe(king.WANDERING);
  king.interact();
  expect(said('My kingdom')).toBe(true);

  king.damage(100, scene.hero);
  king.add(new Burning());
  expect(king.HP).toBe(1);
  expect(king.buffs().size).toBe(0);
  expect(king.defenseSkill(scene.hero)).toBe(1000);
  expect(king.speed()).toBe(2);
  expect(king.reset()).toBe(true);
});
