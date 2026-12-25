// 期望值照规则代码手算；命中率和远程伤害另用固定种子跑很多次核对。

import { describe, expect, it } from 'vitest';
import { Char } from '@logic/actors/Char';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { setLanguage } from '@shared/i18n';
import { anchorOf, createContext } from '../core/context';
import { plainText, trustedHtml } from '../core/html';
import { Generator } from '@logic/items/Generator';
import { seededRandom, withRandom } from '../core/random';
import { testCategory } from '../core/testing';
import { putTarget } from '../core/measure';
import { openScene, place, settle } from '../core/scene';
import { collect, type MonsterRow } from './collect';
import { ASSUMED_STRENGTH_POTIONS } from './drops';
import { newMob, placed } from './probe';
import { draft } from './draft';
import { render } from './render';
import { monsters } from '.';

testCategory(monsters);

const data = collect();

function row(name: string): MonsterRow {
  const found = data.monsters.find(({ id }) => id === `actors.mobs.${name}`);
  if (found === undefined) {
    throw new Error(`没有 ${name}。`);
  }
  return found;
}

const drop = (source: string, item: string) =>
  data.drops.find((one) => one.source === `actors.mobs.${source}` && one.item === item)?.chance;

describe('照规则代码手算的数', () => {
  it('蝇群每分裂一代，掉治疗药剂的分母加五', () => {
    expect(row('Swarm')).toMatchObject({
      byGeneration: [
        { generation: 0, chance: 0.2 },
        { generation: 1, chance: 0.1 },
        { generation: 2, chance: 0.06667 },
        { generation: 3, chance: 0.05 },
        { generation: 4, chance: 0.04 },
      ],
    });
  });

  it('蛮兵生命低于四分之一时发怒', () => {
    expect(row('Brute')).toMatchObject({ enraged: { below: 10, damage: { min: 10, max: 40 } } });
  });

  it('巨蝎先掷八分之一的药剂，没掷中再掷六分之一的肉', () => {
    expect(drop('Scorpio', 'items.potions.PotionOfHealing')).toBe(0.125);
    expect(drop('Scorpio', 'items.food.MysteryMeat')).toBeCloseTo((7 / 8) * (1 / 6), 4);
  });

  it('宝箱怪第 24 层：生命、经验按层数算', () => {
    const mimic = row('Mimic');
    expect('byDepth' in mimic && mimic.byDepth?.at(-1)).toMatchObject({
      depth: 24,
      health: 108,
      experience: 11,
      damage: { min: 10, max: 27 },
    });
  });

  it('骷髅五分之一掉一件武器，投掷武器是一叠', () => {
    const own = data.drops.filter(({ source }) => source === 'actors.mobs.Skeleton');
    expect(own.reduce((sum, one) => sum + one.chance, 0)).toBeCloseTo(0.2, 4);
    expect(drop('Skeleton', 'items.weapon.melee.Quarterstaff')).toBe(
      drop('Skeleton', 'items.weapon.melee.Spear'),
    );
    expect(own.find(({ item }) => item === 'items.weapon.missiles.Shuriken')?.quantity).toEqual({
      min: 5,
      max: 14,
    });
  });

  it('血饮附魔不算抗性和免疫', () => {
    const listed = data.monsters.flatMap((one) => [...one.resistances, ...one.immunities]);
    expect(listed).not.toContain('items.weapon.enchantments.Leech');
  });

  it('任务中才有的掉落', () => {
    expect(drop('Rat', 'items.quest.DriedRose')).toBe(0.125);
    expect(drop('Golem', 'items.quest.DwarfToken')).toBe(1);
  });
});

describe('用固定种子核对试调用', () => {
  it('合出来的武器概率和照规则代码造很多次的比例相近', () => {
    openScene({ depth: 11 });
    Dungeon.potionOfStrength = ASSUMED_STRENGTH_POTIONS.skeleton;
    const runs = 20_000;
    let spears = 0;
    withRandom(seededRandom(7), () => {
      for (let i = 0; i < runs; i += 1) {
        let kept = Generator.randomWeapon();
        for (let j = 0; j < 2; j += 1) {
          const next = Generator.randomWeapon();
          if (next.level() < kept.level()) {
            kept = next;
          }
        }
        spears += idOfClass(kept.constructor) === 'items.weapon.melee.Spear' ? 1 : 0;
      }
    });
    expect((spears / runs) * 0.2).toBeCloseTo(drop('Skeleton', 'items.weapon.melee.Spear') ?? 0, 2);
  });

  it('术士暗影弹打中参照英雄的比例和页面上的相近', () => {
    const scene = openScene({ depth: 16, heroLevel: 16 });
    const mob = place(newMob('actors.mobs.Warlock'), scene.center + 4);
    let hits = 0;
    withRandom(seededRandom(3), () => {
      for (let i = 0; i < 20_000; i += 1) {
        hits += Char.hit(mob, scene.hero, true) ? 1 : 0;
      }
    });
    const warlock = row('Warlock');
    expect('zap' in warlock && warlock.zap?.hitsYou).toBeCloseTo(hits / 20_000, 2);
  });

  it('萨满的闪电不受护甲影响', () => {
    const { scene, mob } = placed('actors.mobs.Shaman', { depth: 6 }, 5);
    const target = putTarget(scene, 2);
    target.dr = () => 1000;
    mob.enemy = target;
    withRandom(seededRandom(5), () => {
      for (let i = 0; i < 50; i += 1) {
        mob.doAttack(target);
        settle(scene);
      }
    });
    expect(Math.min(...target.hits.map(({ amount }) => amount))).toBeGreaterThanOrEqual(2);
    expect(Math.max(...target.hits.map(({ amount }) => amount))).toBe(11);
  });

  it('怪物死的时候确实调用了页面直接试的掉落方法', () => {
    let dropped = 0;
    const random = seededRandom(9);
    for (let i = 0; i < 60; i += 1) {
      const { scene, mob } = placed('actors.mobs.Crab', {}, 3);
      withRandom(random, () => {
        mob.die(null);
      });
      dropped += scene.level.heaps.get(mob.pos) === null ? 0 : 1;
    }
    // 页面写六分之一左右。
    expect(dropped).toBeGreaterThan(3);
    expect(dropped).toBeLessThan(20);
  });
});

const monster = row;

describe('怪物页的总表', () => {
  openScene();
  setLanguage('en');
  const ctx = createContext({
    language: 'en',
    page: 'monsters',
    shared: { drops: data.drops, found: [], foundRuns: 0, buffSources: [] },
    category: 'monsters',
    drafts: new Map([['monsters', draft]]),
  });
  const html = String(render(data, ctx));
  const [top = ''] = /<details class="overview"[\s\S]*?<\/details>/.exec(html) ?? [];
  const text = (source: string): string =>
    plainText(
      trustedHtml(source.replaceAll(/<small>[\s\S]*?<\/small>/g, '').replaceAll(/\s+/g, ' ')),
    );
  const cellsOf = (row: string): string[] =>
    [...row.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map((cell) => text(cell[1] ?? ''));
  const rowsOf = (source: string): string[] =>
    [...source.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((row) => row[1] ?? '');
  const anchor = (one: MonsterRow): string => anchorOf(one.id).anchor;
  const row = (one: MonsterRow): string[] =>
    cellsOf(rowsOf(top).find((line) => line.includes(`href="#${anchor(one)}"`)) ?? '');
  const entry = (one: MonsterRow): string[][] => {
    const from = html.indexOf(`<section id="${anchor(one)}">`);
    return rowsOf(html.slice(from, html.indexOf('</section>', from))).map(cellsOf);
  };
  const order = [...top.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);

  it('每种怪一行，稀有变种紧跟常见种', () => {
    expect(order).toHaveLength(data.monsters.length);
    expect(new Set(order)).toEqual(new Set(data.monsters.map(anchor)));
    for (const one of data.monsters) {
      if (one.variantOf !== null) {
        expect(order.indexOf(anchor(one)) - 1).toBe(order.indexOf(anchorOf(one.variantOf).anchor));
      }
    }
  });

  it('常见种按最早出现的层排，没有固定出怪层的排在最后', () => {
    const firsts = order.flatMap((name) => {
      const one = data.monsters.find((other) => anchor(other) === name);
      return one === undefined || one.variantOf !== null
        ? []
        : [one.floors[0]?.depth ?? Number.POSITIVE_INFINITY];
    });
    expect(firsts).toEqual(firsts.toSorted((a, b) => a - b));
  });

  // 条目里的数值是两列的表：标签、数值。
  it('数值固定的怪，生命和近战伤害和条目里的一样', () => {
    // 变种条目里省掉了和常见种相同的行，只比常见种。
    for (const one of data.monsters.filter(
      (m) => m.byDepth === undefined && m.variantOf === null,
    )) {
      const fact = (label: string): string | undefined =>
        entry(one).find(([first]) => first === label)?.[1];
      const [, , health, damage] = row(one);
      expect(health).toBe(fact('Health'));
      expect(damage).toBe(fact('Melee damage') ?? fact('Damage') ?? '');
    }
  });

  it('随层数变的怪，生命是各层数值表里的最小到最大', () => {
    for (const one of data.monsters.filter((m) => m.byDepth !== undefined)) {
      const healths = one.byDepth?.map(({ health }) => health) ?? [];
      const [low, high] = [Math.min(...healths), Math.max(...healths)];
      expect(row(one)[2]).toBe(low === high ? `${low}` : `${low}–${high}`);
    }
  });

  it('层数写成段，只隔着首领层时连着', () => {
    const floors = (name: string): string | undefined => row(monster(name))[1];
    expect(floors('Gnoll')).toBe('2–4, 8');
    expect(floors('Swarm')).toBe('3–9');
  });
});
