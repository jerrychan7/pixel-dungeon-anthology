// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#Hero,preview,tier,attackSkill,defenseSkill,damageRoll,speed,spend,die)。

import type { ItemWorld } from '@logic/testing/item-world';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Fury } from '@logic/actors/buffs/Fury';
import { Char } from '@logic/actors/Char';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Rat } from '@logic/actors/mobs/Rat';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GamesInProgressInfo } from '@logic/GamesInProgress';
import { Ankh } from '@logic/items/Ankh';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { DewVial } from '@logic/items/DewVial';
import { RingOfEvasion, Evasion } from '@logic/items/rings/RingOfEvasion';
import { Haste, RingOfHaste } from '@logic/items/rings/RingOfHaste';
import { Accuracy, RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { files } from '@logic/outside';
import { registerAll } from '@logic/register-all';
import { newItemWorld } from '@logic/testing/item-world';
import { pick, useRolls } from '@logic/testing/rolls';

let world: ItemWorld;
let hero: Hero;
beforeEach(() => {
  world = newItemWorld();
  registerAll();
  hero = world.hero;
});
afterEach(() => {
  vi.restoreAllMocks();
});

// 原版的力量是 10。护甲要求的力量超出多少，是负数表示有富余。
function armorOver(over: number): void {
  const armor = new ClothArmor();
  armor.STR = 10 + over;
  hero.belongings.armor = armor;
}

function ring(
  level: number,
  make: typeof RingOfEvasion | typeof RingOfAccuracy | typeof RingOfHaste,
) {
  const one = new make();
  one.setLevel(level);
  return one;
}

test('新英雄叫 you，察觉 0.1', () => {
  const fresh = new Hero();
  expect([fresh.name, fresh.awareness]).toEqual(['you', 0.1]);
});

test('存档摘要里带英雄的等级', () => {
  const bundle = files.newBundle();
  bundle.put('lvl', 7);
  const info = new GamesInProgressInfo();
  Hero.preview(info, bundle);
  expect(info.level).toBe(7);
});

test('造型的档次是护甲的档次，没穿是 0', () => {
  expect(hero.tier()).toBe(0);
  armorOver(0);
  expect(hero.tier()).toBe(1);
});

describe('命中', () => {
  // 基础命中 10。
  test('武器的系数相乘，1 级的精准之戒乘 1.4', () => {
    const dagger = new Dagger();
    vi.spyOn(dagger, 'acuracyFactor').mockReturnValue(2);
    hero.belongings.weapon = dagger;
    expect(hero.attackSkill(null)).toBe(20);
    new Accuracy(ring(1, RingOfAccuracy)).attachTo(hero);
    expect(hero.attackSkill(null)).toBe(28);
  });

  test.each<[number, number]>([
    [1, 5],
    [2, 10],
  ])('投掷距离 %i 格的目标，命中 %i', (distance, skill) => {
    const dart = new Dart();
    vi.spyOn(dart, 'acuracyFactor').mockReturnValue(1);
    hero.rangedWeapon = dart;
    const rat = new Rat();
    rat.pos = hero.pos + distance;
    expect(hero.attackSkill(rat)).toBe(skill);
  });
});

describe('回避', () => {
  // 基础回避 5。护甲太重时每超 1 点力量除以 1.5。
  test.each<[number, number, number]>([
    [0, 0, 5],
    [0, 1, 6],
    [1, 0, 3],
    [2, 0, 2],
    [1, 4, 6],
  ])('超重 %i、闪避之戒 %i 级时是 %i', (over, level, skill) => {
    armorOver(over);
    if (level > 0) {
      new Evasion(ring(level, RingOfEvasion)).attachTo(hero);
    }
    expect(hero.defenseSkill(hero)).toBe(skill);
  });

  // 盗贼力量有富余时每点加 1；逃亡者正在做事时再乘 2。
  test.each<[HeroSubClass, boolean, number, number]>([
    [HeroSubClass.NONE, true, -2, 7],
    [HeroSubClass.FREERUNNER, false, -2, 7],
    [HeroSubClass.FREERUNNER, true, -2, 14],
    [HeroSubClass.FREERUNNER, true, 0, 10],
  ])('盗贼 %s，正在做事 %s，超重 %i：回避 %i', (subClass, busy, over, skill) => {
    hero.heroClass = HeroClass.ROGUE;
    hero.subClass = subClass;
    hero.curAction = busy ? new HeroActionMove(hero.pos + 3) : null;
    armorOver(over);
    expect(hero.defenseSkill(hero)).toBe(skill);
  });

  test('盗贼的力量富余和闪避之戒相乘；别的职业没有富余加成', () => {
    armorOver(-2);
    hero.heroClass = HeroClass.WARRIOR;
    expect(hero.defenseSkill(hero)).toBe(5);
    hero.heroClass = HeroClass.ROGUE;
    new Evasion(ring(1, RingOfEvasion)).attachTo(hero);
    expect(hero.defenseSkill(hero)).toBe(8);
  });
});

describe('伤害', () => {
  test('空手：力量不超过 10 时是 1，不取随机数', () => {
    useRolls(world.view, []);
    expect(hero.damageRoll()).toBe(1);
  });

  // 原版 Random.IntRange(1, 力量 - 9)。
  test.each<[number, number, number, number]>([
    [11, 1, 2, 2],
    [13, 0, 4, 1],
    [13, 3, 4, 4],
  ])('空手、力量 %i，第 %i 个结果', (str, index, count, damage) => {
    hero.STRValue = str;
    const rolls = useRolls(world.view, [pick(index, count)]);
    expect(hero.damageRoll()).toBe(damage);
    expect(rolls.rest()).toEqual([]);
  });

  test('有武器时用武器的伤害，狂怒乘 1.5', () => {
    const dagger = new Dagger();
    vi.spyOn(dagger, 'damageRoll').mockReturnValue(10);
    hero.belongings.weapon = dagger;
    expect(hero.damageRoll()).toBe(10);
    Buff.affect(hero, Fury);
    expect(hero.damageRoll()).toBe(15);
  });
});

describe('速度和时间', () => {
  test.each<[number, HeroSubClass, number]>([
    [0, HeroSubClass.NONE, 1],
    [0, HeroSubClass.FREERUNNER, 1.6],
    [1, HeroSubClass.FREERUNNER, 1 / 1.3],
    [2, HeroSubClass.NONE, 1.3 ** -2],
  ])('超重 %i、%s：速度 %f', (over, subClass, speed) => {
    armorOver(over);
    hero.subClass = subClass;
    expect(hero.speed()).toBeCloseTo(speed, 10);
  });

  test('逃亡者残废时仍是在减半的速度上乘 1.6', () => {
    hero.subClass = HeroSubClass.FREERUNNER;
    Buff.affect(hero, Cripple);
    expect(hero.speed()).toBeCloseTo(0.8, 10);
  });

  test('1 级的急速之戒让花的时间除以 1.1', () => {
    new Haste(ring(1, RingOfHaste)).attachTo(hero);
    const spend = vi.spyOn(Actor.prototype, 'spend');
    hero.spend(1);
    expect(spend).toHaveBeenCalledWith(1.1 ** -1);
  });
});

describe('死的时候', () => {
  test('满的露水瓶救活自己，放一圈光', () => {
    const vial = new DewVial();
    vial.fill();
    vial.collect(hero.belongings.backpack);
    hero.HP = 0;
    const rays = vi.spyOn(hero.sprite, 'rays');
    hero.curAction = new HeroActionMove(hero.pos + 3);
    hero.die(null);
    expect(hero.isAlive()).toBe(true);
    expect(hero.curAction).toBeNull();
    expect(rays).toHaveBeenCalledWith(8, 0xffff66, true);
  });

  test('带着护身十字架：时间归零，照角色的流程死去，只删游戏文件', () => {
    new Ankh().collect(hero.belongings.backpack);
    hero.HP = 0;
    const fix = vi.spyOn(Actor, 'fixTime');
    const die = vi.spyOn(Char.prototype, 'die');
    const remove = vi.spyOn(DungeonSaves, 'deleteGame').mockImplementation(() => {});
    hero.die(null);
    expect(fix).toHaveBeenCalled();
    expect(die).toHaveBeenCalled();
    expect(remove).toHaveBeenCalledWith(hero.heroClass, false);
  });
});
