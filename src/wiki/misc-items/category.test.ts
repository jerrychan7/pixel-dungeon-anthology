import { describe, expect, it } from 'vitest';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { miscItems } from '.';

testCategory(miscItems);

const { entries, grass } = collect();

describe('食物', () => {
  // 原版 Hunger：HUNGRY 260、STARVING 360。肉和高价口粮补两者之差，馅饼补满。
  it('补的饥饿', () => {
    expect(entries['items.food.Food']?.restores).toBe(260);
    expect(entries['items.food.Pasty']?.restores).toBe(360);
    expect(entries['items.food.MysteryMeat']?.restores).toBe(100);
  });

  it('生肉五种结果各占五分之一', () => {
    const effects = entries['items.food.MysteryMeat']?.effects ?? [];
    expect(effects.map(({ chance }) => chance)).toEqual([0.2, 0.2, 0.2, 0.2, 0.2]);
  });
});

describe('植物和其他物品', () => {
  // 原版 Heap.transmute：Random.Int(3) 是 0 时给随机药水，力量药水不在随机之列。
  it('三颗腐莓种子炼出力量药水的概率是三分之二', () => {
    expect(entries['plants.Rotberry.Seed']?.alchemy?.chance).toBeCloseTo(2 / 3);
  });

  // 原版 HighGrass：Random.Int(18) <= Random.Int(1)、Random.Int(6) <= Random.Int(1)。
  it('高草掉种子和露珠', () => {
    expect(grass.seed).toBeCloseTo(1 / 18);
    expect(grass.dew).toBeCloseTo(1 / 6);
  });

  // 原版 Bomb：Random.Int(1 + depth, 10 + depth * 2)，不含上限。
  it('炸弹在第 11 层的伤害', () => {
    const damage = entries['items.Bomb']?.damage;
    expect(Array.isArray(damage) ? damage[2]?.damage : null).toEqual({ min: 12, max: 31 });
  });

  // 原版 DewVial：ceil(volume ^ log10(20) / 20 * HT)。
  it('露珠瓶装一颗和装满时回的生命', () => {
    const drink = entries['items.DewVial']?.drink ?? [];
    expect([drink[0]?.percent, drink.at(-1)?.percent]).toEqual([5, 100]);
  });
});
