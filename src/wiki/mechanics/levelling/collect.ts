// 升级页的数。英雄的部分试调用 Hero，经验的部分向每种怪物取，物品的部分对同一个对象反复强化。

import { Buff } from '@logic/actors/buffs/Buff';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Combo } from '@logic/actors/buffs/Combo';
import { Fury } from '@logic/actors/buffs/Fury';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import type { Hero } from '@logic/actors/hero/Hero';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { LeatherArmor } from '@logic/items/armor/LeatherArmor';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { ScaleArmor } from '@logic/items/armor/ScaleArmor';
import { Dewdrop } from '@logic/items/Dewdrop';
import { Gold } from '@logic/items/Gold';
import { PlantSeed } from '@logic/plants/Plant';
import { Item } from '@logic/items/Item';
import { RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { Wand } from '@logic/items/wands/Wand';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Glaive } from '@logic/items/weapon/melee/Glaive';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { Longsword } from '@logic/items/weapon/melee/Longsword';
import type { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Spear } from '@logic/items/weapon/melee/Spear';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { Terrain } from '@logic/levels/Terrain';
import { ANCHORS } from '../../core/anchors';
import { itemOf, objectOf } from '../../core/game';
import { firstDepth } from '../../core/hit-chance';
import { cellAt, putTarget, upgradeTo } from '../../core/measure';
import { openScene, place } from '../../core/scene';
import type { EntryId, Range } from '../../core/types';
import { chanceThat, walk } from '../../core/walk';

export const CLASSES: readonly HeroClass[] = ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS'];

/** 经验表列到几级。 */
export const TABLE_LEVELS = 30;

/** 术士回血按这几层列。 */
export const WARLOCK_DEPTHS: readonly number[] = [1, 6, 11, 16, 21];

const round = (value: number): number => Math.round(value * 10_000) / 10_000;

// 调用对象上不公开的方法。
function call(target: object, name: string, args: readonly unknown[] = []): unknown {
  const method: unknown = Reflect.get(target, name);
  if (typeof method !== 'function') {
    throw new TypeError(`没有叫 ${name} 的方法。`);
  }
  return Reflect.apply(method, target, args);
}

function statsAt(heroLevel: number): {
  need: number;
  health: number;
  attack: number;
  defense: number;
} {
  const { hero } = openScene({ heroLevel });
  return {
    need: hero.maxExp(),
    health: hero.HT,
    attack: hero.attackSkill(null),
    defense: hero.defenseSkill(hero),
  };
}

function heroTable() {
  const levels = [];
  let total = 0;
  for (let level = 1; level <= TABLE_LEVELS; level += 1) {
    const { need, health } = statsAt(level);
    levels.push({ level, need, total, health });
    total += need;
  }
  const first = statsAt(1);
  const second = statsAt(2);
  return {
    levels,
    startHealth: CLASSES.map((heroClass) => ({
      heroClass,
      health: openScene({ heroClass, equipped: true }).hero.HT,
    })),
    gain: {
      health: second.health - first.health,
      attack: second.attack - first.attack,
      defense: second.defense - first.defense,
    },
    start: { attack: first.attack, defense: first.defense },
    awareness: awarenessTable(),
  };
}

// 走路时发现身边暗门和陷阱的机会，只随职业是不是盗贼和等级变。列到不再增加的那一级为止。
function awarenessTable() {
  const at = (level: number, heroClass: HeroClass): number => {
    // 一级的数是开局时算的，以后每次升级重算。
    const scene = openScene({ heroClass, heroLevel: level, equipped: level === 1 });
    return round(scene.hero.awareness);
  };
  const rows: { level: number; rogue: number; other: number }[] = [];
  for (let level = 1; level <= TABLE_LEVELS; level += 1) {
    const row = { level, rogue: at(level, HeroClass.ROGUE), other: at(level, HeroClass.WARRIOR) };
    const last = rows.at(-1);
    if (last !== undefined && last.other === row.other && last.rogue === row.rogue) {
      break;
    }
    rows.push(row);
  }
  return rows;
}

export interface MobExperience {
  readonly id: EntryId;
  readonly experience: number;
  /** 英雄超过这一级以后不再给经验。 */
  readonly lastLevel: number;
}

function mobAt(id: EntryId, depth: number): Mob {
  openScene({ depth });
  const mob = objectOf(id);
  if (!(mob instanceof Mob)) {
    throw new TypeError(`${id} 不是怪物。`);
  }
  if (mob instanceof Mimic) {
    mob.adjustStats(depth);
  }
  return mob;
}

function experienceOf(id: EntryId, depth: number): MobExperience {
  const mob = mobAt(id, depth);
  Dungeon.hero.lvl = 1;
  const experience = mob.exp();
  let lastLevel = 0;
  for (let level = 1; level <= 99; level += 1) {
    Dungeon.hero.lvl = level;
    if (mob.exp() > 0) {
      lastLevel = level;
    }
  }
  return { id, experience, lastLevel };
}

function mobTable() {
  const ids = Object.entries(ANCHORS)
    .filter(([, [page]]) => page === 'monsters' || page === 'bosses')
    .map(([id]) => id)
    .filter((id) => id !== 'actors.mobs.Mimic');
  const found = ids.map((id) => experienceOf(id, firstDepth(id) ?? 1));
  return {
    gives: found
      .filter(({ experience }) => experience > 0)
      .toSorted((a, b) => a.lastLevel - b.lastLevel || a.experience - b.experience),
    none: found.filter(({ experience }) => experience === 0).map(({ id }) => id),
    mimic: WARLOCK_DEPTHS.map((depth) => ({ depth, ...experienceOf('actors.mobs.Mimic', depth) })),
  };
}

// 英雄超过怪物的最高等级几级以后，连掉落也没有了。用老鼠试。
function lootMargin(): number {
  const rat = experienceOf('actors.mobs.Rat', 1);
  let margin = 0;
  for (let over = 0; over <= 5; over += 1) {
    const scene = openScene();
    const mob = objectOf('actors.mobs.Rat');
    if (!(mob instanceof Mob)) {
      throw new TypeError('老鼠不是怪物。');
    }
    place(mob, cellAt(scene, 3));
    Reflect.set(mob, 'loot', new Gold());
    Reflect.set(mob, 'lootChance', 1);
    scene.hero.lvl = rat.lastLevel + over;
    // 经验先到手，不让这一下升级。
    scene.hero.exp = -1000;
    mob.die(null);
    if (scene.level.heaps.get(mob.pos) !== null) {
      margin = over;
    }
  }
  return margin;
}

function withHunger(hero: Hero, level: number): Hunger {
  const hunger = Buff.affect(hero, Hunger);
  hunger.satisfy(-level);
  return hunger;
}

function hungerLevel(hunger: Hunger): number {
  return Number(Reflect.get(hunger, 'level'));
}

// 每一下各开一个场面：两下之间要过时间，接着打同一个状态量不出后面几下的时限。
function gladiator() {
  const base = 100;
  return Array.from({ length: 8 }, (_, i) => {
    const scene = openScene();
    const combo = Buff.affect(scene.hero, Combo);
    combo.count = i;
    const bonus = combo.hit(putTarget(scene), base);
    return { hit: i + 1, bonus: bonus / base, window: round(combo.cooldown()) };
  });
}

function neighbours(count: number): number {
  const scene = openScene({ equipped: true });
  scene.hero.subClass = 'BERSERKER';
  const offsets = [
    [-1, -1],
    [0, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
  ] as const;
  const alone = scene.hero.attackDelay();
  for (const [dx, dy] of offsets.slice(0, count)) {
    const mob = objectOf('actors.mobs.Rat');
    if (!(mob instanceof Mob)) {
      throw new TypeError('老鼠不是怪物。');
    }
    place(mob, cellAt(scene, dx, dy));
  }
  return round(scene.hero.attackDelay() / alone);
}

function furyBonus(): number {
  const strongest = (furious: boolean): number => {
    const { hero } = openScene();
    hero.STRValue = 29;
    if (furious) {
      Buff.affect(hero, Fury);
    }
    return walk(
      () => hero,
      (who) => who.damageRoll(),
    ).outcomes.reduce((max, { value }) => Math.max(max, value), 0);
  };
  return round(strongest(true) / strongest(false) - 1);
}

function warlock() {
  return {
    heal: WARLOCK_DEPTHS.map((depth) => {
      const { hero } = openScene({ depth });
      hero.subClass = 'WARLOCK';
      withHunger(hero, 0);
      hero.HP = 1;
      hero.earnExp(1);
      return { depth, health: hero.HP - 1 };
    }),
    hunger: (() => {
      const { hero } = openScene();
      hero.subClass = 'WARLOCK';
      const hunger = withHunger(hero, 200);
      hero.earnExp(1);
      return 200 - hungerLevel(hunger);
    })(),
  };
}

function battlemage() {
  const hit = (charges: number): { extra: number; charges: number } => {
    const scene = openScene();
    const { hero } = scene;
    hero.subClass = 'BATTLEMAGE';
    const wand = new WandOfFirebolt();
    hero.belongings.weapon = wand;
    wand.curCharges = charges;
    const extra = hero.attackProc(putTarget(scene, 1), 10) - 10;
    return { extra, charges: wand.curCharges };
  };
  return { empty: hit(0), full: hit(new WandOfFirebolt().maxCharges) };
}

function assassin(damage: number): Range {
  const distribution = walk(
    () => {
      const scene = openScene();
      scene.hero.subClass = 'ASSASSIN';
      return { scene, target: putTarget(scene, 1) };
    },
    ({ scene, target }) => target.defenseProc(scene.hero, damage) - damage,
  );
  const values = distribution.outcomes.map(({ value }) => value);
  return { min: Math.min(...values), max: Math.max(...values) };
}

function sniper() {
  const scene = openScene();
  scene.hero.subClass = 'SNIPER';
  const target = putTarget(scene, 3);
  const dart = new Dart();
  const delay = (): number => Number(call(dart, 'throwDelay', [scene.hero, target]));
  const plain = delay();
  scene.hero.rangedWeapon = dart;
  scene.hero.attackProc(target, 1);
  const mark = scene.hero.buff(SnipersMark);
  const lasts = round((mark?.cooldown() ?? 0) / scene.hero.attackDelay());
  const marked = delay();
  return { markTime: lasts, throwTime: round(marked / plain) };
}

function freerunner() {
  const measure = (subClass: 'NONE' | 'FREERUNNER'): { speed: number; evasion: number } => {
    const { hero } = openScene({ heroClass: HeroClass.ROGUE, heroLevel: 20 });
    hero.subClass = subClass;
    withHunger(hero, 0);
    hero.curAction = new HeroActionMove(0);
    return { speed: hero.speed(), evasion: hero.defenseSkill(hero) };
  };
  const plain = measure('NONE');
  const runner = measure('FREERUNNER');
  return {
    speed: round(runner.speed / plain.speed - 1),
    evasion: round(runner.evasion / plain.evasion),
  };
}

function warden() {
  const scene = openScene();
  scene.hero.subClass = 'WARDEN';
  // 上限取得大，取整就几乎不影响比例。
  scene.hero.HT = 30_000;
  scene.level.set(scene.hero.pos, Terrain.HIGH_GRASS);
  HighGrass.trample(scene.level, scene.hero.pos, scene.hero);
  const bark = scene.hero.buff(Barkskin)?.level() ?? 0;
  const drops = (kind: abstract new () => Item): number =>
    round(
      chanceThat(
        walk(
          () => {
            const one = openScene();
            one.hero.subClass = 'WARDEN';
            const plant = objectOf('plants.Sorrowmoss');
            Reflect.set(plant, 'pos', one.center);
            return { one, plant };
          },
          ({ one, plant }) => {
            call(plant, 'wither');
            const heap = one.level.heaps.get(one.center);
            return heap !== null && heap.items.some((item) => item instanceof kind);
          },
          { maxBranches: 2000 },
        ),
        (found) => found,
      ),
    );
  return {
    bark: round(bark / scene.hero.HT),
    seed: drops(PlantSeed),
    dew: drops(Dewdrop),
  };
}

function subclasses() {
  return {
    gladiator: gladiator(),
    berserker: {
      fury: Fury.LEVEL,
      bonus: furyBonus(),
      delay: Array.from({ length: 9 }, (_, count) => ({ count, delay: neighbours(count) })),
    },
    warlock: warlock(),
    battlemage: battlemage(),
    assassin: { damage: 10, extra: assassin(10) },
    sniper: sniper(),
    freerunner: freerunner(),
    warden: warden(),
    tome: { turns: TomeOfMastery.TIME_TO_READ, depth: firstDepth('actors.mobs.Tengu') ?? 0 },
  };
}

export const MELEE: readonly (new () => MeleeWeapon)[] = [
  ShortSword,
  Spear,
  Sword,
  Longsword,
  Glaive,
];

export const ARMORS = [ClothArmor, LeatherArmor, MailArmor, ScaleArmor, PlateArmor] as const;

// 装备几页上不能强化的条目。投掷武器另外说，不列在这里。
function notUpgradable(): EntryId[] {
  openScene();
  return Object.entries(ANCHORS)
    .filter(([, [page]]) => ['weapons', 'armor', 'wands', 'rings'].includes(page))
    .map(([id]) => id)
    .filter((id) => !id.startsWith('items.weapon.missiles.'))
    .filter((id) => !itemOf(id).isUpgradable());
}

/** 强化一次各加多少。 */
function perUpgrade() {
  openScene();
  return {
    melee: MELEE.map((Weapon) => {
      const [a, b] = [new Weapon(), upgradeTo(new Weapon(), 1)];
      return {
        tier: Number(Reflect.get(a, 'tier')),
        min: b.min() - a.min(),
        max: b.max() - a.max(),
        strength: b.STR - a.STR,
      };
    }),
    armor: ARMORS.map((Armor) => {
      const [a, b] = [new Armor(), upgradeTo(new Armor(), 1)];
      return { tier: a.tier, block: b.DR() - a.DR(), strength: b.STR - a.STR };
    }),
    boomerang: (() => {
      const [a, b] = [new Boomerang(), upgradeTo(new Boomerang(), 1)];
      return { min: b.min() - a.min(), max: b.max() - a.max(), strength: b.STR - a.STR };
    })(),
    wand: (() => {
      const charges = Array.from({ length: 11 }, (_, level) => {
        const wand: Wand = upgradeTo(new WandOfFirebolt(), level);
        return wand.maxCharges;
      });
      return {
        charges: (charges[1] ?? 0) - (charges[0] ?? 0),
        mostCharges: Math.max(...charges),
      };
    })(),
    ring: {
      level:
        upgradeTo(new RingOfAccuracy(), 1).effectiveLevel() - new RingOfAccuracy().effectiveLevel(),
    },
    not: notUpgradable(),
  };
}

/** 能用几次才坏。null 是永远不坏。 */
export function usesToBreak(item: Item): number | null {
  for (let uses = 1; uses <= 2000; uses += 1) {
    item.use();
    if (item.isBroken()) {
      return uses;
    }
  }
  return null;
}

export const WEARING = {
  weapon: () => new ShortSword(),
  boomerang: () => new Boomerang(),
  armor: () => new ClothArmor(),
  wand: () => new WandOfFirebolt(),
  ring: () => new RingOfAccuracy(),
} as const;

// 从这一级起，再高能用的次数也不变。
function durabilityFloor(): number {
  openScene();
  const uses = (level: number): number | null => usesToBreak(upgradeTo(WEARING.weapon(), level));
  let level = 1;
  while (uses(level) !== uses(level + 1)) {
    level += 1;
  }
  return level;
}

function durability(floor: number) {
  openScene();
  return [1, 2, 3, 4, 5, floor].map((level) => ({
    level,
    weapon: usesToBreak(upgradeTo(WEARING.weapon(), level)),
    boomerang: usesToBreak(upgradeTo(WEARING.boomerang(), level)),
    armor: usesToBreak(upgradeTo(WEARING.armor(), level)),
    wand: usesToBreak(upgradeTo(WEARING.wand(), level)),
    ring: usesToBreak(upgradeTo(WEARING.ring(), level)),
  }));
}

/** 短剑重铸、合并法杖、分解魔弹法杖各花几回合。 */
function otherUpgradeTurns() {
  const spent = (act: (hero: Hero) => void): number => {
    const { hero } = openScene();
    Reflect.set(Item, 'curUser', hero);
    act(hero);
    return round(hero.cooldown());
  };
  return {
    reforge: spent(() => call(new ShortSword().upgradeBy(1), 'onSelect', [new Spear()])),
    merge: spent(() => call(new WandOfFirebolt(), 'mergeInto', [new WandOfFirebolt()])),
    disenchant: spent(() => call(WandOfMagicMissile, 'disenchantInto', [new WandOfFirebolt()])),
  };
}

// 强化一把带附魔的武器或一件带刻印的护甲时还保得住的机会。
function keepChance(kind: 'weapon' | 'armor', level: number): number {
  return chanceThat(
    walk(
      () => {
        openScene();
        if (kind === 'weapon') {
          const weapon = new ShortSword();
          if (level < 0) {
            weapon.degradeBy(-level);
          } else {
            weapon.upgradeBy(level);
          }
          weapon.enchant();
          return weapon;
        }
        const armor = new ClothArmor();
        if (level < 0) {
          armor.degradeBy(-level);
        } else {
          armor.upgradeBy(level);
        }
        armor.inscribe();
        return armor;
      },
      (item) => {
        item.upgrade();
        return 'isEnchanted' in item ? item.isEnchanted() : Reflect.get(item, 'glyph') !== null;
      },
    ),
    (kept) => kept,
  );
}

export const LOSS_LEVELS: readonly number[] = [-1, 0, 1, 2, 3, 4, 5];

export function collect() {
  const floor = durabilityFloor();
  return {
    hero: heroTable(),
    mobs: mobTable(),
    lootMargin: lootMargin(),
    subclasses: subclasses(),
    upgrade: perUpgrade(),
    durabilityFloor: floor,
    durability: durability(floor),
    turns: otherUpgradeTurns(),
    loss: LOSS_LEVELS.map((level) => ({
      level,
      weapon: round(1 - keepChance('weapon', level)),
      armor: round(1 - keepChance('armor', level)),
    })),
  };
}

export type Levelling = ReturnType<typeof collect>;
