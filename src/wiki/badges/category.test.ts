import { describe, expect, it } from 'vitest';
import { Badge } from '@content/Badge';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { badges } from '.';

testCategory(badges);

const data = collect();

// 期望值照原版的 Badges.java 和 Rankings.java。
describe('门槛', () => {
  it('分级徽章', () => {
    const values = (list: typeof data.level) => list.map(({ n }) => n);
    expect(values(data.monsters)).toEqual([10, 50, 150, 250]);
    expect(values(data.strength)).toEqual([13, 15, 17, 19]);
    expect(values(data.games)).toEqual([10, 100, 500, 2000]);
    expect(values(data.item)).toEqual([3, 6, 9, 12]);
  });

  it('鉴定徽章要亲自认识几种', () => {
    expect(data.identified).toEqual({
      potions: { n: 11, total: 12 },
      scrolls: { n: 11, total: 12 },
      rings: { n: 10, total: 12 },
      wands: { n: 11, total: 12 },
    });
  });

  it('首领徽章在哪几层', () => {
    expect(data.bosses.map(({ depth }) => depth)).toEqual([5, 10, 15, 20]);
  });

  it('得分', () => {
    expect(data.score).toEqual({ perLevelAndFloor: 100, perGold: 1, win: 2, kept: 6 });
  });
});

describe('挑战', () => {
  const [food, armor, healing, herbalism, swarm, darkness, scrolls] = data.challenges.map(
    ({ replaced }) => replaced,
  );

  it('换成金币的物品', () => {
    expect(food).toContain('items.food.MysteryMeat');
    expect(armor).toContain('items.armor.PlateArmor');
    expect(healing).toEqual(['items.potions.PotionOfHealing']);
    expect(herbalism).toEqual(['items.bags.SeedPouch']);
    expect([swarm, darkness]).toEqual([[], []]);
    expect(scrolls).not.toContain('items.scrolls.ScrollOfUpgrade');
    expect(scrolls).toContain('items.bags.ScrollHolder');
  });

  it('洞穴和恶魔大厅的视野不受黑暗影响', () => {
    const changed = data.darkness.filter((row) => row.normal !== row.dark);
    expect(changed.some((row) => row.from <= 11 && row.to >= 11)).toBe(false);
    expect(changed.some((row) => row.from <= 22 && row.to >= 22)).toBe(false);
  });

  // 写着无法得到徽章的两条理由。
  it('缩餐节食时开局只有一份食物，达不到最低一级', () => {
    expect(data.food[0]?.n).toBeGreaterThan(1);
  });

  it('不显示的记录之外，只有捐赠徽章没有地方发放', () => {
    expect(Badge.image('SUPPORTER')).toBeGreaterThanOrEqual(0);
  });
});
