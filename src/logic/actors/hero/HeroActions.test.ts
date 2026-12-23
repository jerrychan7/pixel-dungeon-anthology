// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actInteract,actBuy,actPickUp,actOpenChest,actUnlock,actDescend,actAscend)。
// 各个动作做完以后交给回合的返回值、有没有停下等玩家、花掉的东西。

import type { Item } from '@logic/items/Item';
import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import {
  type HeroAction,
  HeroActionAscend,
  HeroActionBuy,
  HeroActionDescend,
  HeroActionInteract,
  HeroActionOpenChest,
  HeroActionPickUp,
  HeroActionUnlock,
} from '@logic/actors/hero/HeroAction';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Dungeon } from '@logic/Dungeon';
import { Food } from '@logic/items/food/Food';
import { HeapType } from '@logic/items/HeapType';
import { IronKey } from '@logic/items/keys/IronKey';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { openMagicScene } from '@logic/testing/magic-scene';
import { eventsOf } from '@logic/testing/small-level';
import { Assets } from '@content/Assets';

class Villager extends NPC {
  talked = 0;

  constructor() {
    super();
    this.name = 'villager';
    this.spriteId = 'RatSprite';
  }

  override interact(): void {
    this.talked += 1;
  }

  override defenseProc(): number {
    return 0;
  }
}

let scene: ItemScene;
let near: number;
let far: number;

beforeEach(() => {
  scene = openMagicScene();
  // 远处的格子要去过才能走过去。
  scene.level.visited.fill(true);
  near = scene.center + 1;
  far = scene.center + 4;
});

afterEach(() => {
  vi.restoreAllMocks();
});

function perform(action: HeroAction): boolean {
  scene.hero.curAction = action;
  return scene.hero.act();
}

// 把一格用墙围起来，走不过去。
function wallIn(cell: number): void {
  for (const offset of [-1, 1, -LevelGrid.WIDTH, LevelGrid.WIDTH]) {
    scene.level.set(cell + offset, Terrain.WALL);
  }
  for (const offset of [-1, 1]) {
    scene.level.set(cell - LevelGrid.WIDTH + offset, Terrain.WALL);
    scene.level.set(cell + LevelGrid.WIDTH + offset, Terrain.WALL);
  }
}

function villagerAt(cell: number): Villager {
  const npc = new Villager();
  npc.pos = cell;
  npc.spriteOrNull = scene.hero.sprite;
  scene.level.mobs.add(npc);
  return npc;
}

function heapAt(cell: number, type: HeapType, item: Item = new Food()): void {
  scene.level.drop(item, cell).type = type;
}

describe('走过去', () => {
  test('走得到时这一步交给回合', () => {
    heapAt(far, HeapType.HEAP);
    expect(perform(new HeroActionPickUp(far))).toBe(true);
    expect(scene.hero.pos).toBe(near);
  });

  test.each([
    ['捡东西', (cell: number) => new HeroActionPickUp(cell)],
    ['开箱子', (cell: number) => new HeroActionOpenChest(cell)],
    ['开门', (cell: number) => new HeroActionUnlock(cell)],
    ['下楼', (cell: number) => new HeroActionDescend(cell)],
    ['买东西', (cell: number) => new HeroActionBuy(cell)],
  ])('%s但走不到', (_name, action) => {
    heapAt(far, HeapType.CHEST);
    wallIn(far);
    scene.level.set(far, Terrain.WALL);
    expect(perform(action(far))).toBe(false);
    expect(scene.hero.ready).toBe(true);
    expect(scene.hero.pos).toBe(scene.center);
  });
});

describe('和人交谈', () => {
  test('在旁边时转过去交谈', () => {
    const npc = villagerAt(near);
    const turn = vi.spyOn(scene.hero.sprite, 'turnTo');
    expect(perform(new HeroActionInteract(npc))).toBe(false);
    expect(npc.talked).toBe(1);
    expect(scene.hero.ready).toBe(true);
    expect(turn).toHaveBeenCalledWith(scene.center, near);
  });

  test('离得远但看得见时走过去', () => {
    expect(perform(new HeroActionInteract(villagerAt(far)))).toBe(true);
  });

  test('看不见时停下', () => {
    const npc = villagerAt(far);
    // 中间隔一道墙：绕得过去，但是看不见。
    for (let dy = -6; dy <= 6; dy += 1) {
      scene.level.set(scene.center + 2 + dy * LevelGrid.WIDTH, Terrain.WALL);
    }
    Dungeon.observe();
    expect(perform(new HeroActionInteract(npc))).toBe(false);
    expect(scene.hero.ready).toBe(true);
  });
});

describe('捡东西', () => {
  test('脚下什么也没有时停下', () => {
    expect(perform(new HeroActionPickUp(scene.center))).toBe(false);
    expect(scene.hero.ready).toBe(true);
  });

  test('认得的力量药水用醒目的颜色报告', () => {
    const potion = new PotionOfStrength();
    potion.setKnown();
    heapAt(scene.center, HeapType.HEAP, potion);
    perform(new HeroActionPickUp(scene.center));
    expect(scene.logs.at(-1)).toMatchObject({ kind: 'positive' });
  });
});

describe('开箱子', () => {
  test('普通箱子不用钥匙', () => {
    heapAt(near, HeapType.CHEST);
    const operate = vi.spyOn(scene.hero.sprite, 'operate');
    const events = eventsOf(scene.view, () => {
      expect(perform(new HeroActionOpenChest(near))).toBe(false);
    });
    expect(operate).toHaveBeenCalledWith(near);
    expect(events).toContainEqual({ kind: 'sound', name: Assets.SND_UNLOCK });
  });

  test('坟墓出声并且震动画面半秒', () => {
    heapAt(near, HeapType.TOMB);
    const events = eventsOf(scene.view, () => {
      perform(new HeroActionOpenChest(near));
    });
    expect(events).toContainEqual({ kind: 'sound', name: Assets.SND_TOMB });
    expect(events).toContainEqual({ kind: 'shake', strength: 1, seconds: 0.5 });
  });

  test('没装在箱子里的东西不能开', () => {
    heapAt(near, HeapType.HEAP);
    const operate = vi.spyOn(scene.hero.sprite, 'operate');
    expect(perform(new HeroActionOpenChest(near))).toBe(false);
    expect(operate).not.toHaveBeenCalled();
    expect(scene.hero.ready).toBe(true);
  });
});

describe('开锁着的门', () => {
  test.each([
    ['门用铁钥匙', Terrain.LOCKED_DOOR, IronKey],
    ['出口用骷髅钥匙', Terrain.LOCKED_EXIT, SkeletonKey],
  ])('%s', (_name, terrain, Kind) => {
    scene.level.set(near, terrain);
    const key = new Kind();
    key.depth = Dungeon.depth;
    key.collect(scene.hero.belongings.backpack);
    const events = eventsOf(scene.view, () => {
      perform(new HeroActionUnlock(near));
    });
    expect(scene.hero.theKey).toBe(key);
    expect(events).toContainEqual({ kind: 'sound', name: Assets.SND_UNLOCK });
    expect(scene.hero.ready).toBe(false);
  });

  test('没有钥匙时说门锁着，停下', () => {
    scene.level.set(near, Terrain.LOCKED_DOOR);
    perform(new HeroActionUnlock(near));
    expect(scene.logs.at(-1)).toMatchObject({ kind: 'warning' });
    expect(scene.hero.ready).toBe(true);
  });
});

describe('上下楼', () => {
  test.each([
    ['下楼', 'descend', (cell: number) => new HeroActionDescend(cell)],
    ['上楼', 'ascend', (cell: number) => new HeroActionAscend(cell)],
  ])('%s多消耗饥饿，饿坏了时不变', (_name, to, action) => {
    Dungeon.depth = 2;
    scene.level.exit = scene.center;
    scene.level.entrance = scene.center;
    const hunger = Buff.affect(scene.hero, Hunger);
    const satisfy = vi.spyOn(hunger, 'satisfy');
    const events = eventsOf(scene.view, () => {
      perform(action(scene.center));
    });
    expect(satisfy).toHaveBeenCalledWith(-Hunger.STARVING / 10);
    expect(events).toContainEqual({ kind: 'leave', to });

    satisfy.mockClear();
    vi.spyOn(hunger, 'isStarving').mockReturnValue(true);
    perform(action(scene.center));
    expect(satisfy).not.toHaveBeenCalled();
  });

  test('第一层没有护身符时不让离开，提示可以关掉', () => {
    scene.level.entrance = scene.center;
    const events = eventsOf(scene.view, () => {
      perform(new HeroActionAscend(scene.center));
    });
    expect(scene.view.questions.at(-1)).toMatchObject({ kind: 'dialog', closable: true });
    expect(events.filter((e) => e.kind === 'leave')).toEqual([]);
    expect(scene.hero.ready).toBe(true);
  });
});

test('站在只有一件的待售物品旁边时弹出买卖窗口', () => {
  heapAt(near, HeapType.FOR_SALE);
  expect(perform(new HeroActionBuy(near))).toBe(false);
  expect(scene.view.questions.at(-1)).toMatchObject({ kind: 'dialog' });
});
