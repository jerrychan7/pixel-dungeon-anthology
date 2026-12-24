// 期望值照原版算，写明出处。

import { describe, expect, it } from 'vitest';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { potionsScrolls } from '.';

testCategory(potionsScrolls);

const data = collect();

describe('各区域一定出现的数量', () => {
  // 原版 Dungeon.posNeeded：到第 4、9、14、19、24 层累计 2、4、6、8、9 瓶。
  // 第 21 层是 LastShopLevel，createItems 不放 itemsToSpawn。
  it('力量药水前四个区域各两瓶，最后一个区域最多一瓶', () => {
    expect(data.quotas.strength.map(({ min, max }) => [min, max])).toEqual([
      [2, 2],
      [2, 2],
      [2, 2],
      [2, 2],
      [0, 1],
    ]);
    // 第 21 层抽中的机会是 1/4，抽中就丢掉。
    expect(data.quotas.strength[4]?.none).toBe(0.25);
  });

  // 原版 Dungeon.soeNeeded：Random.Int(12 * (1 + 已有个数)) < 层数。
  it('第一个区域一张附魔卷轴也没有的概率', () => {
    const none = (11 / 12) * (10 / 12) * (9 / 12) * (8 / 12);
    expect(data.quotas.enchantment[0]?.none).toBeCloseTo(none, 3);
  });
});

describe('喝和扔', () => {
  // 原版 Invisibility、Levitation、MindVision、GasesImmunity 的 DURATION。
  it('喝下以后状态的回合数', () => {
    expect(data.buffSources.slice(0, 4).map(({ turns }) => turns?.min)).toEqual([15, 20, 20, 5]);
  });

  // 原版 ToxicGas.evolve：(HT + 5 + 层数 * 5) / 40，余数按几率进一。
  it('毒气在第 1 层对生命上限 100 的角色每回合 2 到 3 点', () => {
    expect(data.effects.toxic.damage[0]?.rows[2]?.damage).toEqual({ min: 2, max: 3 });
  });

  // 原版 Frost.duration 乘 Random.Float(1, 1.5)，范围是距离 2。
  it('冰冻的范围和时长', () => {
    expect(data.effects.frost).toEqual({ reach: 2, tiles: 25, turns: { min: 5, max: 7.5 } });
  });

  // 原版各药水的 shatter 只有五种覆盖。
  it('扔出去伤得到生物的只有液火、毒气、麻痹、冰冻', () => {
    const hit = Object.entries(data.potions)
      .filter(([, potion]) => potion.affects)
      .map(([id]) => id.replace('items.potions.PotionOf', ''));
    expect(hit).toEqual(['ToxicGas', 'ParalyticGas', 'LiquidFlame', 'Frost']);
  });
});

describe('概率和价格', () => {
  // 原版 Generator：药水权重合计 151，治疗 45。
  it('治疗药水的比例', () => {
    expect(data.potions['items.potions.PotionOfHealing']?.chance).toBeCloseTo(45 / 151);
  });

  // 原版 WndTradeItem：price() * 5 * (层数 / 5 + 1)。
  it('没认出的药水', () => {
    expect(data.unknown.potion).toEqual({
      sell: 20,
      shop: [
        { depth: 6, price: 200 },
        { depth: 11, price: 300 },
        { depth: 16, price: 400 },
        { depth: 21, price: 500 },
      ],
    });
  });
});

describe('镜像和灭绝', () => {
  // 原版 ScrollOfMirrorImage.NIMAGES 是 3，NPC 的生命是 1。
  it('最多三个镜像，每个一点生命', () => {
    const mirror = data.scrolls['items.scrolls.ScrollOfMirrorImage'];
    expect([mirror?.images, mirror?.health, mirror?.unhurtByGasAndFire]).toEqual([3, 1, true]);
  });

  // 原版 ScrollOfWipeOut.doRead 对 isBoss 以外的每个 mob 调 die。
  it('灭绝卷轴放过首领，任务角色和店主照样死', () => {
    const wipe = data.scrolls['items.scrolls.ScrollOfWipeOut'];
    expect(wipe?.dies).toEqual({
      monster: true,
      boss: false,
      shopkeeper: true,
      ghost: true,
      wandmaker: true,
    });
    // 1.9.2a：着火时挑中它有一半机会烧掉。
    expect(wipe?.burnChance).toBe(0.5);
  });
});
