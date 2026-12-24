import { describe, expect, it } from 'vitest';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Potential } from '@logic/items/armor/glyphs/Potential';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { objectOf } from '../core/game';
import { putTarget, upgradeTo } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene } from '../core/scene';
import { testCategory } from '../core/testing';
import { observe } from '../core/walk';
import { collect } from './collect';
import { HIT } from './shared';
import { enchantments } from '.';

testCategory(enchantments);

const data = collect();

const enchantmentAt = (name: string, level: number) =>
  Object.entries(data.enchantments)
    .find(([id]) => id.endsWith(`.${name}`))?.[1]
    .levels.find((row) => row.level === level);
const glyphAt = (name: 'Affection' | 'Potential', level: number) =>
  data.glyphs[`items.armor.glyphs.${name}`].levels.find((row) => row.level === level);

// 期望值照原版的 proc 算。
describe('触发概率', () => {
  it.each([
    ['Fire', 3, 4 / 6],
    ['Death', 0, 8 / 100],
    ['Death', 10, 18 / 110],
    ['Paralysis', 2, 3 / 10],
    ['Shock', 6, 7 / 10],
  ])('%s +%i', (name, level, chance) => {
    expect(enchantmentAt(name, level)).toMatchObject({ chance });
  });

  it('魅惑刻印到六级以后不再提高', () => {
    expect(glyphAt('Affection', 6)).toMatchObject({ chance: 0.5 });
    expect(glyphAt('Affection', 10)).toMatchObject({ chance: 0.5 });
  });

  // 取数只看第一次 Int，这里用固定种子真的调用很多次核对。
  it.each(['Fire', 'Death', 'Horror'])('附魔 %s 和真的调用很多次相符', (name) => {
    const random = seededRandom(3);
    const scene = openScene();
    const weapon = upgradeTo(new ShortSword(), 4);
    const made = objectOf(`items.weapon.enchantments.${name}`);
    if (!(made instanceof Enchantment)) {
      throw new TypeError(name);
    }
    const runs = 3000;
    let hits = 0;
    for (let i = 0; i < runs; i += 1) {
      const target = putTarget(scene, 1);
      hits += withRandom(random, () => made.proc(weapon, scene.hero, target, HIT)) ? 1 : 0;
    }
    expect(enchantmentAt(name, 4)).toHaveProperty('chance', expect.closeTo(hits / runs, 1));
  });

  it('电势刻印和真的调用很多次相符', () => {
    const random = seededRandom(4);
    const scene = openScene();
    scene.hero.HT = scene.hero.HP = 1_000_000;
    const armor = upgradeTo(new ClothArmor(), 4);
    const attacker = putTarget(scene, 1);
    const made = new Potential();
    const runs = 3000;
    let hits = 0;
    for (let i = 0; i < runs; i += 1) {
      const before = attacker.hits.length;
      withRandom(random, () => made.proc(armor, attacker, scene.hero, HIT));
      hits += attacker.hits.length > before ? 1 : 0;
    }
    expect(glyphAt('Potential', 4)).toHaveProperty('chance', expect.closeTo(hits / runs, 1));
  });
});

describe('比例和代价', () => {
  it('随机抽取的比例加起来是一', () => {
    for (const list of [Object.values(data.enchantments), Object.values(data.glyphs)]) {
      expect(list.reduce((sum, { share }) => sum + share, 0)).toBeCloseTo(1);
    }
  });

  // 原版 Armor.upgrade：Random.Int(level) > 0 时去掉刻印。
  it('升级时去掉附魔的概率', () => {
    expect(data.upgradeLoss.map(({ chance }) => chance).slice(0, 4)).toEqual([0, 0, 0.5, 2 / 3]);
  });

  it('有刻印的护甲多挡下的伤害和修复刻印花的金币都等于护甲的阶', () => {
    expect(data.armors.map(({ extraBlock, gold }) => [extraBlock, gold])).toEqual(
      [1, 2, 3, 4, 5].map((tier) => [tier, tier]),
    );
  });

  it('职业护甲加刻印不提高减伤', () => {
    expect(data.classArmor).toEqual({ extraBlock: 0, gold: 6 });
  });
});

// 页面把负的等级和零级合成一列。
describe('降级的装备', () => {
  it.each(Object.keys(data.enchantments))('%s 的 proc 只用不小于零的等级', (id) => {
    const made = objectOf(id);
    if (!(made instanceof Enchantment)) {
      throw new TypeError(id);
    }
    const run = (level: number) => {
      const scene = openScene();
      const weapon = new ShortSword();
      for (let i = 0; i < level; i += 1) {
        weapon.degrade();
      }
      const target = putTarget(scene, 1);
      return observe(
        () => null,
        () => made.proc(weapon, scene.hero, target, HIT),
        'max',
      ).calls;
    };
    // 幸运附魔取的是短剑自己的伤害，上下限随等级变，只比较取随机数的次数和方法。
    const methods = (level: number) => run(level).map(({ method }) => method);
    expect(methods(3)).toEqual(methods(0));
    if (!id.endsWith('.Luck')) {
      expect(run(3)).toEqual(run(0));
    }
  });
});
