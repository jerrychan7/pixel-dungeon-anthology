// 五个首领和写在它们文件里的部件。预期值从 Java 推出来，不取实现里的常量。
// oxlint-disable typescript/no-unsafe-type-assertion -- 测试读私有成员、取刚造出来的对象，取错时断言会失败。
// oxlint-disable max-params -- 数值表的每一列是一个参数。

import type { Mob } from '@logic/actors/mobs/Mob';
import type { SmallScene } from '@logic/testing/small-level';
import { Badge } from '@content/Badge';
import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { Fire } from '@logic/actors/blobs/Fire';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { DM300 } from '@logic/actors/mobs/DM300';
import { Goo } from '@logic/actors/mobs/Goo';
import { King, Undead } from '@logic/actors/mobs/King';
import { Tengu } from '@logic/actors/mobs/Tengu';
import { BurningFist, Larva, RottingFist, Yog } from '@logic/actors/mobs/Yog';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { ArmorKit } from '@logic/items/ArmorKit';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { Terrain } from '@logic/levels/Terrain';
import { Statistics } from '@logic/Statistics';
import { dropped, setMobScene } from '@logic/testing/mob-scene';
import { pick, useRolls } from '@logic/testing/rolls';
import { eventsOf, HERO_POS, place } from '@logic/testing/small-level';
import { Bundle } from '@platform/Bundle';
import { at, setAt } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const { WIDTH } = LevelGrid;
const FAR = HERO_POS + 5;
const NEXT = HERO_POS + 1;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setMobScene();
});

function call(mob: Mob, name: string, ...args: unknown[]): unknown {
  const method = Reflect.get(mob, name) as (...all: unknown[]) => unknown;
  return Reflect.apply(method, mob, args);
}

function range(mob: Mob): [number, number] {
  useRolls(scene.view, [0, 0, 0.999999, 0.999999]);
  return [mob.damageRoll(), mob.damageRoll()];
}

function names(set: ReadonlySet<unknown>): string[] {
  return [...set].map((one) => (one as { name: string }).name);
}

function keysAt(pos: number): number {
  return dropped(pos).filter((item) => item instanceof SkeletonKey).length;
}

// 软泥怪只能在下水道首领层里移动和死亡。
function sewerBossLevel(): SewerBossLevel {
  const level = new SewerBossLevel();
  level.map = [...scene.level.map];
  level.visited = [...scene.level.visited];
  level.mapped = [...scene.level.mapped];
  Dungeon.level = level;
  return level;
}

describe('数值', () => {
  // 类、生命、经验、命中、护甲、最小伤害、最大伤害。
  test.each([
    [Goo, 80, 10, 15, 2, 2, 12],
    [Tengu, 120, 20, 20, 5, 8, 15],
    [DM300, 200, 30, 28, 10, 18, 24],
    [King, 300, 40, 32, 14, 20, 38],
    [Undead, 28, 0, 16, 5, 12, 16],
    [RottingFist, 300, 0, 36, 15, 24, 36],
    [BurningFist, 200, 0, 36, 15, 20, 32],
    [Larva, 25, 0, 30, 8, 15, 20],
  ] as [new () => Mob, number, number, number, number, number, number][])(
    '%o',
    (cl, hp, exp, accuracy, armor, min, max) => {
      const mob = new cl();
      expect([mob.HP, mob.HT, Reflect.get(mob, 'EXP')]).toEqual([hp, hp, exp]);
      expect([mob.attackSkill(scene.hero), mob.dr()]).toEqual([accuracy, armor]);
      expect(range(mob)).toEqual([min, max]);
    },
  );

  test.each([
    [Goo, 12],
    [Tengu, 20],
    [DM300, 18],
    [King, 25],
    [Undead, 15],
    [RottingFist, 25],
    [BurningFist, 25],
    [Larva, 20],
  ] as [new () => Mob, number][])('%o 的闪避', (cl, defense) => {
    const mob = new cl();
    mob.enemySeen = true;
    expect(mob.defenseSkill(scene.hero)).toBe(defense);
  });

  test.each([
    [Goo, ['ToxicGas', 'Death', 'ScrollOfPsionicBlast'], []],
    [Tengu, ['ToxicGas', 'Poison', 'Death', 'ScrollOfPsionicBlast'], []],
    [DM300, ['Death', 'ScrollOfPsionicBlast'], ['ToxicGas']],
    [
      King,
      ['ToxicGas', 'Death', 'ScrollOfPsionicBlast', 'WandOfDisintegration'],
      ['Paralysis', 'Vertigo'],
    ],
    [Undead, [], ['Death', 'Paralysis']],
    [
      Yog,
      [],
      ['Death', 'Terror', 'Amok', 'Charm', 'Sleep', 'Burning', 'ToxicGas', 'ScrollOfPsionicBlast'],
    ],
    [
      RottingFist,
      ['ToxicGas', 'Death', 'ScrollOfPsionicBlast'],
      ['Amok', 'Sleep', 'Terror', 'Poison', 'Vertigo'],
    ],
    [
      BurningFist,
      ['ToxicGas', 'Death', 'ScrollOfPsionicBlast'],
      ['Amok', 'Sleep', 'Terror', 'Burning'],
    ],
  ] as [new () => Mob, string[], string[]][])('%o 的抗性和免疫', (cl, resist, immune) => {
    const mob = new cl();
    expect(names(mob.resistances())).toEqual(resist);
    expect(names(mob.immunities())).toEqual(immune);
  });

  test.each([
    [Goo, 'Goo', 'spawn of Goo'],
    [Tengu, 'Tengu', 'memory of Tengu'],
    [DM300, 'DM-300', 'DM-350'],
    [King, 'King of Dwarves', 'undead King of Dwarves'],
    [Yog, 'Yog-Dzewa', 'echo of Yog-Dzewa'],
  ] as [new () => Mob, string, string][])('%o 到过更深的层以后换名字', (cl, first, again) => {
    expect(new cl().name).toBe(first);
    Statistics.deepestFloor = Dungeon.depth + 1;
    expect(new cl().name).toBe(again);
  });
});

describe('软泥怪', () => {
  test('三分之一开始蓄力，之后能打两格，伤害和命中提高', () => {
    const goo = place(new Goo(), NEXT);
    useRolls(scene.view, [pick(0, 3)]);
    expect(call(goo, 'doAttack', scene.hero)).toBe(true);
    expect(goo.cooldown()).toBe(2);
    expect(range(goo)).toEqual([5, 30]);
    expect(goo.attackSkill(scene.hero)).toBe(30);
    goo.pos = HERO_POS + 2;
    expect(call(goo, 'canAttack', scene.hero)).toBe(true);
    goo.pos = HERO_POS + 3;
    expect(call(goo, 'canAttack', scene.hero)).toBe(false);
  });

  test('蓄力后隔着一格跳过去，命中不提高，打完取消蓄力', () => {
    sewerBossLevel();
    const goo = place(new Goo(), HERO_POS + 2);
    Reflect.set(goo, 'pumpedUp', true);
    const events = eventsOf(scene.view, () => {
      expect(call(goo, 'doAttack', scene.hero)).toBe(false);
    });
    expect(events).toContainEqual(expect.objectContaining({ kind: 'jump', to: NEXT }));
    expect(goo.attackSkill(scene.hero)).toBe(15);
    goo.attack(scene.hero);
    expect(range(goo)).toEqual([2, 12]);
  });

  test('走近目标时取消蓄力', () => {
    sewerBossLevel();
    const goo = place(new Goo(), FAR);
    Reflect.set(goo, 'pumpedUp', true);
    call(goo, 'getCloser', HERO_POS);
    expect(Reflect.get(goo, 'pumpedUp')).toBe(false);
  });

  test('命中后三分之一让对方沾上黏液', () => {
    const goo = place(new Goo(), NEXT);
    useRolls(scene.view, [pick(1, 3)]);
    goo.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Ooze)).toBeNull();
    useRolls(scene.view, [pick(0, 3)]);
    goo.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Ooze)).not.toBeNull();
  });

  test('满血时在水里不回血', () => {
    const goo = place(new Goo(), FAR);
    setAt(writableGrid.water, FAR, true);
    call(goo, 'act');
    expect(goo.HP).toBe(80);
  });

  test('在水里每回合回 1 点', () => {
    const goo = place(new Goo(), FAR);
    goo.HP = 50;
    setAt(writableGrid.water, FAR, true);
    call(goo, 'act');
    expect(goo.HP).toBe(51);
  });

  test('移动时封住入口，死后解封、掉钥匙', () => {
    const level = sewerBossLevel();
    level.entrance = 100;
    const seal = vi.spyOn(level, 'seal');
    const goo = place(new Goo(), FAR);
    goo.move(FAR + 1);
    expect(seal).toHaveBeenCalled();
    expect(level.entrance).toBe(0);
    const events = eventsOf(scene.view, () => {
      goo.die(null);
    });
    expect(level.entrance).toBe(100);
    expect(keysAt(FAR + 1)).toBe(1);
    expect(events).toContainEqual({ kind: 'bossSlain' });
    expect(scene.log.map((one) => one.text).join()).toContain('glurp... glurp...');
  });
});

describe('天狗', () => {
  test('没解锁本职业的精通时不掉书，解锁以后掉', () => {
    const unlocked = vi.spyOn(Badges, 'isUnlocked').mockReturnValue(true);
    place(new Tengu(), FAR).die(null);
    expect(unlocked).toHaveBeenCalledWith(Badge.MASTERY_WARRIOR);
    expect(dropped(FAR).some((item) => item instanceof TomeOfMastery)).toBe(false);
    unlocked.mockReturnValue(false);
    place(new Tengu(), NEXT).die(null);
    expect(dropped(NEXT).some((item) => item instanceof TomeOfMastery)).toBe(true);
    expect(keysAt(NEXT)).toBe(1);
  });

  test('看得见目标格子时用跳的，不落在对手旁边', () => {
    const tengu = place(new Tengu(), FAR);
    writableGrid.fieldOfView.fill(true);
    tengu.enemy = scene.hero;
    expect(call(tengu, 'getCloser', HERO_POS)).toBe(true);
    expect(tengu.pos).not.toBe(FAR);
    expect(LevelGrid.adjacent(tengu.pos, HERO_POS)).toBe(false);
    expect(tengu.cooldown()).toBe(1);
  });

  test('跳的时候把看得见的失效陷阱变成毒镖陷阱', () => {
    const tengu = place(new Tengu(), FAR);
    writableGrid.fieldOfView.fill(false);
    for (const cell of [100, 101, 200]) {
      setAt(writableGrid.fieldOfView, cell, true);
    }
    scene.level.set(100, Terrain.INACTIVE_TRAP);
    const set = vi.spyOn(scene.level, 'set');
    // 第一个陷阱取到第 100 格。它变成毒镖陷阱以后不能走，再取到它要重取，其余三个取第 101 格；落点取第 200 格。
    const cells = [100, 100, 101, 101, 101, 200];
    useRolls(
      scene.view,
      cells.map((cell) => pick(cell, 1024)),
    );
    call(tengu, 'jump');
    expect(set.mock.calls).toEqual([[100, Terrain.POISON_TRAP]]);
    expect(tengu.pos).toBe(200);
  });

  test('攻击满五次、又贴着对手时跳开', () => {
    const tengu = place(new Tengu(), NEXT);
    writableGrid.fieldOfView.fill(true);
    tengu.enemy = scene.hero;
    for (let i = 0; i < 4; i += 1) {
      call(tengu, 'doAttack', scene.hero);
      expect(tengu.pos).toBe(NEXT);
    }
    call(tengu, 'doAttack', scene.hero);
    expect(tengu.pos).not.toBe(NEXT);
    expect(Reflect.get(tengu, 'timeToJump')).toBe(5);
  });
});

describe('DM-300', () => {
  test('每回合在脚下放毒气', () => {
    const dm = place(new DM300(), FAR);
    call(dm, 'act');
    expect((scene.level.blobs.get(ToxicGas) as ToxicGas).volume).toBe(30);
  });

  test('踩到失效陷阱时修自己，落石砸晕旁边的角色', () => {
    const dm = place(new DM300(), HERO_POS + 2);
    dm.HP = 100;
    scene.level.set(NEXT, Terrain.INACTIVE_TRAP);
    // 修复量 Int(1, 100) 取到 11，然后在八个格子里取左边那个。
    useRolls(scene.view, [pick(10, 99), pick(0, 8)]);
    dm.move(NEXT);
    expect(dm.HP).toBe(111);
    expect(scene.hero.buff(Paralysis)).not.toBeNull();
    expect(scene.log.map((one) => one.text).join()).toContain('repairs itself');
  });

  test('满血时踩到失效陷阱不修', () => {
    const dm = place(new DM300(), FAR);
    scene.level.set(FAR, Terrain.INACTIVE_TRAP);
    dm.move(FAR);
    expect(dm.HP).toBe(200);
    expect(scene.log.map((one) => one.text).join()).not.toContain('repairs itself');
  });

  test('落在空地上的石头把地面弄花', () => {
    const dm = place(new DM300(), FAR);
    useRolls(scene.view, [pick(1, 8)]);
    dm.move(FAR);
    expect(scene.level.map[FAR + 1]).toBe(Terrain.EMPTY_DECO);
  });

  test('死后掉钥匙', () => {
    place(new DM300(), FAR).die(null);
    expect(keysAt(FAR)).toBe(1);
  });
});

describe('矮人国王', () => {
  const LEFT = CityBossLevel.pedestal(true);
  const RIGHT = CityBossLevel.pedestal(false);

  test('亡灵的数量按加入和移出回合计，造国王时清零', () => {
    const undead = place(new Undead(), FAR);
    expect(Undead.count).toBe(1);
    expect(undead.state).toBe(undead.WANDERING);
    Actor.remove(undead);
    expect(Undead.count).toBe(0);
    Undead.count = 3;
    place(new King(), NEXT);
    expect(Undead.count).toBe(0);
  });

  test('亡灵还能召的时候往基座走，站上去才出手', () => {
    const king = place(new King(), LEFT);
    expect(call(king, 'canAttack', scene.hero)).toBe(true);
    king.pos = NEXT;
    expect(call(king, 'canAttack', scene.hero)).toBe(false);
    Undead.count = 5;
    expect(call(king, 'canAttack', scene.hero)).toBe(true);
  });

  test('亡灵数到了上限就不再召唤', () => {
    const king = place(new King(), LEFT);
    Undead.count = 1;
    expect(call(king, 'canAttack', scene.hero)).toBe(false);
  });

  test('已经有亡灵时只补到上限', () => {
    const king = place(new King(), LEFT);
    king.HP = 150;
    Undead.count = 2;
    king.attack(scene.hero);
    expect([...scene.level.mobs].filter((mob) => mob instanceof Undead)).toHaveLength(1);
  });

  test.each([
    [300, 1],
    [241, 1],
    [240, 2],
    [1, 5],
    [0, 6],
  ])('生命 %i 时亡灵上限是 %i', (hp, size) => {
    const king = new King();
    king.HP = hp;
    expect(call(king, 'maxArmySize')).toBe(size);
  });

  test('在基座上召唤到上限，下一次去另一个基座', () => {
    const king = place(new King(), LEFT);
    king.HP = 150;
    king.attack(scene.hero);
    const undead = [...scene.level.mobs].filter((mob) => mob instanceof Undead);
    expect([undead.length, Undead.count]).toEqual([3, 3]);
    expect(undead.every((mob) => LevelGrid.adjacent(mob.pos, LEFT))).toBe(true);
    expect(Reflect.get(king, 'nextPedestal')).toBe(false);
    expect(scene.hero.HP).toBe(30);
  });

  test('打站在基座上的人时换基座', () => {
    const king = place(new King(), LEFT - 1);
    scene.hero.pos = LEFT;
    Actor.occupyCell(scene.hero);
    Undead.count = 5;
    king.attack(scene.hero);
    expect(Reflect.get(king, 'nextPedestal')).toBe(false);
    expect(RIGHT).not.toBe(LEFT);
  });

  test.each([true, false])('下一个基座是 %o 时原样读回来', (next) => {
    const king = new King();
    Reflect.set(king, 'nextPedestal', next);
    const bundle = new Bundle();
    king.storeInBundle(bundle);
    const read = Bundle.read(Bundle.write(bundle));
    const again = new King();
    again.restoreFromBundle(read as Bundle);
    expect(Reflect.get(again, 'nextPedestal')).toBe(next);
  });

  test('死后掉护甲工具包和钥匙', () => {
    place(new King(), FAR).die(null);
    expect(dropped(FAR).some((item) => item instanceof ArmorKit)).toBe(true);
    expect(keysAt(FAR)).toBe(1);
  });

  test('亡灵五分之一麻痹，挨毒气时清掉脚下的毒气', () => {
    const undead = place(new Undead(), NEXT);
    useRolls(scene.view, [pick(1, 5)]);
    undead.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Paralysis)).toBeNull();
    useRolls(scene.view, [pick(0, 5)]);
    undead.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Paralysis)).not.toBeNull();
    const gas = new ToxicGas();
    gas.seed(NEXT, 10);
    undead.damage(1, gas);
    expect(gas.cur[NEXT]).toBe(0);
  });
});

describe('尤格', () => {
  test('两只拳头出现在周围两个不同的格子', () => {
    const yog = place(new Yog(), FAR);
    yog.spawnFists();
    const fists = [...scene.level.mobs].filter((mob) => mob !== yog);
    expect(fists.map((mob) => mob.constructor)).toEqual([RottingFist, BurningFist]);
    expect(fists.every((mob) => LevelGrid.adjacent(mob.pos, FAR))).toBe(true);
    expect(at(fists, 0).pos).not.toBe(at(fists, 1).pos);
  });

  test('有拳头时伤害右移拳头数，并召唤拳头', () => {
    const yog = place(new Yog(), FAR);
    const fist = place(new RottingFist(), NEXT);
    place(new BurningFist(), NEXT + WIDTH);
    yog.damage(100, new Object());
    expect(yog.HP).toBe(275);
    expect(fist.target).toBe(FAR);
    fist.die(null);
    yog.damage(100, new Object());
    expect(yog.HP).toBe(225);
  });

  test('挨打时在旁边生一只追击的幼虫', () => {
    const yog = place(new Yog(), FAR);
    yog.defenseProc(scene.hero, 1);
    const larva = [...scene.level.mobs].find((mob) => mob instanceof Larva) as Larva;
    expect(LevelGrid.adjacent(larva.pos, FAR)).toBe(true);
    expect(larva.state).toBe(larva.HUNTING);
  });

  test('不理会召唤，死时带走拳头、掉钥匙', () => {
    const yog = place(new Yog(), FAR);
    yog.beckon(HERO_POS);
    expect(yog.state).toBe(yog.PASSIVE);
    expect(yog.target).toBe(-1);
    const fist = place(new BurningFist(), NEXT);
    yog.die(null);
    expect(fist.isAlive()).toBe(false);
    expect(keysAt(FAR)).toBe(1);
  });

  test('两只拳头取到同一格时重新取', () => {
    const yog = place(new Yog(), FAR);
    useRolls(scene.view, [pick(0, 8), pick(0, 8), pick(0, 8), pick(1, 8)]);
    yog.spawnFists();
    const fists = [...scene.level.mobs].filter((mob) => mob !== yog);
    expect(at(fists, 0).pos).not.toBe(at(fists, 1).pos);
  });

  test('腐烂之拳在水里回血，可以超过上限', () => {
    const fist = place(new RottingFist(), FAR);
    fist.HP = 299;
    setAt(writableGrid.water, FAR, true);
    call(fist, 'act');
    expect(fist.HP).toBe(303);
  });

  test('腐烂之拳三分之一让对方沾上黏液', () => {
    const fist = place(new RottingFist(), NEXT);
    useRolls(scene.view, [pick(0, 3)]);
    fist.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Ooze)).not.toBeNull();
  });

  test('燃烧之拳周围九格起火', () => {
    const fist = place(new BurningFist(), FAR);
    call(fist, 'act');
    expect((scene.level.blobs.get(Fire) as Fire).volume).toBe(18);
  });

  test('燃烧之拳远程打中时不算护甲，再花一次时间', () => {
    const fist = place(new BurningFist(), FAR);
    expect(call(fist, 'canAttack', scene.hero)).toBe(true);
    const hit = vi.spyOn(Char, 'hit');
    useRolls(scene.view, [0.9, 0.1, 0, 0]);
    expect(fist.attack(scene.hero)).toBe(true);
    expect(hit).toHaveBeenCalledWith(fist, scene.hero, true);
    expect([scene.hero.HP, fist.cooldown()]).toEqual([10, 1]);
  });

  test('燃烧之拳远程打死英雄时记下死因', () => {
    const fist = place(new BurningFist(), FAR);
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    scene.hero.HP = 1;
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    fist.attack(scene.hero);
    expect(fail).toHaveBeenCalled();
  });

  test('燃烧之拳打相邻的目标用普通攻击', () => {
    const fist = place(new BurningFist(), NEXT);
    const proc = vi.spyOn(fist, 'attackProc');
    scene.hero.HP = 500;
    useRolls(scene.view, [0.9, 0.1, 0, 0, 0, 0, 0, 0]);
    fist.attack(scene.hero);
    expect(proc).toHaveBeenCalled();
    expect(fist.cooldown()).toBe(0);
  });
});
