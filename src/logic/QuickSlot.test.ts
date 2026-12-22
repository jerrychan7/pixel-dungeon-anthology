// 覆盖：[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue,secondaryValue,lastTarget,targeting,select,onSelect,enableSlot,useTargeting,refresh,target,cancel,destroy,QUICKSLOT1,QUICKSLOT2,save,restore,compress)、[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#secondQuickslot:167-169)。

import type { ItemWorld } from '@logic/testing/item-world';
import { Actor } from '@logic/actors/Actor';
import { CharSprite } from '@logic/actors/CharSprite';
import { Rat } from '@logic/actors/mobs/Rat';
import { fillClassIds } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';
import { files } from '@logic/outside';
import { QuickSlot } from '@logic/QuickSlot';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { beforeEach, describe, expect, test, vi } from 'vitest';

class Arrow extends Item {
  constructor() {
    super();
    this.stackable = true;
  }
}

class Horn extends Item {}

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
});

describe('两格的内容', () => {
  test('能堆叠的存类，不能堆叠的存那一件，存了就刷新', () => {
    const horn = new Horn();
    QuickSlot.set(1, new Arrow());
    QuickSlot.set(2, horn);
    expect(QuickSlot.primaryValue).toBe(Arrow);
    expect(QuickSlot.secondaryValue).toBe(horn);
    expect(world.view.events).toEqual([{ kind: 'quickslotChanged' }, { kind: 'quickslotChanged' }]);
  });

  test('按类找身上的物品，用完了得到数量是 0 的', () => {
    expect(QuickSlot.select(1)).toBeNull();
    QuickSlot.primaryValue = Arrow;
    expect(QuickSlot.select(1)?.quantity()).toBe(0);
    expect(QuickSlot.isUsable(1)).toBe(false);
    const arrow = new Arrow();
    arrow.collectToBackpack();
    expect(QuickSlot.select(1)).toBe(arrow);
    expect(QuickSlot.isUsable(1)).toBe(true);
    expect(QuickSlot.select(2)).toBeNull();
  });

  test('要在背包里或者穿在身上才能用', () => {
    const horn = new Horn();
    QuickSlot.secondaryValue = horn;
    expect(QuickSlot.isUsable(2)).toBe(false);
    vi.spyOn(horn, 'isEquipped').mockReturnValue(true);
    expect(QuickSlot.isUsable(2)).toBe(true);
    expect(QuickSlot.isUsable(1)).toBe(false);
  });

  test('整理：第一格空着或者两格相同时，第二格移到第一格', () => {
    const horn = new Horn();
    const after = (
      first: typeof QuickSlot.primaryValue,
      second: typeof QuickSlot.primaryValue,
    ): unknown[] => {
      QuickSlot.primaryValue = first;
      QuickSlot.secondaryValue = second;
      QuickSlot.compress();
      return [QuickSlot.primaryValue, QuickSlot.secondaryValue];
    };
    expect(after(null, horn)).toEqual([horn, null]);
    expect(after(Arrow, Arrow)).toEqual([Arrow, null]);
    expect(after(Arrow, horn)).toEqual([Arrow, horn]);
    expect(after(Arrow, null)).toEqual([Arrow, null]);
    expect(after(null, null)).toEqual([null, null]);
  });
});

describe('存档', () => {
  beforeEach(() => {
    fillClassIds([
      { id: 'test.Arrow', restorable: true, cl: Arrow },
      { id: 'test.Horn', restorable: true, cl: Horn },
    ]);
  });

  test('类写在最外层，身上没有时不写；第二格没显示时不写', () => {
    QuickSlot.primaryValue = Arrow;
    QuickSlot.secondaryValue = Arrow;
    const save = (): readonly string[] => {
      const bundle = files.newBundle();
      QuickSlot.save(bundle);
      return [bundle.getString('quickslot'), bundle.getString('quickslot2')];
    };
    QuickSlot.secondShown = true;
    expect(save()).toEqual(['', '']);
    new Arrow().collectToBackpack();
    expect(save()).toEqual(['test.Arrow', 'test.Arrow']);
    QuickSlot.secondShown = false;
    expect(save()).toEqual(['test.Arrow', '']);
    QuickSlot.primaryValue = new Horn();
    expect(save()).toEqual(['', '']);
  });

  test('读类：先清空，不认识的编号留空', () => {
    QuickSlot.primaryValue = new Horn();
    QuickSlot.secondaryValue = new Horn();
    const bundle = files.newBundle();
    bundle.put('quickslot', 'test.Gone');
    bundle.put('quickslot2', 'test.Arrow');
    QuickSlot.restore(bundle);
    expect(QuickSlot.primaryValue).toBeNull();
    expect(QuickSlot.secondaryValue).toBe(Arrow);
    QuickSlot.restore(files.newBundle());
    expect(QuickSlot.secondaryValue).toBeNull();
  });

  test('对象在自己的容器里写一个真值', () => {
    const horn = new Horn();
    QuickSlot.primaryValue = horn;
    QuickSlot.secondaryValue = horn;
    const bundle = files.newBundle();
    QuickSlot.saveItem(bundle, horn);
    expect(bundle.fields()).toEqual(['quickslot']);
    QuickSlot.secondShown = true;
    QuickSlot.saveItem(bundle, horn);
    expect(bundle.fields()).toEqual(['quickslot', 'quickslot2']);
    const other = files.newBundle();
    QuickSlot.saveItem(other, new Horn());
    expect(other.fields()).toEqual([]);

    const restored = new Horn();
    QuickSlot.restoreItem(other, restored);
    expect(QuickSlot.primaryValue).toBe(horn);
    QuickSlot.restoreItem(bundle, restored);
    expect([QuickSlot.primaryValue, QuickSlot.secondaryValue]).toEqual([restored, restored]);
  });
});

describe('瞄准', () => {
  function rat(cell: number): Rat {
    const mob = new Rat();
    mob.pos = cell;
    mob.HP = mob.HT;
    mob.spriteOrNull = new CharSprite(mob);
    Actor.add(mob);
    Actor.occupyCell(mob);
    return mob;
  }

  function see(...mobs: readonly Rat[]): void {
    vi.spyOn(world.hero, 'visibleEnemies').mockReturnValue(mobs.length);
    vi.spyOn(world.hero, 'visibleEnemy').mockImplementation((i) => {
      const mob = mobs[i];
      if (mob === undefined) {
        throw new RangeError('没有这个敌人');
      }
      return mob;
    });
  }

  const aims = (): unknown[] => world.view.events.filter(({ kind }) => kind === 'aim');

  test('用看得见的敌人里第一个打得到的', () => {
    const near = rat(HERO_CELL + 2);
    const behind = rat(HERO_CELL + 4);
    see(behind, near);
    QuickSlot.useTargeting(1);
    expect(QuickSlot.lastTarget).toBe(near);
    expect([QuickSlot.isTargeting(1), QuickSlot.isTargeting(2)]).toEqual([true, false]);
    expect(aims()).toEqual([{ kind: 'aim', slot: 1, char: near.sprite.ref }]);
  });

  test('上次的目标还打得到就用它', () => {
    const first = rat(HERO_CELL + 2);
    const last = rat(HERO_CELL - 2);
    see(first);
    QuickSlot.lastTarget = last;
    QuickSlot.useTargeting(2);
    expect(QuickSlot.lastTarget).toBe(last);

    Dungeon.visible[last.pos] = false;
    QuickSlot.useTargeting(2);
    expect(QuickSlot.lastTarget).toBe(first);
  });

  test('上次的目标死了或者被挡住时另找；找不到就不瞄准', () => {
    see();
    const dead = rat(HERO_CELL + 2);
    dead.HP = 0;
    QuickSlot.lastTarget = dead;
    QuickSlot.useTargeting(1);
    expect(QuickSlot.isTargeting(1)).toBe(false);
    expect(QuickSlot.lastTarget).toBe(dead);

    const blocked = rat(HERO_CELL + 4);
    QuickSlot.lastTarget = blocked;
    QuickSlot.useTargeting(1);
    expect(QuickSlot.lastTarget).toBeNull();
    expect(aims()).toEqual([]);
  });

  test('目标不在行动者里时，清掉目标但仍然算在瞄准', () => {
    see();
    const gone = rat(HERO_CELL + 2);
    Actor.remove(gone);
    Actor.freeCell(gone.pos);
    QuickSlot.lastTarget = gone;
    // 弹道停在它那一格。
    QuickSlot.useTargeting(1);
    expect(QuickSlot.lastTarget).toBeNull();
    expect(QuickSlot.isTargeting(1)).toBe(QuickSlot.isTargeting(1));
  });

  test('取消瞄准只通知正在瞄准的那一格，保留目标', () => {
    const mob = rat(HERO_CELL + 2);
    see(mob);
    QuickSlot.useTargeting(2);
    world.view.events.length = 0;
    QuickSlot.cancel();
    QuickSlot.cancel();
    expect(world.view.events).toEqual([{ kind: 'aim', slot: 2, char: null }]);
    expect(QuickSlot.lastTarget).toBe(mob);
    expect(QuickSlot.isTargeting(2)).toBe(false);
  });

  test('记下目标，英雄自己不算，可以是 null', () => {
    const mob = rat(HERO_CELL + 2);
    QuickSlot.target(mob);
    QuickSlot.target(world.hero);
    expect(QuickSlot.lastTarget).toBe(mob);
    expect(world.view.events).toEqual([{ kind: 'target', char: mob.sprite.ref, by: 'item' }]);
    QuickSlot.target(null);
    expect(QuickSlot.lastTarget).toBeNull();
    expect(world.view.events.at(-1)).toEqual({ kind: 'target', char: null, by: 'item' });
  });

  test('离开一层时清掉目标和瞄准，不发事件', () => {
    see(rat(HERO_CELL + 2));
    QuickSlot.useTargeting(1);
    world.view.events.length = 0;
    QuickSlot.clearTarget();
    expect([QuickSlot.lastTarget, QuickSlot.isTargeting(1)]).toEqual([null, false]);
    expect(world.view.events).toEqual([]);
  });
});
