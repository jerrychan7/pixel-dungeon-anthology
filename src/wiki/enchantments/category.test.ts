import { describe, expect, it } from 'vitest';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Dungeon } from '@logic/Dungeon';
import { Glyph } from '@logic/items/armor/Armor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Potential } from '@logic/items/armor/glyphs/Potential';
import { Instability } from '@logic/items/weapon/enchantments/Instability';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { objectOf } from '../core/game';
import { putTarget, upgradeTo } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene } from '../core/scene';
import { testCategory } from '../core/testing';
import { chanceThat, observe, sample } from '../core/walk';
import { collect } from './collect';
import { hitScene, wear } from './glyphs';
import { LUCK_RUNS, LUCK_SCENES, luckScene } from './picks';
import { EFFECTS, HIT } from './shared';
import { enchantments } from '.';

testCategory(enchantments);

const data = collect();

/** 抽样得到的比例和概率之差不超过四倍标准差。 */
function expectNear(observed: number, p: number, runs: number): void {
  const margin = 4 * Math.sqrt((p * (1 - p)) / runs);
  expect(Math.abs(observed - p)).toBeLessThanOrEqual(margin + 1e-4);
}

type Sampled = readonly { readonly value: number; readonly p: number }[];

function chanceIn(row: object | undefined): number {
  return row !== undefined && 'chance' in row && typeof row.chance === 'number' ? row.chance : -1;
}

const enchantmentAt = (name: string, level: number) =>
  Object.entries(data.enchantments)
    // 血饮的行没有 chance，chanceIn 读的时候再判断。
    .flatMap(([id, entry]): { readonly level: number }[] =>
      id.endsWith(`.${name}`) && 'levels' in entry ? entry.levels : [],
    )
    .find((row) => row.level === level);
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

  // 原版只有 Mob.canAttack 看魅惑，会远程攻击的怪物换掉了它。
  it('萨满中了魅惑照样攻击，老鼠不行', () => {
    const { ignores } = data.glyphs['items.armor.glyphs.Affection'];
    expect(ignores).toContain('actors.mobs.Shaman');
    expect(ignores).not.toContain('actors.mobs.Rat');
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
    const target = putTarget(scene, 1);
    const runs = 20_000;
    let hits = 0;
    for (let i = 0; i < runs; i += 1) {
      target.HP = target.HT;
      hits += withRandom(random, () => made.proc(weapon, scene.hero, target, HIT)) ? 1 : 0;
    }
    expectNear(hits / runs, chanceIn(enchantmentAt(name, 4)), runs);
  });

  it('电势刻印和真的调用很多次相符', () => {
    const random = seededRandom(4);
    const scene = openScene();
    scene.hero.HT = scene.hero.HP = 1_000_000_000;
    const armor = upgradeTo(new ClothArmor(), 4);
    const attacker = putTarget(scene, 1);
    const made = new Potential();
    const runs = 5000;
    let hits = 0;
    for (let i = 0; i < runs; i += 1) {
      const before = attacker.hits.length;
      attacker.HP = attacker.HT;
      withRandom(random, () => made.proc(armor, attacker, scene.hero, HIT));
      hits += attacker.hits.length > before ? 1 : 0;
    }
    expectNear(hits / runs, chanceIn(glyphAt('Potential', 4)), runs);
  });
});

describe('位移刻印', () => {
  const { levels } = data.glyphs['items.armor.glyphs.Displacement'];

  // 原版 Displacement.proc：取 (等级 + 1) * 5 次格子，地图一共 1024 格。
  it('按取格子的次数算', () => {
    expect(levels.slice(0, 3).map(({ tries }) => tries)).toEqual([5, 10, 15]);
    expect(levels[0]?.chances[1]?.chance).toBeCloseTo(1 - (974 / 1024) ** 5, 4);
  });

  it('和只给五十格空地时真的调用很多次相符', () => {
    const random = seededRandom(5);
    const at = hitScene(2);
    const { hero, center } = at.scene;
    const free = Array.from({ length: LevelGrid.LENGTH }, (_, cell) => cell)
      .filter((cell) => LevelGrid.passable[cell] === true && Math.abs(cell - center) > 2)
      .slice(0, 50);
    const runs = 3000;
    let moved = 0;
    for (let i = 0; i < runs; i += 1) {
      hero.pos = center;
      Dungeon.visible.fill(false);
      free.forEach((cell) => (Dungeon.visible[cell] = true));
      withRandom(random, () => wear('items.armor.glyphs.Displacement', at));
      moved += hero.pos === center ? 0 : 1;
    }
    expectNear(moved / runs, levels[2]?.chances[1]?.chance ?? 0, runs);
  });
});

/** 掷出的伤害是 rolls、护甲挡零到 armor、重掷 times 次时，发动概率和每次挥击的平均额外伤害。 */
function expected(rolls: Sampled, armor: number, times: number) {
  const top = Math.max(...rolls.map(({ value }) => value));
  const atMost = rolls.map(() => 0);
  for (let x = 0; x <= top + times; x += 1) {
    atMost[x] = chanceThat({ outcomes: rolls, sampled: true }, (roll) => roll <= x);
  }
  // 重掷 times 次，减去次数以后没有一次超过 x 的概率。
  const noneAbove = (x: number): number =>
    Array.from({ length: times }, (_, n) => atMost[x + n + 1] ?? 1).reduce((a, b) => a * b, 1);
  let chance = 0;
  let extra = 0;
  for (const { value, p } of rolls) {
    for (let block = 0; block <= armor; block += 1) {
      const done = Math.max(value - block, 0);
      const weight = p / (armor + 1);
      chance += (1 - noneAbove(done)) * weight;
      for (let x = done; x <= top; x += 1) {
        extra += (1 - noneAbove(x)) * weight;
      }
    }
  }
  return { chance, extra };
}

// 不调用 Luck.proc，从伤害的分布另算一遍：第 i 次重掷减 i，取最大，和扣过护甲的这一击比。
describe('幸运附魔的期望值', () => {
  const { scenes } = data.enchantments['items.weapon.enchantments.Luck'];

  it.each(LUCK_SCENES.map((kind, i) => [i, kind] as const))('场面 %i', (i, kind) => {
    for (const level of [0, 3, 10]) {
      const at = luckScene(kind, level);
      const rolls = sample(
        () => at,
        () => at.scene.hero.damageRoll(),
        { runs: 40_000 },
      ).outcomes;
      const { chance, extra } = expected(rolls, at.armor, level + 1);
      const row = scenes[i]?.levels[level];
      expectNear(row?.chance ?? 0, chance, LUCK_RUNS);
      expect(row?.extra).toBeGreaterThan((extra / chance) * 0.93 - 0.2);
      expect(row?.extra).toBeLessThan((extra / chance) * 1.07 + 0.2);
    }
  });

  it('武器越好、目标护甲越高，加得越多', () => {
    const extraAt = (scene: number, level: number) => scenes[scene]?.levels[level]?.extra ?? 0;
    expect(extraAt(1, 10)).toBeGreaterThan(extraAt(0, 10) * 2);
    expect(scenes[2]?.levels[0]?.chance).toBeGreaterThan(scenes[0]?.levels[0]?.chance ?? 1);
  });
});

describe('不稳定附魔的期望值', () => {
  const { levels } = data.enchantments['items.weapon.enchantments.Instability'];

  it.each([0, 5, 10])('+%i 和真的打很多次相符', (level) => {
    const random = seededRandom(6);
    const scene = openScene();
    const weapon = upgradeTo(new ShortSword(), level);
    scene.hero.belongings.weapon = weapon;
    scene.hero.STRValue = weapon.STR;
    scene.hero.HT = 100;
    const target = putTarget(scene, 1);
    const made = new Instability();
    const runs = 6000;
    let hits = 0;
    for (let i = 0; i < runs; i += 1) {
      scene.hero.HP = 1;
      target.HP = target.HT;
      weapon.fix();
      hits += withRandom(random, () =>
        made.proc(weapon, scene.hero, target, scene.hero.damageRoll()),
      )
        ? 1
        : 0;
    }
    expectNear(hits / runs, levels[level]?.chance ?? 0, runs);
  });
});

// 每个附魔和刻印对别人造成的伤害和状态，都要在查抗性和免疫的那张表里。
describe('对哪些无效的名单', () => {
  const ids = [...Object.keys(data.enchantments), ...Object.keys(data.glyphs)].filter(
    (id) => !id.endsWith('.Instability'),
  );

  it.each(ids)('%s', (id) => {
    const made = objectOf(id);
    const random = seededRandom(7);
    const found = new Set<string>();
    for (let i = 0; i < 60; i += 1) {
      const scene = openScene();
      const other = putTarget(scene, 1);
      withRandom(random, () => {
        if (made instanceof Enchantment) {
          // 幸运附魔要掷出的比这一击高才发动。
          const damage = id.endsWith('.Luck') ? 0 : HIT;
          const weapon = upgradeTo(new ShortSword(), 10);
          scene.hero.belongings.weapon = weapon;
          made.proc(weapon, scene.hero, other, damage);
        } else if (made instanceof Glyph) {
          scene.hero.HT = scene.hero.HP = 1_000_000;
          made.proc(upgradeTo(new ClothArmor(), 10), other, scene.hero, HIT);
        }
      });
      other.hits.forEach(({ source }) => found.add(source));
      [...other.buffs()].forEach((buff) => found.add(buff.constructor.name));
      if (Dungeon.level.blobOf(ToxicGas) !== null) {
        found.add(ToxicGas.name);
      }
    }
    const listed = Object.entries(EFFECTS).find(([key]) => key === id)?.[1] ?? [];
    const names = listed.map((kind) => (typeof kind === 'function' ? kind.name : ''));
    expect(found).toEqual(new Set(names));
  });
});

describe('比例和代价', () => {
  it('每种刻印抽中的比例相同', () => {
    expect(new Set(Object.values(data.glyphs).map(({ share }) => share)).size).toBe(1);
  });

  it('随机抽取的比例加起来是一', () => {
    for (const list of [Object.values(data.enchantments), Object.values(data.glyphs)]) {
      expect(list.reduce((sum, { share }) => sum + share, 0)).toBeCloseTo(1);
    }
  });

  it('有刻印的护甲多挡下的伤害和修复刻印花的金币都等于护甲的阶', () => {
    expect(data.armors.map(({ extraBlock, gold }) => [extraBlock, gold])).toEqual(
      [1, 2, 3, 4, 5].map((tier) => [tier, tier]),
    );
  });

  it('职业护甲加刻印不提高减伤', () => {
    expect(data.classArmor).toEqual({ extraBlock: 0, gold: 6, level: 0 });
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

describe('降级的护甲', () => {
  it.each(Object.keys(data.glyphs))('%s 按零级算', (id) => {
    const key = Object.keys(data.glyphs).find((one) => one === id);
    const run = (level: number, edge: 'min' | 'max') => {
      const at = hitScene(0);
      for (let i = 0; i < level; i += 1) {
        at.armor.degrade();
      }
      const { calls, value } = observe(
        () => at,
        () => {
          // 编号就是上面从数据的键里找出来的。
          // oxlint-disable-next-line typescript/no-unsafe-type-assertion
          const left = wear(key as Parameters<typeof wear>[0], at);
          return { left, hp: at.scene.hero.HP, gold: Dungeon.gold };
        },
        edge,
      );
      return { calls, value };
    };
    for (const edge of ['min', 'max'] as const) {
      expect(run(3, edge)).toEqual(run(0, edge));
    }
  });
});
