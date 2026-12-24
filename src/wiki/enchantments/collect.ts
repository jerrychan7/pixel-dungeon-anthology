// 附魔和刻印的取数：对强化等级 0 到 10 试调用 proc，记下触发的概率和效果。
// 位移刻印、幸运附魔、不稳定附魔的分支走不完，用固定种子抽样。

import { enchantmentChances } from '@content/enchantments';
import { Poison as PoisonBuff } from '@logic/actors/buffs/Poison';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Fire } from '@logic/items/weapon/enchantments/Fire';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { objectOf } from '../core/game';
import { buffsOn, putTarget, type Target, UPGRADE_LEVELS, upgradeTo } from '../core/measure';
import { openScene, type Scene } from '../core/scene';
import type { BuffSource, EntryId, Range, TextRef } from '../core/types';
import { ChoiceRandom, withRandom } from '../core/random';
import { chanceThat, observe, sample, walk } from '../core/walk';
import {
  HIT,
  BIG_HEALTH,
  rounded,
  type EnchantmentKey,
  glowOf,
  shareOf,
  firstDrawChance,
  exactly,
  against,
} from './shared';
import { armorRows, classArmor, glyphData } from './glyphs';

export const EXAMPLE_HITS: readonly number[] = [10, HIT, 40];

const RUNS = { luck: 2000, instability: 1500 };

function enchantment(id: EnchantmentKey): Enchantment {
  const made = objectOf(id);
  if (!(made instanceof Enchantment)) {
    throw new TypeError(`${id} 不是附魔。`);
  }
  return made;
}

interface Duel {
  readonly scene: Scene;
  readonly weapon: ShortSword;
  readonly target: Target;
}

/** 拿着短剑的英雄和身边的靶子。 */
function duel(level: number): Duel {
  const scene = openScene();
  const weapon = upgradeTo(new ShortSword(), level);
  scene.hero.belongings.weapon = weapon;
  // 力量正好够用，伤害里没有多出力量的那一份。
  scene.hero.STRValue = weapon.STR;
  return { scene, weapon, target: putTarget(scene, 1) };
}

const strike = (id: EnchantmentKey, { scene, weapon, target }: Duel, damage: number): boolean =>
  enchantment(id).proc(weapon, scene.hero, target, damage);

// 附魔触发与否和场面无关，一个场面用到底。
function triggerChance(id: EnchantmentKey, level: number): number {
  const at = duel(level);
  return firstDrawChance(
    () => at,
    () => strike(id, at, HIT),
  );
}

/** 触发那一次里 Float 的两个参数。 */
function floatRange(id: EnchantmentKey, level: number): Range {
  const { calls } = observe(
    () => duel(level),
    (at) => strike(id, at, HIT),
    'max',
  );
  const [min, max] = calls.find(({ method }) => method === 'Float')?.args ?? [];
  if (min === undefined || max === undefined) {
    throw new Error(`${id} 没有取 Float。`);
  }
  return { min, max };
}

// 触发以后：伤害按第二次 Int(1, x) 的上限，一半的机会点着。
function fire(level: number) {
  const burning = observe(
    () => duel(level),
    (at) => {
      // 两次都取最大时 Int(2) 是 1，不点着；下面另取一次最小的那一支。
      strike('items.weapon.enchantments.Fire', at, HIT);
      return at.target.taken();
    },
    'max',
  );
  const upper = burning.calls.findLast(({ args }) => args.length === 2)?.args ?? [];
  const [min = 0, max = 0] = upper;
  const lit = observe(
    () => duel(level),
    (at) => {
      let calls = 0;
      const random = new ChoiceRandom((weights) => (++calls === 1 ? weights.length - 1 : 0));
      withRandom(random, () => strike('items.weapon.enchantments.Fire', at, HIT));
      return buffsOn(at.target)[0]?.turns ?? 0;
    },
  ).value;
  const chance = triggerChance('items.weapon.enchantments.Fire', level);
  return {
    level,
    chance,
    damage: { min, max: max - 1 },
    burnChance: chance / 2,
    burnTurns: lit,
  };
}

function poison(level: number) {
  const { value } = observe(
    () => duel(level),
    (at) => {
      strike('items.weapon.enchantments.Poison', at, HIT);
      const turns = buffsOn(at.target)[0]?.turns ?? 0;
      const buff = at.target.buff(PoisonBuff);
      while (buff !== null && at.target.buff(PoisonBuff) !== null) {
        buff.act();
      }
      return { turns, total: at.target.taken() };
    },
    'max',
  );
  return { level, chance: triggerChance('items.weapon.enchantments.Poison', level), ...value };
}

function leech(level: number) {
  const damage = BIG_HEALTH;
  const { calls } = observe(
    () => {
      const at = duel(level);
      at.scene.hero.HT = BIG_HEALTH * 2;
      at.scene.hero.HP = 1;
      return at;
    },
    (at) => strike('items.weapon.enchantments.Leech', at, damage),
    'max',
  );
  const max = calls.find(({ method }) => method === 'IntRange')?.args[1] ?? 0;
  return { level, healShare: max / damage };
}

function shockDamage(level: number, hit: number): Range {
  const result = walk(
    () => duel(level),
    (at) => {
      strike('items.weapon.enchantments.Shock', at, hit);
      return at.target.taken();
    },
  );
  const taken = result.outcomes.map(({ value }) => value).filter((n) => n > 0);
  return { min: Math.min(...taken), max: Math.max(...taken) };
}

function tempering(level: number) {
  const restored = observe(
    () => {
      const at = duel(level);
      at.weapon.use();
      at.weapon.use();
      return at;
    },
    (at) => {
      const before = at.weapon.durability();
      strike('items.weapon.enchantments.Tempering', at, HIT);
      return at.weapon.durability() - before;
    },
  ).value;
  return { level, chance: 1, restored };
}

function luck(level: number) {
  const at = duel(level);
  const result = sample(
    () => {
      at.target.hits.length = 0;
      at.target.HP = at.target.HT;
      return at;
    },
    () => {
      strike('items.weapon.enchantments.Luck', at, at.scene.hero.damageRoll());
      return at.target.taken();
    },
    { runs: RUNS.luck },
  );
  const chance = chanceThat(result, (n) => n > 0);
  const sum = result.outcomes.reduce((total, { value, p }) => total + value * p, 0);
  return { level, chance: rounded(chance), extra: chance === 0 ? 0 : Math.round(sum / chance) };
}

function instability(level: number) {
  const at = duel(level);
  at.scene.hero.HT = 30;
  const result = sample(
    () => {
      at.scene.hero.HP = 10;
      at.target.HP = at.target.HT;
      return at;
    },
    () => strike('items.weapon.enchantments.Instability', at, HIT),
    { runs: RUNS.instability },
  );
  return { level, chance: rounded(chanceThat(result, (hit) => hit)) };
}

function horror() {
  const at = duel(0);
  const onMob = observe(
    () => at,
    () => {
      strike('items.weapon.enchantments.Horror', at, HIT);
      return buffsOn(at.target);
    },
    'max',
  ).value;
  const onHero = observe(
    () => duel(0),
    ({ scene, weapon, target }) => {
      enchantment('items.weapon.enchantments.Horror').proc(weapon, target, scene.hero, HIT);
      return buffsOn(scene.hero);
    },
    'max',
  ).value;
  return { terrorTurns: onMob[0]?.turns ?? 0, vertigoTurns: onHero[0]?.turns ?? 0 };
}

function upgradeLoss(level: number): number {
  const result = walk(
    () => {
      openScene();
      return upgradeTo(new ShortSword(), level).enchantWith(new Fire());
    },
    (weapon) => weapon.upgrade().isEnchanted(),
  );
  return chanceThat(result, (kept) => !kept);
}

function foundEnchanted() {
  openScene();
  const options = { floatCuts: [0.4], maxBranches: 20_000 };
  const weapon = walk(
    () => new ShortSword(),
    (item) => item.random().isEnchanted(),
    options,
  );
  const armor = walk(
    () => new ClothArmor(),
    (item) => item.random().isInscribed(),
    options,
  );
  return { weapon: chanceThat(weapon, Boolean), armor: chanceThat(armor, Boolean) };
}

function priceFactor(): number {
  openScene();
  const plain = new ShortSword();
  const enchanted = new ShortSword().enchantWith(new Fire());
  return enchanted.price() / plain.price();
}

const ref = (key: string, params: TextRef['params'] = {}): TextRef => ({
  draft: 'enchantments',
  key,
  params,
});

function source(
  buff: EntryId,
  from: EntryId,
  condition: string | null,
  levels: readonly { level: number; chance: number; turns: Range | null; strength?: number }[],
): BuffSource {
  const rows = levels.map(({ level, chance, turns, strength }) => ({
    level,
    chance,
    turns,
    strength: strength === undefined ? null : { min: strength, max: strength },
  }));
  const [first] = rows;
  if (first === undefined) {
    throw new Error(`${from} 没有按等级的数据。`);
  }
  const same = rows.every(
    (row) =>
      JSON.stringify([row.chance, row.turns, row.strength]) ===
      JSON.stringify([first.chance, first.turns, first.strength]),
  );
  return {
    buff,
    from,
    turns: first.turns,
    chance: first.chance,
    sampled: false,
    condition: condition === null ? null : ref(condition),
    strength: first.strength,
    byLevel: same ? null : rows,
  };
}

/** 每个附魔都有的：随机时的比例、发光颜色、哪些怪物挡得住。 */
function enchantmentHead(id: EnchantmentKey) {
  openScene();
  return {
    share: shareOf(enchantmentChances, id),
    glow: glowOf(enchantment(id)),
    ...against(id),
  };
}

const chances = (id: EnchantmentKey) =>
  UPGRADE_LEVELS.map((level) => ({ level, chance: triggerChance(id, level) }));

function enchantmentData() {
  const slow = 'items.weapon.enchantments.Slowness';
  const paralysis = 'items.weapon.enchantments.Paralysis';
  const unstable = 'items.weapon.enchantments.Instability';
  const timed = (id: EnchantmentKey) =>
    chances(id).map((row) => ({ ...row, turns: floatRange(id, row.level) }));
  return {
    'items.weapon.enchantments.Fire': {
      ...enchantmentHead('items.weapon.enchantments.Fire'),
      levels: UPGRADE_LEVELS.map(fire),
    },
    'items.weapon.enchantments.Poison': {
      ...enchantmentHead('items.weapon.enchantments.Poison'),
      levels: UPGRADE_LEVELS.map(poison),
    },
    'items.weapon.enchantments.Death': {
      ...enchantmentHead('items.weapon.enchantments.Death'),
      levels: chances('items.weapon.enchantments.Death'),
    },
    'items.weapon.enchantments.Paralysis': {
      ...enchantmentHead(paralysis),
      levels: timed(paralysis),
    },
    'items.weapon.enchantments.Leech': {
      ...enchantmentHead('items.weapon.enchantments.Leech'),
      levels: UPGRADE_LEVELS.map(leech),
    },
    'items.weapon.enchantments.Slowness': { ...enchantmentHead(slow), levels: timed(slow) },
    'items.weapon.enchantments.Shock': {
      ...enchantmentHead('items.weapon.enchantments.Shock'),
      levels: chances('items.weapon.enchantments.Shock'),
      examples: EXAMPLE_HITS.map((hit) => ({ hit, damage: shockDamage(0, hit) })),
    },
    'items.weapon.enchantments.Instability': {
      ...enchantmentHead(unstable),
      levels: UPGRADE_LEVELS.map(instability),
      picks: enchantmentChances
        .filter(({ id }) => id !== unstable)
        .map(({ id }) => ({ pick: id, share: shareOf(enchantmentChances, id, unstable) })),
    },
    'items.weapon.enchantments.Horror': {
      ...enchantmentHead('items.weapon.enchantments.Horror'),
      levels: chances('items.weapon.enchantments.Horror'),
      ...horror(),
    },
    'items.weapon.enchantments.Luck': {
      ...enchantmentHead('items.weapon.enchantments.Luck'),
      levels: UPGRADE_LEVELS.map(luck),
    },
    'items.weapon.enchantments.Tempering': {
      ...enchantmentHead('items.weapon.enchantments.Tempering'),
      levels: UPGRADE_LEVELS.map(tempering),
    },
  } satisfies Record<EnchantmentKey, unknown>;
}

function statusSources(
  weapons: ReturnType<typeof enchantmentData>,
  armor: ReturnType<typeof glyphData>,
): BuffSource[] {
  const fireRows = weapons['items.weapon.enchantments.Fire'].levels;
  const horrorData = weapons['items.weapon.enchantments.Horror'];
  const affection = armor['items.armor.glyphs.Affection'];
  const anti = armor['items.armor.glyphs.AntiEntropy'];
  const entangleRows = armor['items.armor.glyphs.Entanglement'].levels;
  const at = <T extends { level: number; chance: number }>(
    rows: readonly T[],
    turns: (row: T) => Range | null,
    scale = 1,
  ) => rows.map((row) => ({ level: row.level, chance: row.chance * scale, turns: turns(row) }));

  return [
    source(
      'actors.buffs.Burning',
      'items.weapon.enchantments.Fire',
      null,
      fireRows.map((row) => ({
        level: row.level,
        chance: row.burnChance,
        turns: exactly(row.burnTurns),
      })),
    ),
    source(
      'actors.buffs.Poison',
      'items.weapon.enchantments.Poison',
      null,
      at(weapons['items.weapon.enchantments.Poison'].levels, (row) => exactly(row.turns)),
    ),
    source(
      'actors.buffs.Paralysis',
      'items.weapon.enchantments.Paralysis',
      null,
      at(weapons['items.weapon.enchantments.Paralysis'].levels, (row) => row.turns),
    ),
    source(
      'actors.buffs.Slow',
      'items.weapon.enchantments.Slowness',
      null,
      at(weapons['items.weapon.enchantments.Slowness'].levels, (row) => row.turns),
    ),
    source(
      'actors.buffs.Terror',
      'items.weapon.enchantments.Horror',
      null,
      at(horrorData.levels, () => exactly(horrorData.terrorTurns)),
    ),
    source(
      'actors.buffs.Vertigo',
      'items.weapon.enchantments.Horror',
      'whenHeroHit',
      at(horrorData.levels, () => exactly(horrorData.vertigoTurns)),
    ),
    source(
      'actors.buffs.Charm',
      'items.armor.glyphs.Affection',
      'onAttacker',
      at(affection.levels, () => affection.charm.attacker),
    ),
    source(
      'actors.buffs.Charm',
      'items.armor.glyphs.Affection',
      'onWearer',
      at(affection.levels, () => affection.charm.wearer),
    ),
    source(
      'actors.buffs.Frost',
      'items.armor.glyphs.AntiEntropy',
      'onAttacker',
      at(anti.levels, () => anti.freeze),
    ),
    source(
      'actors.buffs.Burning',
      'items.armor.glyphs.AntiEntropy',
      'onWearer',
      at(anti.levels, () => exactly(anti.burnTurns)),
    ),
    source(
      'actors.buffs.Roots',
      'items.armor.glyphs.Entanglement',
      'onWearer',
      at(entangleRows, (row) => exactly(row.rootTurns)),
    ),
    source(
      'plants.Earthroot.Armor',
      'items.armor.glyphs.Entanglement',
      'onWearer',
      entangleRows.map(({ level, chance, shield }) => ({
        level,
        chance,
        turns: null,
        strength: shield,
      })),
    ),
    source(
      'items.armor.glyphs.Viscosity.DeferedDamage',
      'items.armor.glyphs.Viscosity',
      'onWearer',
      at(armor['items.armor.glyphs.Viscosity'].levels, () => null),
    ),
  ];
}

export function collect() {
  const enchantmentEntries = enchantmentData();
  const glyphEntries = glyphData();
  return {
    enchantments: enchantmentEntries,
    glyphs: glyphEntries,
    armors: armorRows(),
    classArmor: classArmor(),
    upgradeLoss: UPGRADE_LEVELS.map((level) => ({ level, chance: upgradeLoss(level) })),
    found: foundEnchanted(),
    priceFactor: priceFactor(),
    buffSources: statusSources(enchantmentEntries, glyphEntries),
  };
}
