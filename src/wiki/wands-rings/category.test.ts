// 期望值照原版 1.9.2a 的算法写，不从取数结果推。随机的部分用固定种子真的做很多次来核对。

import { describe, expect, it } from 'vitest';
import { Burning } from '@logic/actors/buffs/Burning';
import { Dewdrop } from '@logic/items/Dewdrop';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { RingOfElements } from '@logic/items/rings/RingOfElements';
import { RingOfHerbalism } from '@logic/items/rings/RingOfHerbalism';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { Terrain } from '@logic/levels/Terrain';
import { PlantSeed } from '@logic/plants/Plant';
import { present } from '@shared/at';
import { castWand, cellAt, putTarget, Target, upgradeTo } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene, place } from '../core/scene';
import { testCategory } from '../core/testing';
import { collectRings, wearing } from './collect-rings';
import { collectWands } from './collect-wands';
import { wandsRings } from '.';

testCategory(wandsRings);

const wands = collectWands().entries;
const rings = collectRings();

function rowAt(entry: string, level: number): object {
  return present(wands[entry]?.levels[level], `${entry} +${level}`);
}

const seen = (values: Iterable<number>): [number, number] => {
  const all = [...values];
  return [Math.min(...all), Math.max(...all)];
};

describe('法杖的数和真的施放很多次相符', () => {
  it('闪电：直接打中和跳到旁边', () => {
    const random = seededRandom(3);
    const direct: number[] = [];
    const jumped: number[] = [];
    for (let i = 0; i < 300; i += 1) {
      const scene = openScene();
      const target = putTarget(scene, 3);
      const next = putTarget(scene, 4);
      withRandom(random, () => {
        castWand(scene, upgradeTo(new WandOfLightning(), 4), target.pos);
      });
      direct.push(target.taken());
      jumped.push(next.taken());
    }
    // Int(5 + 4/2, 10 + 4) 是 7 到 13；跳过去是 Int(d/2, d)，即 3 到 12。
    expect(seen(direct)).toEqual([7, 13]);
    expect(seen(jumped)).toEqual([3, 12]);
    expect(rowAt('items.wands.WandOfLightning', 4)).toMatchObject({
      damage: { min: 7, max: 13 },
      jump: { min: 3, max: 12 },
      water: { min: 14, max: 26 },
    });
  });

  it('解离：三个目标排成一线，射程是等级加三格', () => {
    const random = seededRandom(5);
    const damage: number[] = [];
    for (let i = 0; i < 1000; i += 1) {
      const scene = openScene();
      const targets = [1, 2, 3].map((d) => putTarget(scene, d));
      withRandom(random, () => {
        castWand(scene, upgradeTo(new WandOfDisintegration(), 1), cellAt(scene, 15));
      });
      damage.push(...targets.map((target) => target.taken()));
    }
    // lvl = 1 + 3，NormalIntRange(4, 8 + 16 / 3)。
    expect(seen(damage)).toEqual([4, 13]);
    expect(rowAt('items.wands.WandOfDisintegration', 1)).toMatchObject({
      reach: 4,
      three: { min: 4, max: 13 },
    });
  });

  it('雪崩：中心的伤害和麻痹概率', () => {
    const random = seededRandom(7);
    const runs = 1000;
    const damage: number[] = [];
    let paralysed = 0;
    for (let i = 0; i < runs; i += 1) {
      const scene = openScene();
      scene.level.set(cellAt(scene, 7), Terrain.WALL);
      const target = place(new Target(), cellAt(scene, 6));
      withRandom(random, () => {
        castWand(scene, upgradeTo(new WandOfAvalanche(), 3), cellAt(scene, 3));
      });
      damage.push(target.taken());
      paralysed += target.paralysed ? 1 : 0;
    }
    // 瞄准第 3 格的空地，飞弹仍停在墙前。size = 2，Int(2, 6 * 4)，概率 4 / 5。
    expect(seen(damage)).toEqual([2, 23]);
    expect(paralysed / runs).toBeCloseTo(0.8, 1);
    expect(rowAt('items.wands.WandOfAvalanche', 3)).toMatchObject({
      radius: 2,
      center: { damage: { min: 2, max: 23 }, chance: 0.8 },
      turns: { min: 3, max: 5 },
    });
  });

  it('羊群的只数是 (等级 + 5) / 2 取整', () => {
    expect([0, 1, 5, 10].map((level) => rowAt('items.wands.WandOfFlock', level))).toMatchObject(
      [2, 3, 5, 7].map((count) => ({ count })),
    );
  });
});

describe('戒指的数', () => {
  it('倍率照原版的乘方', () => {
    expect(rings.entries['items.rings.RingOfAccuracy']).toMatchObject({ pair: 1.96 });
    const levels: unknown = Reflect.get(
      present(rings.entries['items.rings.RingOfHaste'], '疾速'),
      'levels',
    );
    expect(levels).toContainEqual({ level: -2, time: 1.21 });
  });

  it('掉种子和露水的概率和踩很多次相符', () => {
    const scene = wearing(RingOfHerbalism, [3]);
    const cell = cellAt(scene, 1);
    const random = seededRandom(9);
    const runs = 4000;
    let seeds = 0;
    let dew = 0;
    for (let i = 0; i < runs; i += 1) {
      scene.level.heaps.delete(cell);
      scene.level.set(cell, Terrain.HIGH_GRASS);
      withRandom(random, () => {
        HighGrass.trample(scene.level, cell, scene.hero);
      });
      const items = [...(scene.level.heaps.get(cell)?.items ?? [])];
      seeds += items.some((item) => item instanceof PlantSeed) ? 1 : 0;
      dew += items.some((item) => item instanceof Dewdrop) ? 1 : 0;
    }
    // Int(18) <= Int(4)：10 / 72；Int(6) <= Int(4)：10 / 24。
    expect(seeds / runs).toBeCloseTo(10 / 72, 1);
    expect(dew / runs).toBeCloseTo(10 / 24, 1);
  });

  it('元素戒指：抵抗每次随机，抵抗住时伤害在零到原值之间', () => {
    const scene = wearing(RingOfElements, [3]);
    const random = seededRandom(2);
    let resisted = 0;
    withRandom(random, () => {
      for (let i = 0; i < 4000; i += 1) {
        resisted += scene.hero.resistances().has(Burning) ? 1 : 0;
      }
    });
    expect(resisted / 4000).toBeCloseTo(0.5, 1);
    expect(rings.entries['items.rings.RingOfElements']).toMatchObject({
      resisted: { min: 0, max: 10 },
    });
  });
});
