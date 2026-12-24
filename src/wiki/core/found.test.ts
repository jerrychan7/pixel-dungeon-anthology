import { describe, expect, it } from 'vitest';
import { pickupChance } from './found';

const floor = { item: 'items.Ankh', depth: 3, chance: 0.5, rooms: [], shopChance: 0.2 };

describe('捡到的概率', () => {
  it('有按规则算的概率时用它，不扣商店出售', () => {
    expect(pickupChance({ ...floor, rule: 0.375 })).toBe(0.375);
  });

  it('没有时从抽样比例里扣掉商店出售的部分，取到整数百分比，不小于零', () => {
    expect(pickupChance({ ...floor, chance: 0.5555 })).toBe(0.36);
    expect(pickupChance({ ...floor, shopChance: 0.9 })).toBe(0);
  });
});
