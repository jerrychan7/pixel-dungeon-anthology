import { describe, expect, it } from 'vitest';
import { Badge } from '@content/Badge';
import { setLanguage } from '@shared/i18n';
import { Food } from '@logic/items/food/Food';
import { initHero } from '@logic/actors/hero/init-hero';
import { Challenges } from '@content/Challenges';
import { Dungeon } from '@logic/Dungeon';
import { createContext } from '../core/context';
import { openScene } from '../core/scene';
import { TEST_ATLAS, testCategory } from '../core/testing';
import { collect } from './collect';
import { anchorFor } from './badges';
import { badges } from '.';

testCategory(badges);

const data = collect();

function page(id: 'badges' | 'challenges'): string {
  openScene();
  setLanguage('en');
  const ctx = createContext({
    language: 'en',
    page: id,
    shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
    category: 'badges',
    drafts: new Map([['badges', badges.draft]]),
    atlas: TEST_ATLAS,
  });
  return String(badges.collect().render(id, ctx));
}

const count = (text: string, part: string) => text.split(part).length - 1;

// 期望值照原版的 Badges.java 和 Rankings.java。
describe('门槛', () => {
  it('分级徽章', () => {
    const values = (list: typeof data.level) => list.map(({ n }) => n);
    expect(values(data.monsters)).toEqual([10, 50, 150, 250]);
    expect(values(data.strength)).toEqual([13, 15, 17, 19]);
    expect(values(data.games)).toEqual([10, 100, 500, 2000]);
    expect(values(data.item)).toEqual([3, 6, 9, 12]);
    expect(values(data.level)).toEqual([6, 12, 18, 24]);
    expect(values(data.gold)).toEqual([100, 500, 2500, 7500]);
    expect(values(data.food)).toEqual([10, 20, 30, 40]);
    expect(values(data.cooked)).toEqual([3, 6, 9, 12]);
    expect(values(data.piranhas)).toEqual([6]);
    expect(values(data.night)).toEqual([15]);
    expect(values(data.combo)).toEqual([7]);
    expect([data.ghostArmorLevel, data.lastShopDepth, data.nightEnds]).toEqual([-1, 21, 7]);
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

  it('缩餐节食时开局只有一份食物，达不到最低一级', () => {
    openScene();
    Dungeon.challenges = Challenges.NO_FOOD;
    initHero('WARRIOR', Dungeon.hero);
    const meals = Dungeon.hero.belongings.backpack.items
      .filter((item) => item instanceof Food)
      .reduce((sum, item) => sum + item.quantity(), 0);
    expect(meals).toBe(1);
    expect(data.food[0]?.n).toBeGreaterThan(meals);
  });

  it('列出的无法得到的徽章和换成金币的物品一致', () => {
    const [food, , healing, herbalism, , , scrolls] = data.challenges.map(
      ({ replaced }) => new Set<string>(replaced),
    );
    // 一类物品里换掉的种数超过“总数减去要认识的种数”时，鉴定徽章拿不到。
    const blocked = (
      gone: Set<string> | undefined,
      prefix: string,
      one: keyof typeof data.identified,
    ) =>
      [...(gone ?? [])].filter((id) => id.startsWith(prefix)).length >
      data.identified[one].total - data.identified[one].n;
    expect(food?.has('items.food.Food')).toBe(true);
    expect(blocked(healing, 'items.potions.', 'potions')).toBe(false);
    expect(blocked(scrolls, 'items.scrolls.', 'scrolls')).toBe(true);
    expect(herbalism?.has('items.bags.SeedPouch')).toBe(true);
    expect(scrolls?.has('items.bags.ScrollHolder')).toBe(true);

    const listed = page('challenges')
      .split('<h2 ')
      .slice(1)
      .map((section) =>
        [...section.matchAll(/<li>[\s\S]*?\/badges\/#([a-z0-9-]+)|<li>[\s\S]*?#([a-z0-9-]+)/g)].map(
          (match) => match[1] ?? match[2],
        ),
      );
    const bags = [anchorFor('ALL_BAGS_BOUGHT')];
    expect(listed.slice(0, 7)).toEqual([
      data.food.map((one) => anchorFor(one.badge)),
      [],
      [],
      bags,
      [],
      [],
      [anchorFor('ALL_SCROLLS_IDENTIFIED'), ...bags],
    ]);
  });
});

describe('徽章页', () => {
  it('每个有图的徽章出现一次，有自己的锚点', () => {
    const html = page('badges');
    const shown = Object.values(Badge)
      .filter((badge): badge is Badge => typeof badge === 'string')
      .filter((badge) => Badge.image(badge) >= 0);
    expect(shown).toHaveLength(64);
    expect(shown.filter((badge) => count(html, `id="${anchorFor(badge)}"`) !== 1)).toEqual([]);
  });
});
