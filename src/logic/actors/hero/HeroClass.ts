// 对应 [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#HeroClass,WARRIOR,MAGE,ROGUE,HUNTRESS,title,WAR_PERKS,MAG_PERKS,ROG_PERKS,HUN_PERKS,masteryBadge,spritesheet,perks,CLASS,storeInBundle,restoreInBundle)。
// 发初始物品的 initHero 和它用到的几个私有方法在 init-hero.ts。
// 原版常量自带的方法写成同名函数，第一个参数是枚举值，例如 cl.title() 写成 HeroClass.title(cl)。

import { t } from '@logic/actors/hero/i18n';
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
  readonly title: () => string;
  readonly spritesheet: string;
  readonly masteryBadge: Badge;
  readonly perks: () => readonly string[];
}

const details: Readonly<Record<HeroClass, Details>> = {
  WARRIOR: {
    title: () => t('HeroClass.warrior'),
    spritesheet: Assets.WARRIOR,
    masteryBadge: 'MASTERY_WARRIOR',
    perks: () => [
      t('HeroClass.warriorPerk1'),
      t('HeroClass.warriorPerk2'),
      t('HeroClass.warriorPerk3'),
      t('HeroClass.warriorPerk4'),
      t('HeroClass.warriorPerk5'),
    ],
  },
  MAGE: {
    title: () => t('HeroClass.mage'),
    spritesheet: Assets.MAGE,
    masteryBadge: 'MASTERY_MAGE',
    perks: () => [
      t('HeroClass.magePerk1'),
      t('HeroClass.magePerk2'),
      t('HeroClass.magePerk3'),
      t('HeroClass.magePerk4'),
      t('HeroClass.magePerk5'),
    ],
  },
  ROGUE: {
    title: () => t('HeroClass.rogue'),
    spritesheet: Assets.ROGUE,
    masteryBadge: 'MASTERY_ROGUE',
    perks: () => [
      t('HeroClass.roguePerk1'),
      t('HeroClass.roguePerk2'),
      t('HeroClass.roguePerk3'),
      t('HeroClass.roguePerk4'),
      t('HeroClass.roguePerk5'),
      t('HeroClass.roguePerk6'),
    ],
  },
  HUNTRESS: {
    title: () => t('HeroClass.huntress'),
    spritesheet: Assets.HUNTRESS,
    masteryBadge: 'MASTERY_HUNTRESS',
    perks: () => [
      t('HeroClass.huntressPerk1'),
      t('HeroClass.huntressPerk2'),
      t('HeroClass.huntressPerk3'),
      t('HeroClass.huntressPerk4'),
      t('HeroClass.huntressPerk5'),
    ],
  },
};

function title(cl: HeroClass): string {
  return details[cl].title();
}

function spritesheet(cl: HeroClass): string {
  return details[cl].spritesheet;
}

function masteryBadge(cl: HeroClass): Badge {
  return details[cl].masteryBadge;
}

function perks(cl: HeroClass): readonly string[] {
  return details[cl].perks();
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
