// 期望值照原版算；提前解除的几条靠直接跑规则代码核对。

import { describe, expect, it } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Frost } from '@logic/actors/buffs/Frost';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { Roots } from '@logic/actors/buffs/Roots';
import { Terror } from '@logic/actors/buffs/Terror';
import { writableGrid } from '@logic/levels/LevelGrid';
import { setLanguage } from '@shared/i18n';
import { CATEGORIES } from '../core/categories';
import { putTarget } from '../core/measure';
import { openScene } from '../core/scene';
import { createContext } from '../core/context';
import { toHtml } from '../core/html';
import { storedCollect, testCategory } from '../core/testing';
import { collect } from './collect';
import { attachSites, howOf, missingSources, ownSources } from './sources';
import { effects } from '.';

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

describe('草稿里提前解除的说法', () => {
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

describe('来源', () => {
  // 别的分类交出的来源在它们做完以后开始查；取它们存下的取数结果。
  it('每一处给角色挂状态的代码，负责的分类都交出了来源', () => {
    const done = CATEGORIES.filter((one) => one.implemented && !one.previewOnly);
    const sources = done.flatMap((one) =>
      one.name === 'effects' ? ownSources() : (storedCollect(one).shared.buffSources ?? []),
    );
    expect(missingSources(sources, new Set(done.map((one) => one.name)))).toEqual([]);
  });

  it('查得出没交的来源', () => {
    expect(missingSources([], new Set(['wands-rings'])).length).toBeGreaterThan(5);
  });

  it('别的分类交来的来源按强化等级、强度和概率列出来', () => {
    openScene();
    setLanguage('zh-Hans');
    const at = { level: 0, turns: { min: 4, max: 4 }, strength: null, chance: 0.5 };
    const ctx = createContext({
      language: 'zh-Hans',
      page: 'effects',
      shared: {
        drops: [],
        found: [],
        foundRuns: 0,
        buffSources: [
          {
            buff: 'actors.buffs.Slow',
            from: 'items.wands.WandOfSlowness',
            turns: at.turns,
            chance: 0.5,
            sampled: true,
            condition: null,
            strength: null,
            byLevel: [at, { ...at, level: 1, turns: { min: 5, max: 7 } }],
          },
        ],
      },
      category: 'effects',
      drafts: new Map([['effects', effects.draft]]),
    });
    const page = String(toHtml(effects.restore(data).render('effects', ctx)));
    expect(page).toContain('时间累加');
    expect(page).toContain('元素戒指可缩短');
    expect(page).toContain('5–7');
  });

  it('重复挂上的算法和元素戒指', () => {
    const sites = attachSites();
    const how = (buff: string, from: string) =>
      howOf(sites, {
        buff: `actors.buffs.${buff}`,
        from,
        turns: null,
        chance: 1,
        sampled: false,
        condition: null,
        strength: null,
        byLevel: null,
      });
    expect(how('Slow', 'items.wands.WandOfSlowness')).toEqual({ stacking: 'adds', ring: true });
    expect(how('Paralysis', 'actors.mobs.Senior')).toEqual({ stacking: 'atLeast', ring: false });
    expect(how('Poison', 'actors.mobs.Spinner')).toEqual({ stacking: 'replaces', ring: true });
    expect(how('Terror', 'items.scrolls.ScrollOfTerror')).toEqual({
      stacking: 'adds',
      ring: false,
    });
  });
});
