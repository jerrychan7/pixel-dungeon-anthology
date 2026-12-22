// 对应 [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#HeroClass,WARRIOR,MAGE,ROGUE,HUNTRESS,title,WAR_PERKS,MAG_PERKS,ROG_PERKS,HUN_PERKS,masteryBadge,spritesheet,perks,CLASS,storeInBundle,restoreInBundle)。
// 发初始物品的 initHero 和它用到的几个私有方法在 init-hero.ts。
// 原版常量自带的方法写成同名函数，第一个参数是枚举值，例如 cl.title() 写成 HeroClass.title(cl)。

import type { Bundle } from '@logic/Bundlable';
import type { Badge } from '@content/Badge';
import { Assets } from '@content/Assets';

// 按原版的声明次序排列。
const names = {
  WARRIOR: 'WARRIOR',
  MAGE: 'MAGE',
  ROGUE: 'ROGUE',
  HUNTRESS: 'HUNTRESS',
} as const;

export type HeroClass = keyof typeof names;

const values: readonly HeroClass[] = Object.values(names);

interface Details {
  readonly title: string;
  readonly spritesheet: string;
  readonly masteryBadge: Badge;
  readonly perks: readonly string[];
}

const details: Readonly<Record<HeroClass, Details>> = {
  WARRIOR: {
    title: 'warrior',
    spritesheet: Assets.WARRIOR,
    masteryBadge: 'MASTERY_WARRIOR',
    perks: [
      'Warriors start with 11 points of Strength.',
      'Warriors start with a unique short sword. This sword can be later "reforged" to upgrade another melee weapon.',
      'Warriors are less proficient with missile weapons.',
      'Any piece of food restores some health when eaten.',
      'Potions of Strength are identified from the beginning.',
    ],
  },
  MAGE: {
    title: 'mage',
    spritesheet: Assets.MAGE,
    masteryBadge: 'MASTERY_MAGE',
    perks: [
      'Mages start with a unique Wand of Magic Missile. This wand can be later "disenchanted" to upgrade another wand.',
      'Mages recharge their wands faster.',
      'When eaten, any piece of food restores 1 charge for all wands in the inventory.',
      'Mages can use wands as a melee weapon.',
      'Scrolls of Identify are identified from the beginning.',
    ],
  },
  ROGUE: {
    title: 'rogue',
    spritesheet: Assets.ROGUE,
    masteryBadge: 'MASTERY_ROGUE',
    perks: [
      'Rogues start with a Ring of Shadows+1.',
      'Rogues identify a type of a ring on equipping it.',
      'Rogues are proficient with light armor, dodging better while wearing one.',
      'Rogues are proficient in detecting hidden doors and traps.',
      'Rogues can go without food longer.',
      'Scrolls of Magic Mapping are identified from the beginning.',
    ],
  },
  HUNTRESS: {
    title: 'huntress',
    spritesheet: Assets.HUNTRESS,
    masteryBadge: 'MASTERY_HUNTRESS',
    perks: [
      'Huntresses start with 15 points of Health.',
      'Huntresses start with a unique upgradeable boomerang.',
      'Huntresses are proficient with missile weapons and get a damage bonus for excessive strength when using them.',
      'Huntresses gain more health from dewdrops.',
      'Huntresses sense neighbouring monsters even if they are hidden behind obstacles.',
    ],
  },
};

function title(cl: HeroClass): string {
  return details[cl].title;
}

function spritesheet(cl: HeroClass): string {
  return details[cl].spritesheet;
}

function masteryBadge(cl: HeroClass): Badge {
  return details[cl].masteryBadge;
}

function perks(cl: HeroClass): readonly string[] {
  return details[cl].perks;
}

const CLASS = 'class';

function storeInBundle(cl: HeroClass, bundle: Bundle): void {
  bundle.put(CLASS, cl);
}

// 键不存在时是盗贼；名字不认识时抛错，和子职业不同。
function restoreInBundle(bundle: Bundle): HeroClass {
  const value = bundle.getString(CLASS);
  if (value.length === 0) {
    return names.ROGUE;
  }
  const found = values.find((name) => name === value);
  if (found === undefined) {
    throw new RangeError(`HeroClass：不认识的职业 ${value}。`);
  }
  return found;
}

export const HeroClass = {
  ...names,
  values,
  title,
  spritesheet,
  masteryBadge,
  perks,
  storeInBundle,
  restoreInBundle,
};
