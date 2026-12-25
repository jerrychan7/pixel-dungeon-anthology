// 页面上的每条公式，和规则代码用固定种子跑很多次（或逐种情形调用）的结果比。

import { describe, expect, it } from 'vitest';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Blob } from '@logic/actors/blobs/Blob';
import { Foliage } from '@logic/actors/blobs/Foliage';
import { Rat } from '@logic/actors/mobs/Rat';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfExperience } from '@logic/items/potions/PotionOfExperience';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Ankh } from '@logic/items/Ankh';
import { Food } from '@logic/items/food/Food';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { RingOfMending } from '@logic/items/rings/RingOfMending';
import { RingOfSatiety } from '@logic/items/rings/RingOfSatiety';
import { at, present } from '@shared/at';
import { setLanguage } from '@shared/i18n';
import { createPageInfo } from '../../core/page-info';
import { markdownProblems, readMarkdown } from '../../core/markdown';
import { seededRandom, withRandom } from '../../core/random';
import { cellAt } from '../../core/measure';
import { openScene, place } from '../../core/scene';
import { TEST_ATLAS, testCategory } from '../../core/testing';
import { hunger } from '.';
import { alive, collect, level, wear } from './collect';

testCategory(hunger);

const data = collect();

describe('页面', () => {
  it('两种语言的占位符一样，正文里没有数字，都能渲染出来', () => {
    expect(
      markdownProblems({
        en: readMarkdown(import.meta.url, 'en'),
        'zh-Hans': readMarkdown(import.meta.url, 'zh-Hans'),
      }),
    ).toEqual([]);
    for (const language of ['en', 'zh-Hans'] as const) {
      openScene();
      setLanguage(language);
      const info = createPageInfo({
        language,
        page: 'mechanics/hunger',
        shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
        category: 'mechanics/hunger',
        drafts: new Map(),
        atlas: TEST_ATLAS,
      });
      const page = hunger.restore(data).render('mechanics/hunger', info);
      expect(page).not.toMatch(/\{[\w.-]+\}/);
      expect(page).toContain('<table>');
    }
  });
});

describe('饥饿的增长', () => {
  // 页面的说法：每隔一段时间涨「十减戒指等级」。
  it.each([-3, -2, -1, 0, 1, 2, 3, 5])('饱食之戒 %i 级，连续二百回合', (ringLevel) => {
    const { hero, hunger: buff } = alive();
    if (ringLevel !== 0) {
      wear(hero, new RingOfSatiety(), ringLevel);
    }
    for (let i = 1; i <= 20; i += 1) {
      buff.act();
      expect(level(hero)).toBe(i * (data.normal.gain - ringLevel));
    }
    expect(buff.cooldown()).toBe(20 * data.normal.interval);
  });

  it('两个阶段在第几回合', () => {
    expect([data.normal.hungryAfter, data.normal.starvingAfter]).toEqual([250, 350]);
    expect([data.rogue.hungryAfter, data.rogue.starvingAfter]).toEqual([300, 420]);
    expect(data.shadows.interval).toBe(1.5 * data.normal.interval);
    expect(data.rogueShadows.interval).toBe(18);
  });

  it('按回合先后让状态行动，第二百五十回合变饿', () => {
    const { hero, hunger: buff } = alive();
    let now = 0;
    while (level(hero) < Hunger.HUNGRY) {
      now = buff.cooldown();
      buff.act();
    }
    expect(now).toBe(data.normal.hungryAfter);
  });
});

describe('饿坏', () => {
  it('用固定种子行动很多次，掉血的频率和每次掉的量', () => {
    const { hero, hunger: buff } = alive();
    buff.satisfy(-Hunger.STARVING);
    const runs = 20_000;
    let lost = 0;
    const seen = new Set<number>();
    withRandom(seededRandom(4), () => {
      for (let i = 0; i < runs; i += 1) {
        hero.HP = hero.HT;
        buff.act();
        if (hero.HP < hero.HT) {
          lost += 1;
          seen.add(hero.HT - hero.HP);
        }
      }
    });
    expect([...seen]).toEqual([data.starve.damage]);
    expect(Math.abs(lost / runs - data.starve.chance)).toBeLessThan(0.012);
  });

  it('生命剩一点又麻痹时不掉血，饿坏时不恢复', () => {
    const { hero, hunger: buff } = alive();
    buff.satisfy(-Hunger.STARVING);
    hero.HP = 1;
    hero.paralysed = true;
    withRandom(seededRandom(8), () => {
      for (let i = 0; i < 100; i += 1) {
        buff.act();
      }
    });
    expect(hero.HP).toBe(1);
    present(hero.buff(Regeneration), '恢复').act();
    expect(hero.HP).toBe(1);
  });
});

describe('自然恢复', () => {
  it('戒指每一级把间隔除以一点二', () => {
    for (const ringLevel of [-2, 0, 1, 2, 3, 5]) {
      const { hero } = alive();
      if (ringLevel !== 0) {
        wear(hero, new RingOfMending(), ringLevel);
      }
      hero.HP = 1;
      const regen = present(hero.buff(Regeneration), '恢复');
      for (let i = 0; i < 10; i += 1) {
        regen.act();
      }
      expect(hero.HP).toBe(11);
      expect(regen.cooldown()).toBeCloseTo((10 * data.regeneration.interval) / 1.2 ** ringLevel, 6);
    }
    expect(data.regeneration.interval).toBe(10);
  });
});

describe('食物', () => {
  it('降低的饥饿值减到零为止', () => {
    for (const start of [0, 50, 200, 360]) {
      const { hero, hunger: buff } = alive();
      buff.satisfy(-start);
      const food = new Food();
      food.collect(hero.belongings.backpack);
      food.execute(hero, Food.AC_EAT);
      expect(level(hero)).toBe(Math.max(start - at(data.food, 0).energy, 0));
    }
    expect(data.food.map((row) => row.energy)).toEqual([260, 360, 100, 100, 100, 100]);
  });

  it('怪肉的坏结果按固定种子吃很多次', () => {
    const random = seededRandom(12);
    const runs = 2000;
    let bad = 0;
    for (let i = 0; i < runs; i += 1) {
      const { hero } = alive();
      const meat = new MysteryMeat();
      meat.collect(hero.belongings.backpack);
      const before = hero.buffs().size;
      withRandom(random, () => {
        meat.execute(hero, Food.AC_EAT);
      });
      bad += hero.buffs().size > before ? 1 : 0;
    }
    expect(Math.abs(bad / runs - data.sides.mystery)).toBeLessThan(0.03);
  });

  it('冰冻生肉片五种结果里四种有用', () => {
    expect(data.sides).toEqual({ mystery: 0.8, carpaccio: 0.8 });
  });
});

describe('暗影融合', () => {
  it('站在花圃的叶丛里、看不到敌人时才有', () => {
    for (const enemy of [false, true]) {
      const scene = openScene();
      const { hero } = scene;
      const foliage = Blob.seed(hero.pos, 1, Foliage);
      if (enemy) {
        place(new Rat(), cellAt(scene, 2));
        hero['checkVisibleMobs']();
      }
      foliage.act();
      expect(hero.buff(Shadows) !== null).toBe(!enemy);
    }
  });
});

describe('每一层的食物', () => {
  it('生成出来数：首领层、二十一层和二十六层没有', () => {
    expect(data.floors.none).toEqual([5, 10, 15, 20, 21, 25, 26]);
    expect(data.floors.always).toHaveLength(26 - data.floors.none.length);
    expect(data.floors.shops).toEqual([
      { depth: 6, rations: 2, needsQuest: false },
      { depth: 11, rations: 2, needsQuest: false },
      { depth: 16, rations: 2, needsQuest: false },
      { depth: 21, rations: 2, needsQuest: true },
    ]);
  });
});

describe('别的影响', () => {
  it('楼梯、镐、代谢刻印、术士和生命之泉', () => {
    expect(data.costs).toEqual({ stairs: 36, pickaxe: 36, metabolism: 36 });
    expect(data.warlock).toEqual({ energy: 10, depth: 11, heal: 3 });
    expect(data.well).toBe(data.starving);
  });

  it('术士喝经验药水也算', () => {
    const { hero, hunger: buff } = alive();
    hero.subClass = HeroSubClass.WARLOCK;
    buff.satisfy(-100);
    hero.HP = 1;
    const potion = new PotionOfExperience();
    potion.collect(hero.belongings.backpack);
    potion.execute(hero, Potion.AC_DRINK);
    expect(level(hero)).toBe(100 - data.warlock.energy);
    expect(hero.HP).toBeGreaterThan(1);
  });

  it('术士回血的上限每五层加一', () => {
    for (const depth of [1, 5, 6, 16, 24]) {
      const { hero } = alive({ depth });
      hero.subClass = HeroSubClass.WARLOCK;
      hero.HP = 1;
      hero.earnExp(1);
      expect(hero.HP - 1).toBe(1 + Math.trunc((depth - 1) / 5));
    }
  });
});

describe('复活', () => {
  // 原版 Char.destroy 去掉全部状态，Hero.resurrect 调用 live 重新挂上饥饿。
  it('用重生十字架复活后饥饿值从零开始', () => {
    const { scene, hero, hunger } = alive();
    hunger.satisfy(-Hunger.STARVING);
    new Ankh().collect(hero.belongings.backpack);
    hero.damage(hero.HT, hero);
    expect(scene.questions).toHaveLength(1);
    hero.resurrect(-1);
    expect(level(hero)).toBe(0);
    expect(hero.buff(Hunger)).not.toBeNull();
  });
});
