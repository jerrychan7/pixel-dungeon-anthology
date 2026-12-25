// 页面上说的每种鉴定办法和次数，用固定种子另做一遍和规则代码比。

import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { RingOfMending } from '@logic/items/rings/RingOfMending';
import { RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { PotionOfPurity } from '@logic/items/potions/PotionOfPurity';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { Bag } from '@logic/items/bags/Bag';
import { WandHolster } from '@logic/items/bags/WandHolster';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Statue } from '@logic/actors/mobs/Statue';
import { Weapon } from '@logic/items/weapon/Weapon';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Bones } from '@logic/Bones';
import { registerAll, storedClasses } from '@logic/register-all';
import { registerStored } from '@logic/testing/register-stored';
import { Item } from '@logic/items/Item';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { itemChances } from '@content/item-chances';
import { Bandit } from '@logic/actors/mobs/Bandit';
import { DM300 } from '@logic/actors/mobs/DM300';
import { Thief } from '@logic/actors/mobs/Thief';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import { cellAt } from '../../core/measure';
import { markdownProblems } from '../../core/markdown';
import { seededRandom, withRandom } from '../../core/random';
import { openScene } from '../../core/scene';
import { testCategory } from '../../core/testing';
import { collect } from './collect';
import { identification } from '.';

testCategory(identification);

const data = collect();

describe('正文', () => {
  it('两种语言的占位符和锚点一致，依据的规则文件没改过', () => {
    const source = (language: string): string =>
      readFileSync(new URL(`./${language}.md`, import.meta.url), 'utf8');
    expect(markdownProblems({ en: source('en'), 'zh-Hans': source('zh-Hans') })).toEqual([]);
  });
});

describe('找到的物品', () => {
  it.each([
    ['weapon', () => new ShortSword()],
    ['armor', () => new ClothArmor()],
    ['ring', () => new RingOfMending()],
    ['wand', () => new WandOfFirebolt()],
  ] as const)('%s 的等级分布和抽很多次的结果相近', (kind, make) => {
    openScene();
    const runs = 20_000;
    const seen = new Map<number, number>();
    withRandom(seededRandom(13), () => {
      for (let i = 0; i < runs; i += 1) {
        const item = make();
        item.random();
        seen.set(item.level(), (seen.get(item.level()) ?? 0) + 1);
        if (kind !== 'wand') {
          expect(item.cursed).toBe(item.level() < 0);
        }
      }
    });
    for (const { level, chance } of data.found[kind]) {
      expect((seen.get(level) ?? 0) / runs).toBeCloseTo(chance, 1);
    }
  });
});

describe('鉴定', () => {
  it('扔净化药水时站在范围里也会认出', () => {
    const scene = openScene({ heroClass: 'HUNTRESS', equipped: true });
    const potion = new PotionOfPurity();
    potion.shatter(cellAt(scene, 1));
    expect(potion.isKnown()).toBe(true);
  });

  it('解除诅咒不碰小包里的法杖', () => {
    const { hero } = openScene();
    const holster = new WandHolster();
    holster.collect(hero.belongings.backpack);
    const wand = new WandOfFirebolt();
    wand.cursed = true;
    wand.collect(hero.belongings.backpack);
    expect(holster).toBeInstanceOf(Bag);
    expect(holster.items).toContain(wand);
    ScrollOfRemoveCurse.uncurse(hero, ...hero.belongings.backpack.items);
    expect(wand.cursed).toBe(true);
  });

  it('雕像的武器是鉴定好、带附魔、不低于零级的', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      openScene({ seed, depth: 8 });
      const weapon: unknown = Reflect.get(new Statue(), 'weapon');
      if (!(weapon instanceof Weapon)) {
        throw new TypeError('雕像没有武器。');
      }
      expect([weapon.isIdentified(), weapon.isEnchanted(), weapon.level() >= 0]).toEqual([
        true,
        true,
        true,
      ]);
    }
  });

  it('比零低两级的精准戒指让命中减半', () => {
    const { hero } = openScene();
    Reflect.set(hero, 'attackSkillValue', 1000);
    const ring = new RingOfAccuracy().degradeBy(2);
    hero.belongings.ring1 = ring;
    ring.activate(hero);
    expect(hero.attackSkill(null)).toBeCloseTo(1000 / 1.4 ** 2, -1);
    expect(data.degraded.accuracy).toBeCloseTo(1 / 1.4 ** 2, 2);
  });
});

describe('任务奖励已鉴定', () => {
  it('幽灵造出来的武器和护甲', () => {
    // 找出生格子要有看不见的地方，整层看得见会一直循环。
    const { level } = openScene({ depth: 4, visible: false });
    GhostQuest.reset();
    // 场面的关卡不是 RegularLevel，这个方法只用到找出生格子和放怪物。
    const spawn: unknown = Reflect.get(GhostQuest, 'spawn');
    if (typeof spawn !== 'function') {
      throw new TypeError('没有 spawn。');
    }
    Reflect.apply(spawn, GhostQuest, [level]);
    for (const name of ['weapon', 'armor']) {
      const reward: unknown = Reflect.get(GhostQuest, name);
      expect(reward instanceof Item && reward.isIdentified()).toBe(true);
    }
  });
});

describe('遗骸', () => {
  // 遗骸写进文件，要先登记类的编号。
  beforeAll(() => {
    registerAll();
    registerStored(storedClasses());
  });

  it('装备带诅咒、等级未知，上限按层数', () => {
    const { times, per, plus } = data.bones;
    for (let depth = 1; depth <= 26; depth += 1) {
      const { hero } = openScene({ depth });
      hero.belongings.weapon = new ShortSword().upgradeBy(30);
      hero.belongings.armor = new ClothArmor().upgradeBy(30);
      hero.belongings.ring1 = new RingOfMending().upgradeBy(30);
      hero.belongings.ring2 = new RingOfMending().upgradeBy(30);
      Bones.leave();
      const found = Bones.get();
      expect([found?.cursed, found?.cursedKnown, found?.levelKnown]).toEqual([true, true, false]);
      expect(found?.level()).toBe(Math.trunc(((depth - plus) * times) / per) + plus);
    }
  });

  it('遗骸里可能有戴过的还价戒指和荆棘戒指，仍是固定等级，带诅咒', () => {
    for (const Special of [RingOfHaggler, RingOfThorns]) {
      let checked = 0;
      // 从四个装备栏里随机取一个，取到空的就不留遗骸，所以多试几个种子。
      for (let seed = 1; seed <= 20; seed += 1) {
        const { hero } = openScene({ depth: 11 });
        const ring = new Special().random();
        ring.identify();
        hero.belongings.weapon = null;
        hero.belongings.armor = null;
        hero.belongings.ring1 = ring;
        hero.belongings.ring2 = ring;
        withRandom(seededRandom(seed), () => {
          Bones.leave();
        });
        const found = Bones.get();
        if (found instanceof Special) {
          checked += 1;
          expect([found.cursed, found.level()]).toEqual([true, data.fixedRing]);
        }
      }
      expect(checked).toBeGreaterThan(0);
    }
  });

  it('可堆叠的投掷武器不带诅咒', () => {
    const { hero } = openScene();
    hero.belongings.weapon = new Dart();
    hero.belongings.armor = null;
    hero.belongings.ring1 = null;
    hero.belongings.ring2 = null;
    let checked = 0;
    for (let seed = 1; seed <= 40; seed += 1) {
      withRandom(seededRandom(seed), () => {
        Bones.leave();
      });
      const found = Bones.get();
      if (found instanceof Dart) {
        expect(found.cursed).toBe(false);
        checked += 1;
      }
    }
    expect(checked).toBeGreaterThan(0);
  });
});

describe('还价戒指和荆棘戒指', () => {
  it('随机生成不会出现，由小偷、强盗和 DM-300 掉落，固定加一', () => {
    registerAll();
    openScene();
    const special = [RingOfHaggler, RingOfThorns];
    for (const { id, chance } of itemChances.RING) {
      expect(chance === 0).toBe(special.some((cl) => id === `items.rings.${cl.name}`));
    }
    expect([new Thief(), new Bandit()].map((mob): unknown => Reflect.get(mob, 'loot'))).toEqual([
      RingOfHaggler,
      RingOfHaggler,
    ]);
    const dropped: unknown = Reflect.get(new DM300(), 'loot');
    expect(dropped instanceof RingOfThorns && dropped.level()).toBe(data.fixedRing);
    expect(new RingOfHaggler().random().level()).toBe(data.fixedRing);
  });
});
