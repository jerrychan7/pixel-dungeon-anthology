// 期望值照原版算，写明出处。

import { describe, expect, it } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { MindVision } from '@logic/actors/buffs/MindVision';
import { Terror } from '@logic/actors/buffs/Terror';
import { Rat } from '@logic/actors/mobs/Rat';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { ScrollOfTerror } from '@logic/items/scrolls/ScrollOfTerror';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { SungrassSeed } from '@logic/plants/Sungrass';
import { openScene, place } from '../core/scene';
import { testCategory, NO_SHARED, TEST_ATLAS, entryOf, rowsOf, cellsOf } from '../core/testing';
import { chanceThat, walk } from '../core/walk';
import { collect } from './collect';
import { potionsScrolls } from '.';
import { setLanguage } from '@shared/i18n';
import { elementsOf } from '../core/body';
import { textOfMarkup } from '../core/markup';
import { createPageInfo } from '../core/page-info';
import { anchorOf } from '../core/anchors';

testCategory(potionsScrolls);

const data = collect();

describe('各区域一定出现的数量', () => {
  // 原版 Dungeon.posNeeded：到第 4、9、14、19、24 层累计 2、4、6、8、9 瓶。
  // 第 21 层是 LastShopLevel，createItems 不放 itemsToSpawn。
  it('力量药剂前四个区域各两瓶，最后一个区域最多一瓶', () => {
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

  // 原版 posNeeded 在每个区域里把剩下的份数平均分到剩下的层上。
  it('专门安排的力量药剂和升级卷轴放在某一层的概率', () => {
    expect(data.quotas.strength.map(({ floorChance }) => floorChance)).toEqual(
      [0.5, 0.5, 0.5, 0.5, 0.25].map((p) => ({ min: p, max: p })),
    );
    expect(data.quotas.upgrade.map(({ floorChance }) => floorChance.max)).toEqual([
      0.6, 0.72, 0.744, 0.7488, 0.3498,
    ]);
  });

  // 原版 Dungeon.soeNeeded：Random.Int(12 * (1 + 已有个数)) < 层数。
  it('第一个区域一张附魔卷轴也没有的概率', () => {
    const none = (11 / 12) * (10 / 12) * (9 / 12) * (8 / 12);
    expect(data.quotas.enchantment[0]?.none).toBeCloseTo(none, 3);
  });
});

describe('商店卖不卖', () => {
  // 原版 ShopPainter 只用固定的几种和 Generator.random；权重是 0 的和不在表里的不会上架。
  it('不上架的不写商店价，卖价照写', () => {
    const entries = Object.entries({ ...data.potions, ...data.scrolls });
    const unsold = entries.filter(([, one]) => one.shop.length === 0);
    expect(unsold.map(([id, one]) => [id.split('.').at(-1), one.sell])).toEqual([
      ['PotionOfStrength', 100],
      ['PotionOfMight', 200],
      ['ScrollOfUpgrade', 15],
      ['ScrollOfWipeOut', 100],
    ]);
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
    expect(data.effects.frost).toMatchObject({
      reach: 2,
      tiles: 25,
      turns: { min: 5, max: 7.5 },
    });
  });

  // 原版 Elemental.add：挂上 Frost 时先受 1 到生命上限 2/3 的伤害，火焰元素的生命上限是 65。
  it('火焰元素被冻住时先挨打', () => {
    expect(data.effects.frost.elemental).toEqual({ min: 1, max: 43 });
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

describe('楼层规则', () => {
  // 这两张名单由生成每一层得出。楼层规则变了，这里会失败。
  it('丢掉必出物品的层和传送不动的层', () => {
    expect(data.floors).toEqual({ discarding: [21], noTeleport: [5, 10, 15, 20, 21, 25, 26] });
  });

  // 原版 Heap.transmute：Random.Int(颗数) == 0 时给随机药剂。
  it('整叠超过三颗种子时，出随机药剂的机会按颗数变小', () => {
    const made = walk(
      () => {
        const scene = openScene();
        const seed = new SungrassSeed();
        seed.setQuantity(6);
        return scene.level.drop(seed, scene.center + 2);
      },
      (heap) => heap.transmute()?.constructor === PotionOfHealing,
    );
    expect(chanceThat(made, (hit) => hit)).toBeGreaterThanOrEqual(5 / 6);
  });

  // 原版 Level.updateFieldOfView：有灵视时每个怪物的格子都算看得见。
  it('灵视期间，恐惧卷轴作用到视野外的怪物', () => {
    const afraid = (mindVision: boolean): boolean => {
      const scene = openScene();
      const far = place(new Rat(), LevelGrid.WIDTH + 1);
      if (mindVision) {
        Buff.affect(scene.hero, MindVision, 20);
      }
      scene.level.updateFieldOfView(scene.hero);
      new ScrollOfTerror().collect(scene.hero.belongings.backpack);
      scene.hero.belongings.backpack.items[0]?.execute(scene.hero, 'READ');
      return far.buff(Terror) !== null;
    };
    expect([afraid(false), afraid(true)]).toEqual([false, true]);
  });
});

// 一个条目开头数值表的各行，每行是名称和值的文字。
function factsIn(anchor: string): string[][] {
  openScene();
  setLanguage('en');
  const info = createPageInfo({
    language: 'en',
    page: 'potions',
    // 每层都按 10% 给，页面上的数不随抽样结果变。
    shared: {
      ...NO_SHARED,
      found: Array.from({ length: 25 }, (_, i) => ({
        item: 'items.potions.PotionOfHealing',
        depth: i + 1,
        chance: 0.1,
        shopChance: 0,
        rooms: [],
      })),
    },
    category: 'potions-scrolls',
    drafts: new Map([['potions-scrolls', potionsScrolls.draft]]),
    atlas: TEST_ATLAS,
  });
  const html = potionsScrolls.restore(data).render('potions', info);
  const table = elementsOf(entryOf(html, anchor), 'table').find(({ tag }) =>
    tag.includes('class="facts"'),
  );
  return rowsOf(table?.inside ?? '').map((row) => cellsOf(row).map(textOfMarkup));
}

describe('条目开头的数值表', () => {
  it('治疗药剂的价钱、随机占比和捡到概率', () => {
    expect(factsIn(anchorOf('items.potions.PotionOfHealing').anchor)).toEqual([
      ['Sells for', '30'],
      ['Shop price on floors 6 / 11 / 16 / 21', '300 / 450 / 600 / 750'],
      ['Share of random potions', '29.8%'],
      ['Chance of finding it on each floor', 'ordinary floors, about 10%'],
    ]);
  });
});
