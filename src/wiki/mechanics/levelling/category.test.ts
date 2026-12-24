// 页面上的公式和数，和规则代码用固定种子跑很多次的结果比。

import { describe, expect, it } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { Combo } from '@logic/actors/buffs/Combo';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Item } from '@logic/items/Item';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { objectOf } from '../../core/game';
import { putTarget } from '../../core/measure';
import { seededRandom, withRandom } from '../../core/random';
import { openScene } from '../../core/scene';
import { testCategory } from '../../core/testing';
import { ARMORS, collect, MELEE, usesToBreak, WEARING } from './collect';
import { levelling } from '.';

testCategory(levelling);

const data = collect();
const random = seededRandom(7);

describe('经验', () => {
  it('升下一级要 5 + 5 × L，多出的留着', () => {
    for (let run = 0; run < 100; run += 1) {
      const { hero } = openScene({ seed: run + 1 });
      let level = 1;
      let spare = 0;
      for (let gain = 0; gain < 10; gain += 1) {
        const xp = random.IntRange(1, 60);
        hero.earnExp(xp);
        spare += xp;
        while (spare >= 5 + 5 * level) {
          spare -= 5 + 5 * level;
          level += 1;
        }
        expect([hero.lvl, hero.exp]).toEqual([level, spare]);
      }
      expect(hero.HT).toBe(20 + data.hero.gain.health * (level - 1));
    }
  });

  it('怪物过了上限就不给经验', () => {
    for (const { id, experience, lastLevel } of data.mobs.gives) {
      openScene();
      const mob = objectOf(id);
      if (!(mob instanceof Mob)) {
        throw new TypeError(id);
      }
      Dungeon.hero.lvl = lastLevel;
      expect(mob.exp()).toBe(experience);
      Dungeon.hero.lvl = lastLevel + 1;
      expect(mob.exp()).toBe(0);
    }
  });
});

describe('强化', () => {
  it('每级的增量对每种近战武器和护甲、每个等级都一样', () => {
    openScene();
    for (let run = 0; run < 200; run += 1) {
      const i = random.Int(MELEE.length);
      const Weapon = MELEE[i] ?? ShortSword;
      const level = random.Int(12);
      const weapon = new Weapon().upgradeBy(level);
      const gain = data.upgrade.melee[i];
      const before = [weapon.min(), weapon.max(), weapon.STR];
      weapon.upgrade();
      expect([weapon.min(), weapon.max(), weapon.STR]).toEqual([
        (before[0] ?? 0) + (gain?.min ?? 0),
        (before[1] ?? 0) + (gain?.max ?? 0),
        (before[2] ?? 0) + (gain?.strength ?? 0),
      ]);

      const j = random.Int(ARMORS.length);
      const armor = new (ARMORS[j] ?? ClothArmor)().upgradeBy(level);
      const block = armor.DR() + (data.upgrade.armor[j]?.block ?? 0);
      armor.upgrade();
      expect(armor.DR()).toBe(block);
    }
  });

  it('损坏的物品上用升级卷轴只修复，不加等级', () => {
    const { hero } = openScene();
    const sword = new ShortSword().upgradeBy(2);
    usesToBreak(sword);
    sword.cursed = true;
    Reflect.set(Item, 'curUser', hero);
    const scroll = new ScrollOfUpgrade();
    const selected: unknown = Reflect.get(scroll, 'onItemSelected');
    if (typeof selected !== 'function') {
      throw new TypeError('没有 onItemSelected。');
    }
    Reflect.apply(selected, scroll, [sword]);
    expect([sword.level(), sword.isBroken(), sword.cursed]).toEqual([2, false, false]);
  });
});

describe('战斗法师', () => {
  it('命中只给手里的法杖回复充能，别的法杖不动', () => {
    const scene = openScene();
    const { hero } = scene;
    hero.subClass = 'BATTLEMAGE';
    const held = new WandOfFirebolt();
    const other = new WandOfFirebolt();
    hero.belongings.weapon = held;
    other.collect(hero.belongings.backpack);
    held.curCharges = 0;
    other.curCharges = 0;
    hero.attackProc(putTarget(scene, 1), 5);
    expect([held.curCharges, other.curCharges]).toEqual([1, 0]);
  });
});

describe('丢附魔', () => {
  it('L 级时的概率是 (L − 1) / L', () => {
    for (const level of [0, 1, 2, 3, 5, 10]) {
      openScene();
      let lost = 0;
      const runs = 4000;
      const seeded = seededRandom(level + 100);
      withRandom(seeded, () => {
        for (let i = 0; i < runs; i += 1) {
          const sword = new ShortSword().upgradeBy(level).enchant();
          sword.upgrade();
          lost += sword.isEnchanted() ? 0 : 1;
        }
      });
      expect(lost / runs).toBeCloseTo(level <= 1 ? 0 : (level - 1) / level, 1);
    }
  });
});

describe('耐久', () => {
  it('能用的次数是系数 × (16 − 等级)，零级和一级戒指不会坏', () => {
    openScene();
    for (let level = 0; level <= 12; level += 1) {
      const left = 16 - level;
      for (const [kind, k] of [
        ['weapon', 5],
        ['boomerang', 8],
        ['armor', 6],
        ['wand', 6],
        ['ring', 100],
      ] as const) {
        const never = level === 0 || (kind === 'ring' && level === 1);
        expect(usesToBreak(WEARING[kind]().upgradeBy(level))).toBe(never ? null : k * left);
      }
    }
  });
});

describe('角斗士', () => {
  it('第 n 下的额外伤害是原伤害 × (n − 2) / 5', () => {
    const scene = openScene();
    const target = putTarget(scene);
    const combo = Buff.affect(scene.hero, Combo);
    for (let i = 0; i < 100; i += 1) {
      const damage = random.IntRange(0, 50);
      const n = random.IntRange(1, 10);
      combo.count = n - 1;
      expect(combo.hit(target, damage)).toBe(n < 3 ? 0 : Math.trunc((damage * (n - 2)) / 5));
    }
  });
});

describe('其余子职业', () => {
  it('术士的回复量是 1 + (层数 − 1) / 5 取整', () => {
    for (let run = 0; run < 100; run += 1) {
      const depth = random.IntRange(1, 26);
      const { hero } = openScene({ depth, equipped: true, seed: run + 1 });
      hero.subClass = 'WARLOCK';
      Buff.affect(hero, Hunger);
      hero.HP = 1;
      hero.earnExp(1);
      expect(hero.HP - 1).toBe(1 + Math.trunc((depth - 1) / 5));
    }
  });

  it('刺客的额外伤害在 1 到原伤害减 1 之间', () => {
    const scene = openScene();
    scene.hero.subClass = 'ASSASSIN';
    const target = putTarget(scene, 1);
    const seen = new Set<number>();
    withRandom(seededRandom(3), () => {
      for (let i = 0; i < 500; i += 1) {
        seen.add(target.defenseProc(scene.hero, 10) - 10);
      }
    });
    expect([Math.min(...seen), Math.max(...seen)]).toEqual([1, 9]);
    expect(data.subclasses.assassin.extra).toEqual({ min: 1, max: 9 });
  });

  it('看护者的树皮护甲是生命上限的三分之一，枯萎掉种子和露珠', () => {
    expect(data.subclasses.warden.bark).toBeCloseTo(1 / 3, 3);
    expect(data.subclasses.warden.seed).toBeCloseTo(0.2);
    expect(data.subclasses.warden.dew).toBeCloseTo(0.2);
  });
});
