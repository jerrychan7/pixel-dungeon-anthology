// 升级页的数。英雄的部分试调用 Hero，经验的部分向每种怪物取，物品的部分对同一个对象反复强化。

import type { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { LeatherArmor } from '@logic/items/armor/LeatherArmor';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { ScaleArmor } from '@logic/items/armor/ScaleArmor';
import { Gold } from '@logic/items/Gold';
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
import { ANCHORS } from '../../core/anchors';
import { itemOf, objectOf } from '../../core/game';
import { firstDepth } from '../../core/hit-chance';
import { cellAt, upgradeTo } from '../../core/measure';
import { openScene, place } from '../../core/scene';
import type { EntryId } from '../../core/types';
import { chanceThat, walk } from '../../core/walk';

export const CLASSES: readonly HeroClass[] = ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS'];

/** 经验表列到几级。 */
export const TABLE_LEVELS = 30;

/** 宝箱怪的表按这几层列。 */
export const MIMIC_DEPTHS: readonly number[] = [1, 6, 11, 16, 21];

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
    // 多留几位：按四位取整以后，页面再取一位小数会差零点一。
    return Math.round(scene.hero.awareness * 1_000_000) / 1_000_000;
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
    mimic: MIMIC_DEPTHS.map((depth) => ({ depth, ...experienceOf('actors.mobs.Mimic', depth) })),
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
    tome: { turns: TomeOfMastery.TIME_TO_READ, depth: firstDepth('actors.mobs.Tengu') ?? 0 },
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
