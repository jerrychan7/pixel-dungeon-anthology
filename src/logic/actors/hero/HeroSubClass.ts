// 对应 [HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#HeroSubClass,NONE,GLADIATOR,BERSERKER,WARLOCK,BATTLEMAGE,ASSASSIN,FREERUNNER,SNIPER,WARDEN,title,desc,SUBCLASS,storeInBundle,restoreInBundle)。
// 枚举值就是它的名字。原版常量自带的方法写成同名函数，第一个参数是枚举值，例如 way.title() 写成 HeroSubClass.title(way)。

import { t } from '@logic/actors/hero/i18n';
import type { Bundle } from '@logic/Bundlable';

// 按原版的声明次序排列。
const names = {
  NONE: 'NONE',

  GLADIATOR: 'GLADIATOR',
  BERSERKER: 'BERSERKER',

  WARLOCK: 'WARLOCK',
  BATTLEMAGE: 'BATTLEMAGE',

  ASSASSIN: 'ASSASSIN',
  FREERUNNER: 'FREERUNNER',

  SNIPER: 'SNIPER',
  WARDEN: 'WARDEN',
} as const;

export type HeroSubClass = keyof typeof names;

const values: readonly HeroSubClass[] = Object.values(names);

interface Details {
  readonly title: () => string;
  readonly desc: () => string;
}

// NONE 的名字和说明在原版里是 null，不放进表里。
const details: Readonly<Record<Exclude<HeroSubClass, 'NONE'>, Details>> = {
  GLADIATOR: {
    title: () => t('HeroSubClass.gladiator'),
    desc: () => t('HeroSubClass.gladiatorDesc'),
  },
  BERSERKER: {
    title: () => t('HeroSubClass.berserker'),
    desc: () => t('HeroSubClass.berserkerDesc'),
  },

  WARLOCK: {
    title: () => t('HeroSubClass.warlock'),
    desc: () => t('HeroSubClass.warlockDesc'),
  },
  BATTLEMAGE: {
    title: () => t('HeroSubClass.battlemage'),
    desc: () => t('HeroSubClass.battlemageDesc'),
  },

  ASSASSIN: {
    title: () => t('HeroSubClass.assassin'),
    desc: () => t('HeroSubClass.assassinDesc'),
  },
  FREERUNNER: {
    title: () => t('HeroSubClass.freerunner'),
    desc: () => t('HeroSubClass.freerunnerDesc'),
  },

  SNIPER: {
    title: () => t('HeroSubClass.sniper'),
    desc: () => t('HeroSubClass.sniperDesc'),
  },
  WARDEN: {
    title: () => t('HeroSubClass.warden'),
    desc: () => t('HeroSubClass.wardenDesc'),
  },
};

// 只有 NONE 会得到 null，所以已经排除了 NONE 的调用处拿到的类型是 string，不用再判断。
function title(subClass: Exclude<HeroSubClass, 'NONE'>): string;
function title(subClass: HeroSubClass): string | null;
function title(subClass: HeroSubClass): string | null {
  return subClass === 'NONE' ? null : details[subClass].title();
}

function desc(subClass: Exclude<HeroSubClass, 'NONE'>): string;
function desc(subClass: HeroSubClass): string | null;
function desc(subClass: HeroSubClass): string | null {
  return subClass === 'NONE' ? null : details[subClass].desc();
}

const SUBCLASS = 'subClass';

function storeInBundle(subClass: HeroSubClass, bundle: Bundle): void {
  bundle.put(SUBCLASS, subClass);
}

// 键不存在、名字不认识，都返回 NONE，不抛错。
function restoreInBundle(bundle: Bundle): HeroSubClass {
  const value = bundle.getString(SUBCLASS);
  return values.find((name) => name === value) ?? names.NONE;
}

export const HeroSubClass = { ...names, values, title, desc, storeInBundle, restoreInBundle };
