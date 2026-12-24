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
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Dungeon } from '@logic/Dungeon';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { openScene, place, settle } from '../core/scene';
import { testCategory } from '../core/testing';
import { chanceThat, sample } from '../core/walk';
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
});

// 原版 Generator 按 STARTING_STR + Dungeon.potionOfStrength 给武器和护甲加权，所以幽灵的奖励
// 要用整局统计，单独造的场面里力量药剂数是 0。
describe('幽灵的奖励和力量药剂数', () => {
  // 原版 Ghost.Quest.spawn 之后读准备好的护甲，同一批种子只换力量药剂数。
  const clothShare = (potions: number): number => {
    const found = sample(
      () => {
        openScene({ depth: 4 });
        Dungeon.potionOfStrength = potions;
        const level = Object.assign(new SewerLevel(), { map: Dungeon.level.map });
        level.mobs.clear();
        level.randomRespawnCell = () => 50;
        Dungeon.level = level;
        return level;
      },
      (level) => {
        GhostQuest.spawn(level);
        return GhostQuest.armor instanceof ClothArmor;
      },
      { runs: 300 },
    );
    return chanceThat(found, (cloth) => cloth);
  };

  it('出过力量药剂以后布甲更少', () => {
    expect(clothShare(2)).toBeLessThan(clothShare(0));
  });
});

describe('任务种类和几样固定的数', () => {
  const { characters } = data;

  // 原版各处 Random.Int(3)、Int(2)；Wandmaker 的水超过 LENGTH / 16 = 64 格时不要鱼。
  it('种类的概率', () => {
    expect(characters['actors.mobs.npcs.Ghost'].questChance).toBeCloseTo(1 / 3, 3);
    expect(characters['actors.mobs.npcs.Wandmaker'].questChance).toBeCloseTo(1 / 3, 3);
    expect(characters['actors.mobs.npcs.Wandmaker'].fishWaterLimit).toBe(64);
    expect(characters['actors.mobs.npcs.Blacksmith'].questChance).toBe(0.5);
    expect(characters['actors.mobs.npcs.Imp'].questChance).toBe(0.5);
  });

  // 原版 Wand.random：一半概率加一级，再有 15% 加一级，奖励再升一级。
  it('奖励的强化等级', () => {
    expect(characters['actors.mobs.npcs.Wandmaker'].levels).toEqual([
      { level: 1, chance: 0.5 },
      { level: 2, chance: 0.425 },
      { level: 3, chance: 0.075 },
    ]);
    expect(characters['actors.mobs.npcs.Imp'].ringLevels).toEqual([
      { level: 3, chance: 0.5 },
      { level: 4, chance: 0.5 },
    ]);
  });

  // 原版 Pickaxe：挖花 2 回合，黑金收进背包再花 1 回合；饥饿值加 STARVING / 10。
  it('挖矿', () => {
    expect(characters['actors.mobs.npcs.Blacksmith'].mining).toEqual({ turns: 3, hunger: 36 });
  });

  // 原版 RatKingPainter.addChest：Int(10) 里 0 是武器，1 是护甲，其余是 1 到 5 金币。
  it('鼠王的箱子', () => {
    const rat = characters['actors.mobs.npcs.RatKing'];
    expect([rat.weapon, rat.armor, rat.gold]).toEqual([0.1, 0.1, 0.8]);
    expect(rat.goldRange).toEqual({ min: 1, max: 5 });
  });

  // 原版 Weapon.random、MeleeWeapon.random、Armor.random，四件里取等级最高的。和照规则真的
  // 抽很多次对照。
  it('幽灵奖励带附魔和刻印的概率', () => {
    const ghost = characters['actors.mobs.npcs.Ghost'];
    const found = sample(
      () => {
        openScene({ depth: 4 });
        const level = Object.assign(new SewerLevel(), { map: Dungeon.level.map });
        level.mobs.clear();
        level.randomRespawnCell = () => 50;
        Dungeon.level = level;
        return level;
      },
      (level) => {
        GhostQuest.spawn(level);
        return {
          weapon: GhostQuest.weapon?.glowing() !== null,
          armor: GhostQuest.armor !== null && GhostQuest.armor.glyph !== null,
        };
      },
      { runs: 4000 },
    );
    expect(chanceThat(found, (one) => one.weapon)).toBeCloseTo(ghost.enchantedChance, 2);
    expect(chanceThat(found, (one) => one.armor)).toBeCloseTo(ghost.inscribedChance, 2);
    expect(ghost.inscribedChance).toBe(0.1);
  });

  // 原版 Yog.damage：dmg >>= 4。
  it('读档后拳头记成四只', () => {
    expect(special['actors.mobs.Yog'].reloadedShare).toBe(0.06);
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
