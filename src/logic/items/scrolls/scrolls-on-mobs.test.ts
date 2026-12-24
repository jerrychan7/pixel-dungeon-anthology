// 覆盖：[ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead)、[ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#doRead)、[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#doRead)、[ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead)、[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#AC_READ,TIME_TO_READ,TXT_BLINDED,actions,execute,doRead,isUpgradable,isIdentified)。
// 1.9.2a 的改动见 [ScrollOfWipeOut.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)、[ScrollHolder.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab)。期望值按官方安装包。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Rage } from '@logic/actors/buffs/Rage';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Terror } from '@logic/actors/buffs/Terror';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Dungeon } from '@logic/Dungeon';
import { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { ScrollHolder } from '@logic/items/bags/ScrollHolder';
import { ScrollOfChallenge } from '@logic/items/scrolls/ScrollOfChallenge';
import { ScrollOfLullaby } from '@logic/items/scrolls/ScrollOfLullaby';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { ScrollOfTerror } from '@logic/items/scrolls/ScrollOfTerror';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { openItemScene, putMob, sounds, TestMob, use } from '@logic/testing/item-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
});

function hide(pos: number): void {
  writableGrid.fieldOfView[pos] = false;
  Dungeon.visible[pos] = false;
}

function putHeap(pos: number, type: HeapType): Heap {
  const heap = new Heap();
  heap.pos = pos;
  heap.drop(new ScrollOfWipeOut());
  heap.type = type;
  scene.level.heaps.put(pos, heap);
  return heap;
}

function cooldown(mob: Mob | ItemScene['hero'], c: new () => Buff): number {
  return mob.buff(c)?.cooldown() ?? -1;
}

const readPose = expect.objectContaining({ kind: 'act', pose: 'read' }) as unknown;

describe('挑战卷轴', () => {
  test('每个怪物都被叫过来，只有看得见的加狂怒，时长是距离', () => {
    const near = putMob(new TestMob(), scene.center + 3);
    const hidden = putMob(new TestMob(), scene.center + 5);
    hide(hidden.pos);

    const scroll = new ScrollOfChallenge();
    use(scene.hero, scroll, 'READ');

    expect(near.beckoned).toEqual([scene.center]);
    expect(hidden.beckoned).toEqual([scene.center]);
    expect(cooldown(near, Rage)).toBe(3);
    expect(hidden.buff(Rage)).toBeNull();
    expect(scroll.isKnown()).toBe(true);
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['warning', 'The scroll emits a challenging roar that echoes throughout the dungeon!'],
    ]);
    expect(sounds(scene.view.events)).toContain(Assets.SND_CHALLENGE);
    expect(scene.view.events.at(-1)).toEqual(readPose);
  });

  test('装成箱子的宝箱怪现形并被叫过来，物品堆销毁，别的箱子不变', () => {
    const mimicHeap = putHeap(scene.center + 4, HeapType.MIMIC);
    const chest = putHeap(scene.center - 4, HeapType.CHEST);

    use(scene.hero, new ScrollOfChallenge(), 'READ');

    const mimics = [...scene.level.mobs].filter((mob) => mob instanceof Mimic);
    expect(mimics.map((mob) => [mob.pos, mob.target])).toEqual([[scene.center + 4, scene.center]]);
    expect(mimicHeap.isEmpty()).toBe(true);
    expect(scene.level.heaps.get(scene.center + 4)).toBeNull();
    expect(scene.level.heaps.get(scene.center - 4)).toBe(chest);
  });

  test('宝箱怪推开英雄以后，目标是英雄的新位置', () => {
    putHeap(scene.center, HeapType.MIMIC);

    use(scene.hero, new ScrollOfChallenge(), 'READ');

    const mimic = [...scene.level.mobs].find((mob) => mob instanceof Mimic);
    expect(scene.hero.pos).not.toBe(scene.center);
    expect(mimic?.target).toBe(scene.hero.pos);
  });

  test('现不了形时保持原样', () => {
    const heap = putHeap(scene.center + 4, HeapType.MIMIC);
    vi.spyOn(Mimic, 'spawnAt').mockReturnValueOnce(null);

    use(scene.hero, new ScrollOfChallenge(), 'READ');

    expect(heap.type).toBe(HeapType.MIMIC);
    expect(scene.level.heaps.get(scene.center + 4)).toBe(heap);
  });
});

describe('催眠卷轴', () => {
  test('没有怪物', () => {
    const scroll = new ScrollOfLullaby();
    use(scene.hero, scroll, 'READ');
    expect(scene.logs.map((log) => log.text)).toEqual(['The scroll utters a soothing melody.']);
    expect(scroll.isKnown()).toBe(true);
    expect(sounds(scene.view.events)).toEqual([Assets.SND_LULLABY]);
    expect(scene.view.events.at(-1)).toEqual(readPose);
  });

  test('免疫的和看不见的不算', () => {
    const rat = putMob(new TestMob('rat'), scene.center + 2);
    const golem = putMob(new TestMob('golem', 30, [Sleep]), scene.center + 3);
    const hidden = putMob(new TestMob('crab'), scene.center + 4);
    hide(hidden.pos);
    golem.state = golem.HUNTING;
    hidden.state = hidden.HUNTING;
    rat.state = rat.HUNTING;

    use(scene.hero, new ScrollOfLullaby(), 'READ');

    expect(rat.state).toBe(rat.SLEEPEING);
    expect(golem.state).toBe(golem.HUNTING);
    expect(hidden.state).toBe(hidden.HUNTING);
    expect(scene.logs.map((log) => log.text)).toEqual([
      'The scroll utters a soothing melody and the rat falls asleep!',
    ]);
  });

  test('两个以上', () => {
    putMob(new TestMob(), scene.center + 2);
    putMob(new TestMob(), scene.center + 3);
    use(scene.hero, new ScrollOfLullaby(), 'READ');
    expect(scene.logs.map((log) => log.text)).toEqual([
      'The scroll utters a soothing melody and the monsters fall asleep!',
    ]);
  });
});

describe('恐惧卷轴', () => {
  test('没有怪物', () => {
    const scroll = new ScrollOfTerror();
    use(scene.hero, scroll, 'READ');
    expect(scene.logs.map((log) => log.text)).toEqual([
      'The scroll emits a brilliant flash of red light',
    ]);
    expect(scroll.isKnown()).toBe(true);
    expect(sounds(scene.view.events)).toEqual([Assets.SND_READ]);
    expect(scene.view.events).toContainEqual(
      expect.objectContaining({ kind: 'rays', count: 5, color: 0xff0000, additive: true }),
    );
    expect(scene.view.events.at(-1)).toEqual(readPose);
  });

  test('记下英雄的编号，看不见的不算', () => {
    const rat = putMob(new TestMob('rat'), scene.center + 2);
    const hidden = putMob(new TestMob('crab'), scene.center + 4);
    hide(hidden.pos);

    use(scene.hero, new ScrollOfTerror(), 'READ');

    expect(rat.buff(Terror)?.object).toBe(scene.hero.id());
    expect(cooldown(rat, Terror)).toBe(Terror.DURATION);
    expect(hidden.buff(Terror)).toBeNull();
    expect(scene.logs.map((log) => log.text)).toEqual([
      'The scroll emits a brilliant flash of red light and the rat flees!',
    ]);
  });

  test('免疫的挂不上，但照样计数', () => {
    const rat = putMob(new TestMob('rat'), scene.center + 2);
    const golem = putMob(new TestMob('golem', 30, [Terror]), scene.center + 3);
    use(scene.hero, new ScrollOfTerror(), 'READ');
    expect(rat.buff(Terror)).not.toBeNull();
    expect(golem.buff(Terror)).toBeNull();
    expect(scene.logs.map((log) => log.text)).toEqual([
      'The scroll emits a brilliant flash of red light and the monsters flee!',
    ]);
  });
});

describe('灵能爆炸卷轴', () => {
  test('先掷失明时长，再掷伤害，最后掷英雄的时长', () => {
    const mob = putMob(new TestMob('rat', 31), scene.center + 2);
    const hidden = putMob(new TestMob('crab'), scene.center + 4);
    hide(hidden.pos);
    const rolls: string[] = [];
    const int = vi.spyOn(Random, 'Int').mockImplementation((...args: number[]) => {
      rolls.push(`Int ${args.join(' ')}`);
      return rolls.length === 1 ? 3 : 5;
    });
    const range = vi.spyOn(Random, 'IntRange').mockImplementation((min, max) => {
      rolls.push(`IntRange ${min} ${max}`);
      return 7;
    });

    const scroll = new ScrollOfPsionicBlast();
    scene.view.events.length = 0;
    scene.logs.length = 0;
    use(scene.hero, scroll, 'READ');
    int.mockRestore();
    range.mockRestore();

    expect(rolls).toEqual(['Int 3 6', 'IntRange 1 20', 'Int 3 6']);
    expect(mob.hits).toEqual([{ damage: 7, source: scroll }]);
    expect(mob.HP).toBe(24);
    expect(cooldown(mob, Blindness)).toBe(3);
    expect(cooldown(scene.hero, Blindness)).toBe(5);
    expect(hidden.hits).toEqual([]);
    expect(hidden.buff(Blindness)).toBeNull();
    expect(scroll.isKnown()).toBe(true);
    expect(scene.view.events.find((e) => e.kind !== 'quickslotChanged')).toEqual({
      kind: 'screenFlash',
      color: 0xffffff,
    });
    expect(sounds(scene.view.events)[0]).toBe(Assets.SND_BLAST);
    expect(scene.view.events.at(-1)).toEqual(readPose);
  });

  test('失明以后马上更新视野', () => {
    use(scene.hero, new ScrollOfPsionicBlast(), 'READ');
    expect(Dungeon.visible[scene.center + 1]).toBe(true);
    expect(Dungeon.visible[scene.center + 5]).toBe(false);
  });

  test('免疫只免伤害，不免失明', () => {
    const mob = putMob(new TestMob('mimic', 30, [ScrollOfPsionicBlast]), scene.center + 2);
    use(scene.hero, new ScrollOfPsionicBlast(), 'READ');
    expect(mob.HP).toBe(30);
    expect(mob.buff(Blindness)).not.toBeNull();
  });

  test('生命上限是 1 的伤害是 1，途中死掉几个也不影响别的', () => {
    const mobs = [1, 2, 3].map((x) => putMob(new TestMob('image', 1), scene.center + x));
    use(scene.hero, new ScrollOfPsionicBlast(), 'READ');
    expect(mobs.map((mob) => mob.hits.map((hit) => hit.damage))).toEqual([[1], [1], [1]]);
    expect(scene.level.mobs.size).toBe(0);
  });
});

describe('毁灭卷轴', () => {
  class Boss extends TestMob {
    override isBoss(): boolean {
      return true;
    }
  }

  test('不是首领的全部死亡，看不看得见都一样', () => {
    const rat = putMob(new TestMob('rat', 30, [ScrollOfWipeOut]), scene.center + 2);
    const hidden = putMob(new TestMob('crab'), scene.center + 4);
    hide(hidden.pos);
    const boss = putMob(new Boss('goo'), scene.center + 6);
    const next = vi.spyOn(Random, 'Float');

    const scroll = new ScrollOfWipeOut();
    scene.view.events.length = 0;
    scene.logs.length = 0;
    use(scene.hero, scroll, 'READ');

    expect(rat.deathCauses).toEqual([scroll]);
    expect(rat.hits).toEqual([]);
    expect(hidden.deathCauses).toEqual([scroll]);
    expect(boss.isAlive()).toBe(true);
    expect([...scene.level.mobs]).toEqual([boss]);
    // 音高由画面取随机数，逻辑里不取。
    expect(next).not.toHaveBeenCalledWith(0.6, 0.9);
    next.mockRestore();
    expect(scene.view.events.filter((e) => e.kind !== 'quickslotChanged').slice(0, 2)).toEqual([
      { kind: 'screenFlash', color: 0x224477 },
      {
        kind: 'particles',
        at: { char: scene.hero.sprite.ref, part: 'center' },
        name: 'wrath',
        count: 30,
        interval: 0.01,
      },
    ]);
    expect(scene.view.events.filter((event) => event.kind === 'sound')).toEqual([
      { kind: 'sound', name: Assets.SND_CURSED, volume: 0.3, rate: { min: 0.6, max: 0.9 } },
      { kind: 'sound', name: Assets.SND_CURSED, volume: 0.3, rate: { min: 0.6, max: 0.9 } },
    ]);
    expect(scene.view.events.at(-1)).toEqual(readPose);
  });

  test('待售的和装成箱子的变成普通物品堆，别的不变', () => {
    const forSale = putHeap(scene.center + 2, HeapType.FOR_SALE);
    const hiddenSale = putHeap(scene.center + 3, HeapType.FOR_SALE);
    hide(hiddenSale.pos);
    const mimic = putHeap(scene.center + 4, HeapType.MIMIC);
    const chest = putHeap(scene.center + 5, HeapType.CHEST);

    use(scene.hero, new ScrollOfWipeOut(), 'READ');

    expect([forSale.type, hiddenSale.type, mimic.type, chest.type]).toEqual([
      HeapType.HEAP,
      HeapType.HEAP,
      HeapType.HEAP,
      HeapType.CHEST,
    ]);
    const { events } = scene.view;
    const atHeaps = events.filter((event) => event.kind === 'particles' && 'cell' in event.at);
    expect(atHeaps).toEqual([
      {
        kind: 'particles',
        at: { cell: forSale.pos, part: 'center' },
        name: 'coin',
        count: 2,
        interval: 0,
      },
    ]);
    expect(events.flatMap((event) => (event.kind === 'heapChanged' ? [event.cell] : []))).toEqual([
      mimic.pos,
    ]);
    expect(sounds(events)).toEqual([Assets.SND_CURSED]);
  });

  test('怪物死后掉下来的待售物品也算', () => {
    class Seller extends TestMob {
      override die(cause: object | null): void {
        super.die(cause);
        putHeap(this.pos, HeapType.FOR_SALE);
      }
    }
    const seller = putMob(new Seller(), scene.center + 2);
    use(scene.hero, new ScrollOfWipeOut(), 'READ');
    expect(scene.level.heaps.get(seller.pos)?.type).toBe(HeapType.HEAP);
  });

  test('卷轴袋收它', () => {
    const scroll = new ScrollOfWipeOut();
    const holder = new ScrollHolder();
    expect(holder.grab(scroll)).toBe(true);
    holder.collect(scene.hero.belongings.backpack);
    scroll.collect(scene.hero.belongings.backpack);
    expect(holder.items).toEqual([scroll]);
  });

  test('失明时不能读，也不消耗', () => {
    Buff.prolong(scene.hero, Blindness, 5);
    const scroll = new ScrollOfWipeOut();
    scene.view.events.length = 0;
    scene.logs.length = 0;
    use(scene.hero, scroll, 'READ');
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['warning', "You can't read a scroll while blinded"],
    ]);
    expect(scene.hero.belongings.backpack.contains(scroll)).toBe(true);
  });

  test('读掉一张，花掉一回合；有敌人看着时隐形解除', () => {
    const scroll = new ScrollOfWipeOut();
    scroll.setQuantity(2);
    Buff.affect(scene.hero, Invisibility, Invisibility.DURATION);
    vi.spyOn(scene.hero, 'visibleEnemies').mockReturnValue(1);
    const spend = vi.spyOn(scene.hero, 'spend');

    use(scene.hero, scroll, 'READ');

    expect(scroll.quantity()).toBe(1);
    expect(spend.mock.calls).toEqual([[1]]);
    expect(scene.hero.ready).toBe(false);
    expect(scene.hero.buff(Invisibility)).toBeNull();
  });

  test('动作比普通物品多一个阅读，别的动作交给父类', () => {
    const scroll = new ScrollOfWipeOut();
    expect(scroll.actions(scene.hero)).toEqual(['DROP', 'THROW', 'READ']);
    expect(scroll.defaultAction).toBe('READ');
    expect(scroll.stackable).toBe(true);
    expect(scroll.isUpgradable()).toBe(false);
    expect(scroll.isIdentified()).toBe(true);

    scroll.collect(scene.hero.belongings.backpack);
    scroll.execute(scene.hero, 'DROP');
    expect(scene.level.heaps.get(scene.center)?.peek()).toBe(scroll);
  });
});
