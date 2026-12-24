// 覆盖：[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#info)、[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#info)、[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#toString,name)、[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#info,toString,name)、[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#info,toString,name)、[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#info,toString,name,desc)。

// 武器、护甲、法杖、戒指的说明原来是半句拼起来的。这里把各种组合的英文输出记成快照。

import type { ItemWorld } from '@logic/testing/item-world';
import type { Item } from '@logic/items/Item';
import { beforeEach, expect, test, vi } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Affection } from '@logic/items/armor/glyphs/Affection';
import { AntiEntropy } from '@logic/items/armor/glyphs/AntiEntropy';
import { AutoRepair } from '@logic/items/armor/glyphs/AutoRepair';
import { Bounce } from '@logic/items/armor/glyphs/Bounce';
import { Displacement } from '@logic/items/armor/glyphs/Displacement';
import { Entanglement } from '@logic/items/armor/glyphs/Entanglement';
import { Metabolism } from '@logic/items/armor/glyphs/Metabolism';
import { Multiplicity } from '@logic/items/armor/glyphs/Multiplicity';
import { Potential } from '@logic/items/armor/glyphs/Potential';
import { Stench } from '@logic/items/armor/glyphs/Stench';
import { Viscosity } from '@logic/items/armor/glyphs/Viscosity';
import { RingOfMending } from '@logic/items/rings/RingOfMending';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Fire } from '@logic/items/weapon/enchantments/Fire';
import { Horror } from '@logic/items/weapon/enchantments/Horror';
import { Instability } from '@logic/items/weapon/enchantments/Instability';
import { Leech } from '@logic/items/weapon/enchantments/Leech';
import { Luck } from '@logic/items/weapon/enchantments/Luck';
import { Paralysis } from '@logic/items/weapon/enchantments/Paralysis';
import { Poison } from '@logic/items/weapon/enchantments/Poison';
import { Shock } from '@logic/items/weapon/enchantments/Shock';
import { Slowness } from '@logic/items/weapon/enchantments/Slowness';
import { Tempering } from '@logic/items/weapon/enchantments/Tempering';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { WeaponImbue } from '@logic/items/weapon/Weapon';
import { newItemWorld } from '@logic/testing/item-world';

let world: ItemWorld;

beforeEach(() => {
  world = newItemWorld();
});

function strength(value: number): void {
  vi.spyOn(world.hero, 'STR').mockReturnValue(value);
}

function breakDown(item: Item): void {
  for (let i = 0; i < 5000 && !item.isBroken(); i += 1) {
    item.use();
  }
  expect(item.isBroken()).toBe(true);
}

/** 鉴定到哪一步、升没升级、坏没坏的几种状态。 */
const STATES = {
  unknown: (): void => {},
  plain: (item: Item): void => {
    item.identify();
  },
  upgraded: (item: Item): void => {
    item.identify().upgrade();
  },
  broken: (item: Item): void => {
    // 戒指要到 2 级才会坏。
    item.identify().upgrade().upgrade();
    breakDown(item);
  },
  degraded: (item: Item): void => {
    item.identify().degrade();
  },
  hiddenUpgrade: (item: Item): void => {
    item.upgrade();
    item.cursedKnown = false;
  },
};

const PLACES = ['floor', 'backpack', 'equipped', 'equippedCursed', 'knownCursed'] as const;

function place(item: Item, where: (typeof PLACES)[number], equip: () => void): void {
  if (where === 'knownCursed') {
    item.cursed = item.cursedKnown = true;
    return;
  }
  if (where === 'floor') {
    return;
  }
  if (where === 'backpack') {
    world.hero.belongings.backpack.items.push(item);
    return;
  }
  equip();
  if (where === 'equippedCursed') {
    item.cursed = item.cursedKnown = true;
  }
}

test('近战武器：鉴定状态、放在哪里、力量够不够', () => {
  const texts: Record<string, string> = {};
  for (const [state, prepare] of Object.entries(STATES)) {
    for (const where of PLACES) {
      for (const str of [8, 14, 20]) {
        const sword = new Sword();
        prepare(sword);
        place(sword, where, () => {
          world.hero.belongings.weapon = sword;
          world.hero.belongings.backpack.items.push(sword);
        });
        strength(str);
        texts[`${state} ${where} str${str}`] = `${sword.toString()} | ${sword.info()}`;
        world = newItemWorld();
      }
    }
  }
  expect(texts).toMatchSnapshot();
});

test('近战武器：命中、速度、磨制、附魔', () => {
  const texts: Record<string, string> = {};
  for (const acu of [0.8, 1, 1.2]) {
    for (const dly of [0.5, 1, 1.5]) {
      for (const imbue of WeaponImbue.values) {
        const sword = new Sword();
        Object.assign(sword, { ACU: acu, DLY: dly, imbue });
        texts[`acu${acu} dly${dly} ${imbue}`] = sword.info();
      }
    }
  }
  const enchanted = new Sword();
  enchanted.enchantWith(new Fire());
  texts['enchanted'] = enchanted.info();
  expect(texts).toMatchSnapshot();
});

test('附魔和刻印给名字加的字', () => {
  const names: string[] = [];
  for (const Kind of [
    Death,
    Fire,
    Horror,
    Instability,
    Leech,
    Luck,
    Paralysis,
    Poison,
    Shock,
    Slowness,
    Tempering,
  ]) {
    const sword = new Sword();
    sword.enchantWith(new Kind());
    sword.identify().upgrade();
    names.push(sword.name(), sword.toString());
  }
  for (const Kind of [
    Affection,
    AntiEntropy,
    AutoRepair,
    Bounce,
    Displacement,
    Entanglement,
    Metabolism,
    Multiplicity,
    Potential,
    Stench,
    Viscosity,
  ]) {
    const armor = new ClothArmor();
    armor.inscribeWith(new Kind());
    armor.identify().upgrade();
    names.push(armor.name(), armor.toString());
  }
  expect(names).toMatchSnapshot();
});

test('投掷武器', () => {
  const texts: Record<string, string> = {};
  for (const where of ['floor', 'backpack', 'equipped'] as const) {
    for (const str of [8, 10, 20]) {
      const dart = new Dart();
      place(dart, where, () => {
        world.hero.belongings.weapon = dart;
        world.hero.belongings.backpack.items.push(dart);
      });
      strength(str);
      texts[`${where} str${str}`] = `${dart.toString()} | ${dart.info()}`;
      world = newItemWorld();
    }
  }
  expect(texts).toMatchSnapshot();
});

test('护甲', () => {
  const texts: Record<string, string> = {};
  for (const [state, prepare] of Object.entries(STATES)) {
    for (const where of PLACES) {
      for (const str of [5, 20]) {
        const armor = new ClothArmor();
        prepare(armor);
        place(armor, where, () => {
          world.hero.belongings.armor = armor;
        });
        strength(str);
        texts[`${state} ${where} str${str}`] = `${armor.toString()} | ${armor.info()}`;
        world = newItemWorld();
      }
    }
  }
  const inscribed = new ClothArmor();
  inscribed.inscribeWith(new Bounce());
  texts['inscribed'] = inscribed.info();
  expect(texts).toMatchSnapshot();
});

test('法杖', () => {
  const texts: string[] = [];
  for (const Kind of [WandOfPoison, WandOfMagicMissile]) {
    for (const heroClass of [HeroClass.MAGE, HeroClass.WARRIOR]) {
      for (const prepare of Object.values(STATES)) {
        world.hero.heroClass = heroClass;
        const wand = new Kind();
        prepare(wand);
        texts.push(`${wand.name()} | ${wand.toString()} | ${wand.info()}`);
        wand.setKnown();
        texts.push(`${wand.name()} | ${wand.toString()} | ${wand.info()}`);
        world = newItemWorld();
      }
    }
  }
  expect(texts).toMatchSnapshot();
});

test('戒指', () => {
  const texts: string[] = [];
  for (const known of [false, true]) {
    for (const [state, prepare] of Object.entries(STATES)) {
      for (const where of PLACES) {
        const ring = new RingOfMending();
        if (known) {
          ring.setKnown();
        }
        prepare(ring);
        place(ring, where, () => {
          world.hero.belongings.ring1 = ring;
        });
        texts.push(`${state} ${where}: ${ring.name()} | ${ring.toString()} | ${ring.info()}`);
        world = newItemWorld();
      }
    }
  }
  expect(texts).toMatchSnapshot();
});
