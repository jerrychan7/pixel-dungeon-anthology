// 三个难取的例子。期望值照原版算。

import { describe, expect, it } from 'vitest';
import { Statue } from '@logic/actors/mobs/Statue';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { findSites } from '../core/scan';
import { readFileSync } from 'node:fs';
import { seededRandom, withRandom } from '../core/random';
import { castWand, putTarget, upgradeTo } from '../core/measure';
import { openScene } from '../core/scene';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { example } from '.';

testCategory(example);

const data = collect();

describe('闪电法杖', () => {
  // 原版 WandOfLightning.fx：Random.Int(5 + lvl / 2, 10 + lvl)，Int 不含上限。
  it('+0 是 5 到 9，+10 是 10 到 19', () => {
    expect(data.wand[0]?.damage).toEqual({ min: 5, max: 9 });
    expect(data.wand[10]?.damage).toEqual({ min: 10, max: 19 });
  });

  it('用固定种子真的施放很多次，伤害都落在范围里，两端都出现过', () => {
    const seen = new Set<number>();
    const random = seededRandom(11);
    for (let i = 0; i < 100; i += 1) {
      const scene = openScene();
      const target = putTarget(scene);
      const wand = upgradeTo(new WandOfLightning(), 3);
      withRandom(random, () => {
        castWand(scene, wand, target.pos);
      });
      seen.add(target.taken());
    }
    expect([...seen].toSorted((a, b) => a - b)).toEqual([6, 7, 8, 9, 10, 11, 12]);
  });
});

describe('雕像', () => {
  // 原版 Statue 构造函数：HT = 15 + depth * 5，defenseSkill = 4 + depth；dr() 是 depth。
  it('按层列出的数值', () => {
    expect(data.statue[0]).toEqual({ depth: 1, health: 20, defense: 5, armorMax: 1 });
    expect(data.statue[11]).toEqual({ depth: 12, health: 75, defense: 16, armorMax: 12 });
    openScene({ depth: 12 });
    expect(new Statue().HT).toBe(75);
  });

  it('掉落按近战武器平分', () => {
    expect(data.drops).toHaveLength(10);
    expect(data.drops.reduce((sum, { chance }) => sum + chance, 0)).toBeCloseTo(1);
  });
});

describe('幸运附魔', () => {
  // 原版 Luck.proc 在 +0 时只重掷一次：max(damage, damageRoll() - 1)。空手以外的英雄拿短剑，
  // 伤害是 NormalIntRange(1, 12)。
  it('+0 的触发概率等于两次掷伤害里后一次大出一以上的概率', () => {
    const roll = seededRandom(5);
    let hits = 0;
    for (let i = 0; i < 200_000; i += 1) {
      const first = roll.NormalIntRange(1, 12);
      hits += roll.NormalIntRange(1, 12) - 1 > first ? 1 : 0;
    }
    expect(data.luck[0]?.sampled).toBe(false);
    expect(data.luck[0]?.chance).toBeCloseTo(hits / 200_000, 2);
    expect(data.luck[0]?.extra).toEqual({ min: 0, max: 10 });
  });

  it('强化等级高时分支太多，改为抽样并注明', () => {
    expect(data.luck[2]?.sampled).toBe(true);
  });
});

describe('扫描', () => {
  it('三个难取的文件里的随机数和伤害都找得到', () => {
    const sites = ['items/wands/WandOfLightning.ts', 'items/weapon/enchantments/Luck.ts'].flatMap(
      (file) =>
        findSites(file, readFileSync(new URL(`../../logic/${file}`, import.meta.url), 'utf8')),
    );
    expect(sites.map(({ key }) => key)).toContain(
      'WandOfLightning.fx: Random.Int(5 + Math.trunc(lvl / 2), 10 + lvl)',
    );
    expect(sites.map(({ kind }) => kind)).toContain('damage');
  });
});
