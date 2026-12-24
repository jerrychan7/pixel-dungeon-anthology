// 期望值照原版算。

import { describe, expect, it } from 'vitest';
import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { Blacksmith } from '@logic/actors/mobs/npcs/Blacksmith';
import { Ghost } from '@logic/actors/mobs/npcs/Ghost';
import { Imp } from '@logic/actors/mobs/npcs/Imp';
import { ImpShopkeeper } from '@logic/actors/mobs/npcs/ImpShopkeeper';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { RatKing } from '@logic/actors/mobs/npcs/RatKing';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Wandmaker } from '@logic/actors/mobs/npcs/Wandmaker';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { openScene, place, settle } from '../core/scene';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { bossesCharacters } from '.';

testCategory(bossesCharacters);

const data = collect();
const { special, stats } = data.bosses;

describe('首领', () => {
  // 原版 Goo：damageRoll 蓄力时 5 到 30；attackSkill 是 30（贴身）和 15（跳过来），对照第 5 层
  // 闪避值 9 的参照英雄。
  it('软泥怪蓄力', () => {
    const goo = special['actors.mobs.Goo'];
    expect(goo.pumpedDamage).toEqual({ min: 5, max: 30 });
    expect([goo.pumpedHit, goo.jumpHit]).toEqual([0.85, 0.7]);
  });

  // 原版 King.maxArmySize：1 + 5 * (HT - HP) / HT，取整。
  it('矮人之王的随从按生命分档', () => {
    expect(special['actors.mobs.King'].army.map(({ from, count }) => [from, count])).toEqual([
      [241, 1],
      [181, 2],
      [121, 3],
      [61, 4],
      [1, 5],
    ]);
  });

  // 原版 Yog.damage：dmg >>= fistsCount。
  it('尤格受到的伤害按活着的拳头右移', () => {
    expect(special['actors.mobs.Yog'].damageShare.map(({ share }) => share)).toEqual([
      0.25, 0.5, 1,
    ]);
    expect(stats['actors.mobs.Yog'].health).toBe(300);
  });
});

describe('角色', () => {
  // 原版 Imp.interact：魔像要 6 个，武僧要 8 个。1.9.2a 领奖只拿走一个。
  it('小恶魔', () => {
    const imp = data.characters['actors.mobs.npcs.Imp'];
    expect([imp.golemTokens, imp.monkTokens, imp.tokensTaken]).toEqual([6, 8, 1]);
  });

  // 原版 ShopPainter 和 WndTradeItem.price：price * 5 * (depth / 5 + 1)。
  it('商店价按层数涨', () => {
    const [first] = data.characters['actors.mobs.npcs.Shopkeeper'].shops;
    expect(first?.depth).toBe(6);
    expect(first?.fixed.find((row) => row.item === 'items.Ankh')?.buy).toEqual({
      min: 500,
      max: 500,
    });
    expect(first?.potions.count).toBe(3);
  });
});

// 原版 ScrollOfWipeOut 对 Level.mobs 里不是首领的都调用 die，角色也在里面。
describe('灭绝卷轴和角色', () => {
  it('角色页上说的角色都会消失', () => {
    const scene = openScene({ depth: 6 });
    const npcs = [
      new Ghost(),
      new Wandmaker(),
      new Blacksmith(),
      new Imp(),
      new Shopkeeper(),
      new ImpShopkeeper(),
      new RatKing(),
      new Bee(),
      new MirrorImage(),
    ].map((npc, i) => place(npc, scene.center + 2 + i));
    const scroll = new ScrollOfWipeOut();
    scroll.collect(scene.hero.belongings.backpack);
    scroll.execute(scene.hero, 'READ');
    settle(scene);
    expect(npcs.filter((npc) => scene.level.mobs.has(npc))).toEqual([]);
  });
});
