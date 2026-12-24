// 普通怪物的取数。一种怪一行；数值随层数变的另外按层列出。

import { mobChances, mobVariants } from '@content/Bestiary';
import { ANCHORS } from '../core/anchors';
import { firstDepth, hitChance, referenceScene } from '../core/hit-chance';
import { cellAt } from '../core/measure';
import { place } from '../core/scene';
import type { BuffSource, Drop, Range, TextRef } from '../core/types';
import { bounds } from '../core/walk';
import {
  arm,
  ASSUMED_STRENGTH_POTIONS,
  type Loot,
  lootByGeneration,
  lootOf,
  newWeapon,
  roseLoot,
  statueWeapons,
  tokenLoot,
  skeletonLoot,
} from './drops';
import { type Floor, floorsOf, REGULAR_DEPTHS, variantChance } from './floors';
import { newMob, placed, round, setUp } from './probe';
import {
  disarm,
  enraged,
  explosion,
  frostDamage,
  goldStolen,
  goldWhenHit,
  inflicted,
  mimicChestDepth,
  blink,
  burnTurns,
  ranged,
  type Inflicted,
  type Ranged,
  regeneration,
  shadowBoltWeakness,
  splash,
  splitsInto,
} from './special';
import { attackTime, basics, hitRates, maxLevel, meleeDamage } from './stats';

// 页面上的次序和锚点表一致。
export const MONSTERS: readonly string[] = Object.entries(ANCHORS)
  .filter(([, [page]]) => page === 'monsters')
  .map(([id]) => id);

// 鼠王房在第一个首领那一层。
const KING_DEPTH = Number(
  Object.entries(mobChances).find(([, list]) =>
    list.some(({ id }) => id === 'actors.mobs.Goo'),
  )?.[0],
);

// 占比不到这个数的层不拿来当对照。
const COMMON_SHARE = 0.05;

// 数值随层数变的怪物，和它们会出现的层。
const BY_DEPTH: Readonly<Record<string, readonly number[]>> = {
  // 幽灵的任务只在第 2 到 4 层出现（Ghost.spawn），化身和任务同层。
  'actors.mobs.CursePersonification': [2, 3, 4],
  // 宝库里的那只在第 1 层也有；首领层里只有鼠王房那一层有。
  'actors.mobs.Mimic': [...REGULAR_DEPTHS, KING_DEPTH].toSorted((a, b) => a - b),
  'actors.mobs.Statue': REGULAR_DEPTHS,
  'actors.mobs.Piranha': REGULAR_DEPTHS,
  'actors.mobs.Wraith': REGULAR_DEPTHS,
};

// 腐臭老鼠不在出怪表里。
const QUEST_DEPTHS = [2, 3, 4];

const variantOf = (id: string): string | null =>
  Object.entries(mobVariants).find(([, variant]) => variant === id)?.[0] ?? null;

// 雕像拿着不同武器时打中对照英雄的概率的最小和最大值。
function statueRow(depth: number, weapons: readonly Loot[]) {
  const scene = referenceScene(depth);
  const mob = newMob('actors.mobs.Statue');
  setUp(mob);
  place(mob, cellAt(scene, 1));
  const rates = weapons.map(({ item }) => {
    arm(mob, newWeapon(item));
    return round(hitChance(mob.attackSkill(scene.hero), scene.hero.defenseSkill(mob)));
  });
  return { min: Math.min(...rates), max: Math.max(...rates) };
}

/** 雕像拿着每种没强化过的武器时的数值。 */
function statueArms(weapons: readonly Loot[]) {
  return weapons.map(({ item, chance }) => {
    const prepare = () => {
      const both = placed('actors.mobs.Statue', { depth: 11 });
      const weapon = newWeapon(item);
      arm(both.mob, weapon);
      return { ...both, weapon };
    };
    const { mob, scene, weapon } = prepare();
    mob.doAttack(scene.hero);
    return {
      weapon: item,
      chance,
      damage: bounds(prepare, (both) => both.mob.damageRoll()),
      attackTime: round(mob.cooldown()),
      accuracy: round(weapon.ACU),
    };
  });
}

function byDepth(id: string, depths: readonly number[], weapons: readonly Loot[]) {
  return depths.map((depth) => {
    const { health, armor, experience } = basics(id, depth);
    const statue = id === 'actors.mobs.Statue';
    const rates = hitRates(id, depth);
    return {
      depth,
      health,
      armor,
      experience,
      damage: statue ? null : meleeDamage(id, depth),
      // 雕像的命中值随手里的武器变。
      hitsYou: statue ? statueRow(depth, weapons) : { min: rates.hitsYou, max: rates.hitsYou },
      youHit: rates.youHit,
    };
  });
}

type Extra = (id: string, depth: number) => object;

const attacks: Extra = (id, depth) => ({ inflicts: inflicted(id, depth) });
const thief: Extra = (id, depth) => ({ ...attacks(id, depth), gold: goldWhenHit(id, depth) });
const zaps: Extra = (id, depth) => ({ zap: ranged(id, depth) });
const brutes: Extra = (id, depth) => ({ enraged: enraged(id, depth) });

// 每种怪除了共有的数值以外还要试什么。
const EXTRAS: Readonly<Record<string, Extra>> = {
  Albino: attacks,
  Spinner: attacks,
  Succubus: (id, depth) => ({ ...attacks(id, depth), blink: blink(id, depth) }),
  Scorpio: attacks,
  Thief: thief,
  Bandit: thief,
  Elemental: (id, depth) => ({
    ...attacks(id, depth),
    frostDamage: frostDamage(id, depth),
    burnTurns: burnTurns(),
  }),
  Acidic: (id, depth) => ({ ...attacks(id, depth), splash: splash(id, depth) }),
  Senior: (id, depth) => ({ ...attacks(id, depth), disarm: disarm(id, depth) }),
  Monk: (id, depth) => ({ disarm: disarm(id, depth) }),
  Shaman: zaps,
  Eye: zaps,
  Warlock: (id, depth) => ({ ...zaps(id, depth), inflicts: [shadowBoltWeakness(depth)] }),
  Brute: brutes,
  Shielded: brutes,
  Skeleton: (id, depth) => ({ explosion: explosion(id, depth) }),
  Swarm: (id, depth) => ({
    splits: splitsInto(id, depth),
    byGeneration: lootByGeneration(id, depth),
  }),
  Mimic: (id, depth) => ({ stolenGold: goldStolen(id, depth) }),
  CursePersonification: (id, depth) => ({ regeneration: regeneration(id, depth) }),
};

interface Extras {
  readonly inflicts?: readonly Inflicted[];
  readonly gold?: number;
  readonly blink?: ReturnType<typeof blink>;
  readonly burnTurns?: number;
  readonly zap?: Ranged;
  readonly enraged?: ReturnType<typeof enraged>;
  readonly frostDamage?: Range;
  readonly splash?: Range;
  readonly disarm?: number;
  readonly explosion?: Range;
  readonly splits?: number;
  readonly byGeneration?: ReturnType<typeof lootByGeneration>;
  readonly stolenGold?: ReturnType<typeof goldStolen>;
  readonly regeneration?: number;
}

function extras(id: string, depth: number): Extras {
  return EXTRAS[id.replace('actors.mobs.', '')]?.(id, depth) ?? {};
}

function lootFor(id: string, depths: readonly number[], weapons: readonly Loot[]): Loot[] {
  switch (id) {
    case 'actors.mobs.Skeleton':
      return skeletonLoot(id, Math.min(...depths));
    case 'actors.mobs.Statue':
      return [...weapons];
    // 掉的是身上原有的东西，和种类无关。
    case 'actors.mobs.Mimic':
    case 'actors.mobs.CursePersonification':
      return [];
    default:
      return lootOf(id, depths);
  }
}

interface Optional extends Extras {
  readonly byDepth?: ReturnType<typeof byDepth>;
  readonly weapons?: ReturnType<typeof statueArms>;
  readonly hitsYou?: number;
  readonly youHit?: number;
}

// 命中率对照第一个常见的层；稀有变种跟它的常见种。没有固定层数的怪物 firstDepth 返回 null。
function comparedDepth(
  floors: readonly Floor[] | undefined,
  id: string,
  depths: readonly number[],
): number {
  const usual = floors?.find(({ chance }) => chance >= COMMON_SHARE);
  return usual?.depth ?? firstDepth(id) ?? Math.min(...depths);
}

function row(id: string, floors: ReturnType<typeof floorsOf>, weapons: readonly Loot[]) {
  const common = variantOf(id);
  const own = floors.get(id) ?? [];
  const table = BY_DEPTH[id];
  const depths = table ?? (own.length > 0 ? own.map(({ depth }) => depth) : QUEST_DEPTHS);
  const depth = comparedDepth(floors.get(common ?? id), id, depths);
  const stats = basics(id, depth);
  const [firstFloor] = own;
  const optional: Optional = {
    ...(table === undefined ? hitRates(id, depth, id === 'actors.mobs.Eye') : {}),
    ...(table === undefined ? {} : { byDepth: byDepth(id, table, weapons) }),
    ...(id === 'actors.mobs.Statue' ? { weapons: statueArms(weapons) } : {}),
    ...extras(id, depth),
  };
  return {
    ...optional,
    id,
    ...stats,
    damage: meleeDamage(id, depth),
    attackTime: id === 'actors.mobs.Statue' ? null : attackTime(id, depth),
    maxLevel: maxLevel(id),
    reference: table === undefined ? depth : null,
    floors: own,
    variantOf: common,
    variantChance:
      common === null || firstFloor === undefined
        ? null
        : variantChance(common, id, firstFloor.depth),
    loot: lootFor(id, depths, weapons),
  };
}

export type MonsterRow = ReturnType<typeof row>;

// 掉落受英雄等级限制的怪。雕像、食人鱼、腐臭老鼠的掉落写在 die 里，不受限制。
const UNLIMITED: ReadonlySet<string> = new Set([
  'actors.mobs.Statue',
  'actors.mobs.Piranha',
  'actors.mobs.FetidRat',
]);

const STRENGTH = { entry: 'items.potions.PotionOfStrength' };

const say = (key: string, params?: TextRef['params']): TextRef => ({
  draft: 'monsters',
  key,
  ...(params === undefined ? {} : { params }),
});

function dropsOf(monster: MonsterRow): Drop[] {
  const condition = (): TextRef | null => {
    if (monster.id === 'actors.mobs.Skeleton') {
      return say('ifSkeletonWeapon', {
        count: ASSUMED_STRENGTH_POTIONS.skeleton,
        potion: STRENGTH,
        level: monster.maxLevel + 2,
      });
    }
    if (monster.id === 'actors.mobs.Statue') {
      return say('ifStatueWeapon', {
        count: ASSUMED_STRENGTH_POTIONS.statue,
        potion: STRENGTH,
      });
    }
    if (monster.id === 'actors.mobs.FetidRat') {
      return say('ifSkull', {
        ghost: { entry: 'actors.mobs.npcs.Ghost' },
        skull: { entry: 'items.quest.RatSkull' },
      });
    }
    return UNLIMITED.has(monster.id) ? null : say('ifLevel', { level: monster.maxLevel + 2 });
  };
  const make = (loot: Loot, when: TextRef | null): Drop => ({
    source: monster.id,
    item: loot.item,
    how: 'kill',
    chance: loot.chance,
    sampled: loot.sampled,
    viaCategory:
      monster.id === 'actors.mobs.Skeleton' || monster.id === 'actors.mobs.Statue'
        ? 'WEAPON'
        : monster.id === 'actors.mobs.Shaman'
          ? 'SCROLL'
          : monster.id === 'actors.mobs.Warlock'
            ? 'POTION'
            : null,
    quantity: loot.quantity,
    condition: when,
  });
  return monster.loot.map((loot) => make(loot, condition()));
}

// 任务进行中才有的掉落。
function questDrops(): Drop[] {
  const drop = (source: string, loot: Loot, condition: TextRef): Drop => ({
    source,
    item: loot.item,
    how: 'kill',
    chance: loot.chance,
    sampled: false,
    viaCategory: null,
    quantity: null,
    condition,
  });
  const ghost = { entry: 'actors.mobs.npcs.Ghost' };
  const withRose = say('ifRose', { ghost, rose: { entry: 'items.quest.DriedRose' } });
  const withImp = say('ifImp', { imp: { entry: 'actors.mobs.npcs.Imp' } });
  const found = roseLoot();
  const rose = ['Rat', 'Albino', 'Gnoll', 'Crab'].flatMap((name) =>
    found.map((loot) => drop(`actors.mobs.${name}`, loot, withRose)),
  );
  const tokens = [
    ['actors.mobs.Golem', false] as const,
    ['actors.mobs.Monk', true] as const,
    ['actors.mobs.Senior', true] as const,
  ].flatMap(([source, alternative]) =>
    tokenLoot(source, alternative).map((loot) => drop(source, loot, withImp)),
  );
  return [...rose, ...tokens];
}

function buffSources(monsters: readonly MonsterRow[]): BuffSource[] {
  return monsters.flatMap((monster) =>
    (monster.inflicts ?? []).map((one) => ({
      buff: one.buff,
      from: monster.id,
      turns: one.turns,
      chance: one.chance,
      sampled: false,
      condition: say('onHit'),
      strength: null,
      byLevel: null,
    })),
  );
}

export function collect() {
  const floors = floorsOf();
  const statue = statueWeapons();
  const monsters = MONSTERS.map((id) => row(id, floors, statue.loot));
  return {
    statueUpgraded: statue.upgraded,
    mimicFloors: { chests: mimicChestDepth(), king: KING_DEPTH },
    monsters,
    drops: [...monsters.flatMap(dropsOf), ...questDrops()],
    buffSources: buffSources(monsters),
  };
}

export type Data = ReturnType<typeof collect>;
