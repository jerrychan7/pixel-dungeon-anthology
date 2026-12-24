// 期望值照规则代码手算；命中率和远程伤害另用固定种子跑很多次核对。

import { describe, expect, it } from 'vitest';
import { Char } from '@logic/actors/Char';
import { seededRandom, withRandom } from '../core/random';
import { testCategory } from '../core/testing';
import { putTarget } from '../core/measure';
import { openScene, place, settle } from '../core/scene';
import { collect, type MonsterRow } from './collect';
import { newMob, placed } from './probe';
import { monsters } from '.';

testCategory(monsters);

const data = collect();

function row(name: string): MonsterRow {
  const found = data.monsters.find(({ id }) => id === `actors.mobs.${name}`);
  if (found === undefined) {
    throw new Error(`没有 ${name}。`);
  }
  return found;
}

const drop = (source: string, item: string) =>
  data.drops.find((one) => one.source === `actors.mobs.${source}` && one.item === item)?.chance;

describe('照规则代码手算的数', () => {
  it('蝇群每分裂一代，掉治疗药水的分母加五', () => {
    expect(row('Swarm')).toMatchObject({
      byGeneration: [
        { generation: 0, chance: 0.2 },
        { generation: 1, chance: 0.1 },
        { generation: 2, chance: 0.06667 },
        { generation: 3, chance: 0.05 },
        { generation: 4, chance: 0.04 },
      ],
    });
  });

  it('蛮兵生命低于四分之一时发怒', () => {
    expect(row('Brute')).toMatchObject({ enraged: { below: 10, damage: { min: 10, max: 40 } } });
  });

  it('巨蝎先掷八分之一的药水，没掷中再掷六分之一的肉', () => {
    expect(drop('Scorpio', 'items.potions.PotionOfHealing')).toBe(0.125);
    expect(drop('Scorpio', 'items.food.MysteryMeat')).toBeCloseTo((7 / 8) * (1 / 6), 4);
  });

  it('宝箱怪第 24 层：生命、经验按层数算', () => {
    const mimic = row('Mimic');
    expect('byDepth' in mimic && mimic.byDepth?.at(-1)).toMatchObject({
      depth: 24,
      health: 108,
      experience: 11,
      damage: { min: 10, max: 27 },
    });
  });

  it('任务中才有的掉落', () => {
    expect(drop('Rat', 'items.quest.DriedRose')).toBe(0.125);
    expect(drop('Golem', 'items.quest.DwarfToken')).toBe(1);
  });
});

describe('用固定种子核对试调用', () => {
  it('术士暗影弹打中参照英雄的比例和页面上的相近', () => {
    const scene = openScene({ depth: 16, heroLevel: 16 });
    const mob = place(newMob('actors.mobs.Warlock'), scene.center + 4);
    let hits = 0;
    withRandom(seededRandom(3), () => {
      for (let i = 0; i < 20_000; i += 1) {
        hits += Char.hit(mob, scene.hero, true) ? 1 : 0;
      }
    });
    const warlock = row('Warlock');
    expect('zap' in warlock && warlock.zap?.hitsYou).toBeCloseTo(hits / 20_000, 2);
  });

  it('萨满的闪电不受护甲影响', () => {
    const { scene, mob } = placed('actors.mobs.Shaman', { depth: 6 }, 5);
    const target = putTarget(scene, 2);
    target.dr = () => 1000;
    mob.enemy = target;
    withRandom(seededRandom(5), () => {
      for (let i = 0; i < 50; i += 1) {
        mob.doAttack(target);
        settle(scene);
      }
    });
    expect(Math.min(...target.hits.map(({ amount }) => amount))).toBeGreaterThanOrEqual(2);
    expect(Math.max(...target.hits.map(({ amount }) => amount))).toBe(11);
  });

  it('怪物死的时候确实调用了页面直接试的掉落方法', () => {
    let dropped = 0;
    const random = seededRandom(9);
    for (let i = 0; i < 60; i += 1) {
      const { scene, mob } = placed('actors.mobs.Crab', {}, 3);
      withRandom(random, () => {
        mob.die(null);
      });
      dropped += scene.level.heaps.get(mob.pos) === null ? 0 : 1;
    }
    // 页面写六分之一左右。
    expect(dropped).toBeGreaterThan(3);
    expect(dropped).toBeLessThan(20);
  });
});
