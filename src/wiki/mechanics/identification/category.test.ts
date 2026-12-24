// 页面上说的每种鉴定办法和次数，用固定种子另做一遍和规则代码比。

import { describe, expect, it } from 'vitest';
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
import { cellAt } from '../../core/measure';
import { seededRandom, withRandom } from '../../core/random';
import { openScene } from '../../core/scene';
import { testCategory } from '../../core/testing';
import { collect } from './collect';
import { identification } from '.';

testCategory(identification);

const data = collect();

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
