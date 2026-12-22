// 覆盖：[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#tier,attack,damage,TIER,ATTACK,DAMAGE,storeInBundle,restoreFromBundle,duplicate,attackSkill,damageRoll,attackProc,chooseEnemy,sprite,interact,IMMUNITIES,immunities)、[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#level,LEVEL,storeInBundle,restoreFromBundle,spawn,attackSkill,damageRoll,attackProc,act,chooseEnemy,interact,IMMUNITIES,immunities,status)。

import type { Mob } from '@logic/actors/mobs/Mob';
import type { ItemScene } from '@logic/testing/item-scene';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Burning } from '@logic/actors/buffs/Burning';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { putMob, TestMob } from '@logic/testing/item-scene';
import { openNpcScene, reload } from '@logic/testing/npc-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

let scene: ItemScene;

afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  scene = openNpcScene();
});

// chooseEnemy 是受保护的，行动一次以后看它选了谁。
function chosen(mob: Mob): unknown {
  mob.act();
  const enemy: unknown = Reflect.get(mob, 'enemy');
  return enemy;
}

function image(): MirrorImage {
  return putMob(new MirrorImage(), scene.center + 1);
}

function bee(level = 2): Bee {
  const result = putMob(new Bee(), scene.center + 1);
  result.spawn(level);
  result.HP = result.HT;
  return result;
}

describe.each([
  ['镜像', image],
  ['蜜蜂', bee],
])('%s', (_name, make: () => Mob & { interact(): void }) => {
  test('只挑看得见的敌对怪物，挑中以后不换', () => {
    const mob = make();
    // 不让行动时按视距重算视野，下面直接指定哪些格子看得见。
    vi.spyOn(scene.level, 'updateFieldOfView').mockImplementation(() => LevelGrid.fieldOfView);
    expect(chosen(mob)).toBeNull();

    const friend = putMob(new TestMob(), scene.center + 5);
    friend.hostile = false;
    const hidden = putMob(new TestMob(), scene.center + 6);
    writableGrid.fieldOfView[hidden.pos] = false;
    expect(chosen(mob)).toBeNull();

    const foe = putMob(new TestMob(), scene.center + 7);
    expect(chosen(mob)).toBe(foe);
    putMob(new TestMob(), scene.center + 8);
    expect(chosen(mob)).toBe(foe);
  });

  test('和英雄换位，花一步的时间', () => {
    const mob = make();
    const [hero, old] = [scene.hero.pos, mob.pos];
    const before = scene.hero.cooldown();
    mob.interact();
    expect([mob.pos, scene.hero.pos]).toEqual([hero, old]);
    expect(scene.hero.cooldown() - before).toBeCloseTo(1 / scene.hero.speed());
  });
});

describe('镜像', () => {
  test('复制英雄的护甲档次、命中和伤害，以后不变', () => {
    vi.spyOn(scene.hero, 'tier').mockReturnValue(3);
    vi.spyOn(scene.hero, 'attackSkill').mockReturnValue(17);
    const roll = vi.spyOn(scene.hero, 'damageRoll').mockReturnValue(9);
    const mirror = image();
    mirror.duplicate(scene.hero);
    roll.mockReturnValue(1);

    expect([mirror.tier, mirror.attackSkill(null), mirror.damageRoll()]).toEqual([3, 17, 9]);
    expect(mirror.damageRoll()).toBe(9);
    expect(mirror.look().armorTier).toBe(3);

    const saved = reload((b) => {
      mirror.storeInBundle(b);
    });
    const copy = new MirrorImage();
    copy.restoreFromBundle(saved);
    expect([copy.tier, copy.attackSkill(null), copy.damageRoll()]).toEqual([3, 17, 9]);
  });

  test('一开始就在追击，打中一次就消失', () => {
    const mirror = image();
    expect(mirror.state).toBe(mirror.HUNTING);
    expect(mirror.attackProc(putMob(new TestMob(), scene.center + 2), 7)).toBe(7);
    expect(scene.level.mobs.has(mirror)).toBe(false);
    expect(scene.view.events.some((e) => e.kind === 'charRemoved' && e.how === 'die')).toBe(true);
  });

  test('不怕毒气和燃烧', () => {
    expect([...image().immunities()]).toEqual([ToxicGas, Burning]);
  });
});

describe('蜜蜂', () => {
  test('生命、命中和伤害按出生时的层数', () => {
    const insect = bee(6);
    expect([insect.HT, insect.attackSkill(null)]).toEqual([45, 15]);
    expect(insect.flying).toBe(true);
    expect(insect.viewDistance).toBe(4);
    const rolls = Array.from({ length: 200 }, () => insect.damageRoll());
    expect(Math.min(...rolls)).toBe(4);
    expect(Math.max(...rolls)).toBe(11);
  });

  test('打中怪物以后那只怪物改打它', () => {
    const insect = bee();
    const foe = putMob(new TestMob(), scene.center + 2);
    const aggro = vi.spyOn(foe, 'aggro');
    expect(insect.attackProc(foe, 4)).toBe(4);
    expect(aggro).toHaveBeenCalledWith(insect);
  });

  test('每行动一次扣一点生命，麻痹时也扣，扣光就死', () => {
    const insect = bee();
    new Paralysis().attachTo(insect);
    insect.act();
    expect(insect.HP).toBe(insect.HT - 1);
    insect.HP = 1;
    insect.act();
    expect(scene.level.mobs.has(insect)).toBe(false);
  });

  test('没有对手时朝英雄走', () => {
    const insect = putMob(new Bee(), scene.center + 5);
    insect.spawn(3);
    insect.HP = insect.HT;
    const before = insect.cooldown();
    insect.act();
    expect(LevelGrid.distance(insect.pos, scene.center)).toBe(4);
    expect(insect.cooldown() - before).toBeCloseTo(1 / insect.speed());
    expect(insect.state.status()).toBe('This golden bee is wandering');
  });

  test('走不动时花一个时间单位', () => {
    const insect = bee();
    const before = insect.cooldown();
    insect.act();
    expect(insect.cooldown() - before).toBe(1);
  });

  test('看见对手就改成追击，这一次不花时间', () => {
    const insect = bee();
    const foe = putMob(new TestMob(), scene.center + 5);
    const before = insect.cooldown();
    insect.act();
    expect(insect.state).toBe(insect.HUNTING);
    expect(insect.target).toBe(foe.pos);
    expect(insect.cooldown()).toBe(before);
  });

  test('不怕中毒，读档以后数值还在', () => {
    const insect = bee(7);
    expect([...insect.immunities()]).toEqual([Poison]);
    insect.HP = 13;
    const saved = reload((b) => {
      insect.storeInBundle(b);
    });
    const copy = new Bee();
    copy.restoreFromBundle(saved);
    expect([copy.HT, copy.HP, copy.attackSkill(null)]).toEqual([50, 13, 16]);
  });
});
