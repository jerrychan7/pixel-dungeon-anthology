import { describe, expect, it } from 'vitest';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { equipment } from '.';

testCategory(equipment);

describe('句子里用文字写的数', () => {
  const data = collect();

  // 页面上写的是「三分之一」。
  it('职业护甲技能消耗当前生命的三分之一', () => {
    for (const armor of Object.values(data.classArmors)) {
      expect(armor.healthCost).toBeCloseTo(1 / 3);
    }
  });

  // 原版 ShopPainter：6、11、16 层的武器两种取一种，21 层三件取一件。
  it('商店随机卖的东西按候选件数算概率', () => {
    const choices = data.shops.map(({ depth, outOf }) => `${depth}:${outOf}`);
    expect(choices.toSorted((a, b) => a.localeCompare(b, 'en'))).toEqual(
      [
        '6:1',
        '6:2',
        '6:2',
        '11:1',
        '11:2',
        '11:2',
        '16:1',
        '16:2',
        '16:2',
        '21:3',
        '21:3',
        '21:3',
      ].toSorted((a, b) => a.localeCompare(b, 'en')),
    );
  });
});
