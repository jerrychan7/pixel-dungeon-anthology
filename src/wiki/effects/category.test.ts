// 期望值照原版算；提前解除的几条靠直接跑规则代码核对。

import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Frost } from '@logic/actors/buffs/Frost';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import { Slow } from '@logic/actors/buffs/Slow';
import { Terror } from '@logic/actors/buffs/Terror';
import { RingOfElements } from '@logic/items/rings/RingOfElements';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { setLanguage } from '@shared/i18n';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { Dungeon } from '@logic/Dungeon';
import { elementsOf } from '../core/body';
import { CATEGORIES } from '../core/categories';
import { textOfMarkup } from '../core/markup';
import { buffState, castWand, cellAt, putTarget, upgradeTo } from '../core/measure';
import type { BuffSource } from '../core/types';
import { openScene } from '../core/scene';
import { createPageInfo } from '../core/page-info';
import {
  storedCollect,
  NO_SHARED,
  TEST_ATLAS,
  testCategory,
  entryOf,
  rowsOf as tableRows,
  cellsOf,
} from '../core/testing';
import { collect, BUFF_IDS } from './collect';
import { attachSites, howOf, missingSources, ownSources, rowsOf } from './sources';
import { effects } from '.';
import { FACTS } from './details';

testCategory(effects);

const data = collect();

describe('数值', () => {
  // 原版 RingOfElements.Resistance.durationFactor：(2 + 0.5L) / (2 + L)，抵抗 Int(L + 3) >= 3。
  it('元素戒指', () => {
    expect(data.ring[0]).toEqual({ level: 0, duration: 1, resist: 0 });
    expect(data.ring[2]).toEqual({ level: 2, duration: 0.75, resist: 0.4 });
  });

  // 原版 Char.spend：timeScale = 1 / (1 + cooldown / 5)。
  it('减速剩得越多越慢', () => {
    expect(data.slowness).toContainEqual({ left: 5, time: 2 });
    expect(data.slowness).toContainEqual({ left: 20, time: 5 });
  });

  // 原版 Poison.act：(int)(left / 3) + 1。
  it('中毒', () => {
    expect(data.poison.byLeft[1]).toEqual({ left: 5, first: 2, total: 8 });
  });

  // 原版 Bleeding.act：下一级是 Int(level / 2, level)，所以最多 19 + 18 + … + 1。
  it('流血的总伤害', () => {
    expect(data.bleeding.byLevel[2]).toEqual({
      level: 20,
      total: { min: 18, max: 190 },
      mean: 41.9,
    });
  });

  // 开局就结算一次，所以第 26 次在第 250 回合。
  it('多久变饿', () => {
    expect(data.hunger.map(({ hungry, starving }) => [hungry, starving])).toEqual([
      [250, 350],
      [300, 420],
    ]);
  });

  it('树肤、暗影和狙击标记持续多久', () => {
    expect(data.barkskin.turns).toBe(9);
    expect(data.shadows.left).toEqual({ min: 2, max: 4 });
    expect(data.sniper.lasts).toBeCloseTo(1.1);
  });

  it('吃什么回多少', () => {
    expect(data.foods.map(({ from, turns }) => [from.split('.').at(-1), turns])).toEqual([
      ['Food', 260],
      ['Pasty', null],
      ['OverpricedRation', 100],
      ['MysteryMeat', 100],
      ['ChargrilledMeat', 100],
      ['FrozenCarpaccio', 100],
      ['WaterOfHealth', null],
      ['warlock', 10],
    ]);
  });

  // 原版 Burning.act：Float() > (2 + HP / HT) / 3 时熄灭。
  it('燃烧提前熄灭', () => {
    expect(data.burning.atHealth.map((row) => row.goesOut)).toEqual([0.0833, 0.1667, 0.25]);
  });

  it('解除状态的东西', () => {
    const hows = (id: string) => data.buffs[id]?.cures.map(({ how }) => how);
    expect(hows('actors.buffs.Weakness')).toEqual(['healing', 'removeCurse', 'carpaccio']);
    expect(hows('actors.buffs.Poison')).toEqual(['healing', 'carpaccio']);
    expect(hows('actors.buffs.Burning')).toEqual([]);
  });
});

describe('词条里提前解除的说法', () => {
  it('水扑灭燃烧，冰冻也是', () => {
    const scene = openScene();
    const target = putTarget(scene);
    const burning = Buff.affect(target, Burning);
    burning.reignite(target);
    writableGrid.water[target.pos] = true;
    burning.act();
    expect(target.buff(Burning)).toBeNull();

    Buff.affect(target, Burning).reignite(target);
    Buff.affect(target, Frost, 5);
    expect(target.buff(Burning)).toBeNull();
    target.damage(0, {});
    expect(target.buff(Frost)).toBeNull();
  });

  it('浮空解开缠绕', () => {
    const { hero } = openScene();
    Buff.affect(hero, Roots, 5);
    Buff.affect(hero, Levitation, 20);
    expect(hero.buff(Roots)).toBeNull();
    Buff.prolong(hero, Roots, 5);
    expect(hero.buff(Roots)).toBeNull();
  });

  it('恐惧在剩余时间不到原长时受伤就解除', () => {
    const target = putTarget(openScene());
    Buff.affect(target, Terror, Terror.DURATION);
    Terror.recover(target);
    expect(target.buff(Terror)).not.toBeNull();
    target.buff(Terror)?.spend(-1);
    Terror.recover(target);
    expect(target.buff(Terror)).toBeNull();
  });
});

const BLANK: BuffSource = {
  buff: '',
  from: '',
  turns: null,
  chance: 1,
  sampled: false,
  condition: null,
  strength: null,
  byLevel: null,
};

describe('来源', () => {
  // 别的分类交出的来源在它们做完以后开始查；取它们存下的取数结果。
  it('每一处给角色挂状态的代码，负责的分类都交出了来源', () => {
    const done = CATEGORIES.filter((one) => one.implemented && !one.previewOnly);
    const sources = done.flatMap((one) =>
      one.name === 'effects' ? ownSources(1) : (storedCollect(one).shared.buffSources ?? []),
    );
    expect(missingSources(sources, new Set(done.map((one) => one.name)))).toEqual([]);
  });

  // 按调用处造出刚好够的一份来源，再一条条抽掉。
  const complete = (): BuffSource[] =>
    attachSites().map((site) => ({
      ...BLANK,
      buff: site.buff,
      from: site.from ?? { draft: site.owner, key: 'any' },
    }));
  const owners = new Set(attachSites().map(({ owner }) => owner));
  const without = (buff: string, from: string | null, owner?: string): string[] => {
    const all = complete();
    const at = all.findIndex(
      (one) =>
        one.buff === buff &&
        (typeof one.from === 'string' ? one.from === from : one.from.draft === owner),
    );
    expect(at).toBeGreaterThanOrEqual(0);
    return missingSources(all.toSpliced(at, 1), owners);
  };

  it('交够时不报', () => {
    expect(missingSources(complete(), owners)).toEqual([]);
  });

  it.each([
    // 献祭之火：状态分类自己的标记来源顶替不了。
    ['actors.blobs.SacrificialFire.Marked', null, 'levels'],
    // 高草和 Plant.ts 的树肤分属两个分类。
    ['actors.buffs.Barkskin', null, 'levels'],
    ['actors.buffs.Barkskin', null, 'misc-items'],
    // 同一个分类里的两处。
    ['actors.buffs.Cripple', null, 'levels'],
    ['actors.buffs.Roots', null, 'levels'],
    // 灵能震爆让怪物和自己失明。
    ['actors.buffs.Blindness', 'items.scrolls.ScrollOfPsionicBlast', undefined],
    // 酸蝎从蝎子继承来的残废。
    ['actors.buffs.Cripple', 'actors.mobs.Acidic', undefined],
  ])('少交一条 %s（%s %s）查得出', (buff, from, owner) => {
    expect(without(buff, from, owner)).toHaveLength(1);
  });

  it('只有状态分类自己的来源时，别的分类缺的都报出来', () => {
    const problems = missingSources(ownSources(1), new Set(['effects', 'levels']));
    expect(problems.join()).toContain('SacrificialFire.ts');
    expect(problems.every((line) => line.startsWith('levels '))).toBe(true);
  });

  it('别的分类交来的来源按强化等级、强度和概率列出来', () => {
    openScene();
    setLanguage('zh-Hans');
    const at = { level: 0, turns: { min: 4, max: 4 }, strength: null, chance: 0.5 };
    const info = createPageInfo({
      language: 'zh-Hans',
      page: 'effects',
      shared: {
        ...NO_SHARED,
        buffSources: [
          {
            buff: 'actors.buffs.Slow',
            from: 'items.wands.WandOfSlowness',
            turns: at.turns,
            chance: 0.5,
            sampled: true,
            condition: null,
            strength: null,
            byLevel: [at, { ...at, level: 3, turns: { min: 5, max: 7 } }],
          },
        ],
      },
      category: 'effects',
      drafts: new Map([['effects', effects.draft]]),
      atlas: TEST_ATLAS,
    });
    const page = effects.restore(data).render('effects', info);
    expect(page).toContain('时间累加');
    expect(page).toContain('戴元素之戒时缩短');
    expect(page).toContain('5–7');
    // 强度整列都没有值，不显示这一列。
    const heads = elementsOf(page, 'th').map(({ inside }) => textOfMarkup(inside));
    expect(heads).toContain('持续时间');
    expect(heads).not.toContain('强度');
  });

  it('重复挂上的算法和元素戒指', () => {
    const sites = attachSites();
    const how = (buff: string, from: string) =>
      howOf(sites, { ...BLANK, buff: `actors.buffs.${buff}`, from });
    expect(how('Slow', 'items.wands.WandOfSlowness')).toEqual({ stacking: 'adds', ring: true });
    expect(how('Paralysis', 'actors.mobs.Senior')).toEqual({ stacking: 'atLeast', ring: false });
    expect(how('Poison', 'actors.mobs.Spinner')).toEqual({ stacking: 'replaces', ring: true });
    expect(how('Poison', 'items.weapon.enchantments.Poison')).toEqual({
      stacking: 'replaces',
      ring: true,
    });
    // 法师护甲和燃烧飞镖只作用于怪物。
    expect(how('Burning', 'items.armor.MageArmor')).toEqual({ stacking: 'replaces', ring: false });
    expect(how('Burning', 'items.weapon.missiles.IncendiaryDart')?.ring).toBe(false);
    // 魅惑刻印给怪物和自己各挂一次，自己身上的那次戒指有用。
    expect(how('Charm', 'items.armor.glyphs.Affection')).toEqual({ stacking: 'adds', ring: true });
  });

  it('法杖朝紧挨着的墙施放会打到自己，戒指对它们有用', () => {
    const scene = openScene();
    scene.level.set(cellAt(scene, 1), Terrain.WALL);
    castWand(scene, new WandOfSlowness(), cellAt(scene, 1));
    expect(scene.hero.buff(Slow)).not.toBeNull();
  });
});

// 页面上的几种说法：规则代码改了挂上的方式时这里失败。
describe('重复挂上时怎样算', () => {
  it('累加、只补足、换成新的值、取较大的', () => {
    const { hero } = openScene();
    Buff.affect(hero, Slow, 5);
    Buff.affect(hero, Slow, 5);
    expect(hero.buff(Slow)?.cooldown()).toBe(10);
    Buff.prolong(hero, Slow, 3);
    expect(hero.buff(Slow)?.cooldown()).toBe(10);

    const poison = Buff.affect(hero, Poison);
    poison.set(9);
    poison.set(2);
    expect(buffState(poison).turns).toBe(2);
    const bleeding = Buff.affect(hero, Bleeding);
    bleeding.set(9);
    bleeding.set(2);
    expect(buffState(bleeding).strength).toBe(2);

    const bark = Buff.affect(hero, Barkskin);
    bark.raiseLevel(9);
    bark.raiseLevel(2);
    expect(bark.level()).toBe(9);
  });

  it('戒指缩短燃烧', () => {
    const { hero } = openScene();
    const plain = Burning.duration(hero);
    const ring = upgradeTo(new RingOfElements(), 2);
    hero.belongings.ring1 = ring;
    ring.activate(hero);
    expect(Burning.duration(hero)).toBeLessThan(plain);
  });
});

describe('气体和火的来源', () => {
  const LOGIC = new URL('../../logic/', import.meta.url);

  // 放出火和气体的规则文件，对应页面上哪一个来源。
  const ROW_OF: Readonly<Record<string, string>> = {
    'actors/mobs/FetidRat.ts': 'actors.mobs.FetidRat',
    'actors/mobs/Yog.ts': 'actors.mobs.Yog.BurningFist',
    'items/potions/PotionOfLiquidFlame.ts': 'items.potions.PotionOfLiquidFlame',
    'items/potions/PotionOfParalyticGas.ts': 'items.potions.PotionOfParalyticGas',
    'items/wands/WandOfFirebolt.ts': 'items.wands.WandOfFirebolt',
    'items/weapon/missiles/IncendiaryDart.ts': 'items.weapon.missiles.IncendiaryDart',
    'levels/traps/FireTrap.ts': 'from.fireTrap',
    'levels/traps/ParalyticTrap.ts': 'from.paralyticTrap',
    'plants/Dreamweed.ts': 'plants.Dreamweed.Seed',
    'plants/Firebloom.ts': 'plants.Firebloom.Seed',
  };

  // 烧着的角色把脚下引燃，是火的蔓延，不算一种来源。
  const NOT_LISTED = new Set(['actors/buffs/Burning.ts']);

  // 各分类存下的取数结果里交出的来源。
  const stored = CATEGORIES.flatMap((category) => storedCollect(category).shared.buffSources ?? []);

  it.each([
    ['Fire', 'actors.buffs.Burning'],
    ['ParalyticGas', 'actors.buffs.Paralysis'],
    ['ConfusionGas', 'actors.buffs.Vertigo'],
  ])('放出 %s 的每一处都有一行', (blob, buff) => {
    const call = new RegExp(`Blob\\.seed\\([^;]*\\b${blob}\\)`);
    const files = readdirSync(LOGIC, { recursive: true, encoding: 'utf8' })
      .map((file) => file.replaceAll('\\', '/'))
      .filter((file) => file.endsWith('.ts') && !file.endsWith('.test.ts'))
      .filter((file) => call.test(readFileSync(new URL(file, LOGIC), 'utf8')))
      .filter((file) => !NOT_LISTED.has(file));
    const listed = rowsOf(buff, stored).map(({ shown }) =>
      typeof shown.from === 'string' ? shown.from : shown.from.key,
    );
    for (const file of files) {
      expect(listed, file).toContain(ROW_OF[file]);
    }
  });
});

describe('树肤的初始强度', () => {
  it('守望者踩高草是生命上限的三分之一，向下取整；不会叠加', () => {
    const { hero } = openScene();
    hero.subClass = 'WARDEN';
    hero.HT = 32;
    HighGrass.trample(Dungeon.level, hero.pos, hero);
    HighGrass.trample(Dungeon.level, hero.pos, hero);
    expect(hero.buff(Barkskin)?.level()).toBe(10);
  });

  it('冻肉薄片有时给四分之一，向下取整', () => {
    const found = new Set<number>();
    for (let seed = 1; seed <= 60; seed += 1) {
      const { hero } = openScene({ seed });
      hero.HT = 30;
      const food = new FrozenCarpaccio();
      Buff.affect(hero, Hunger);
      food.collect(hero.belongings.backpack);
      food.execute(hero, 'EAT');
      found.add(hero.buff(Barkskin)?.level() ?? 0);
    }
    expect([...found].toSorted((a, b) => a - b)).toEqual([0, 7]);
  });
});

// 一个条目开头数值表的各行，每行是名称和值的文字。
function factsIn(anchor: string): string[][] {
  openScene();
  setLanguage('en');
  const info = createPageInfo({
    language: 'en',
    page: 'effects',
    shared: NO_SHARED,
    category: 'effects',
    drafts: new Map([['effects', effects.draft]]),
    atlas: TEST_ATLAS,
  });
  const html = effects.restore(data).render('effects', info);
  const table = elementsOf(entryOf(html, anchor), 'table').find(({ tag }) =>
    tag.includes('class="facts"'),
  );
  return tableRows(table?.inside ?? '').map((row) => cellsOf(row).map(textOfMarkup));
}

describe('条目开头的数值表', () => {
  it('每一行数值表的键都是页面上的状态', () => {
    expect(BUFF_IDS).toEqual(expect.arrayContaining(Object.keys(FACTS)));
  });

  it('燃烧、狂暴和发光', () => {
    expect(factsIn('burning')).toEqual([
      ['Damage per turn', '1–4'],
      ['Duration', 'up to 8 turns'],
    ]);
    expect(factsIn('fury')).toEqual([['Damage dealt', '×1.5']]);
    expect(factsIn('light')).toEqual([['View distance', 'at least 4 tiles']]);
  });
});
