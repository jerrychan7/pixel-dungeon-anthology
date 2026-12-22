// 对应 [HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#HeroSubClass,NONE,GLADIATOR,BERSERKER,WARLOCK,BATTLEMAGE,ASSASSIN,FREERUNNER,SNIPER,WARDEN,title,desc,SUBCLASS,storeInBundle,restoreInBundle)。
// 枚举值就是它的名字。原版常量自带的方法写成同名函数，第一个参数是枚举值，例如 way.title() 写成 HeroSubClass.title(way)。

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
  readonly title: string;
  readonly desc: string;
}

// NONE 的名字和说明在原版里是 null，不放进表里。
const details: Readonly<Record<Exclude<HeroSubClass, 'NONE'>, Details>> = {
  GLADIATOR: {
    title: 'gladiator',
    desc:
      'A successful attack with a melee weapon allows the _Gladiator_ to start a combo, ' +
      'in which every next successful hit inflicts more damage.',
  },
  BERSERKER: {
    title: 'berserker',
    desc:
      'When severely wounded, the _Berserker_ enters a state of wild fury ' +
      'significantly increasing his damage output.',
  },

  WARLOCK: {
    title: 'warlock',
    desc:
      'After killing an enemy the _Warlock_ consumes its soul. ' +
      'It heals his wounds and satisfies his hunger.',
  },
  BATTLEMAGE: {
    title: 'battlemage',
    desc:
      'When fighting with a wand in his hands, the _Battlemage_ inflicts additional damage depending ' +
      'on the current number of charges. Every successful hit restores 1 charge to this wand.',
  },

  ASSASSIN: {
    title: 'assassin',
    desc: 'When performing a surprise attack, the _Assassin_ inflicts additional damage to his target.',
  },
  FREERUNNER: {
    title: 'freerunner',
    desc:
      'The _Freerunner_ can move almost twice faster, than most of the monsters. When he ' +
      'is running, the Freerunner is much harder to hit. For that he must be unencumbered and not starving.',
  },

  SNIPER: {
    title: 'sniper',
    desc:
      "_Snipers_ are able to detect weak points in an enemy's armor, " +
      'effectively ignoring it when using a missile weapon.',
  },
  WARDEN: {
    title: 'warden',
    desc:
      'Having a strong connection with forces of nature gives _Wardens_ an ability to gather dewdrops and ' +
      'seeds from plants. Also trampling a high grass grants them a temporary armor buff.',
  },
};

// 只有 NONE 会得到 null，所以已经排除了 NONE 的调用处拿到的类型是 string，不用再判断。
function title(subClass: Exclude<HeroSubClass, 'NONE'>): string;
function title(subClass: HeroSubClass): string | null;
function title(subClass: HeroSubClass): string | null {
  return subClass === 'NONE' ? null : details[subClass].title;
}

function desc(subClass: Exclude<HeroSubClass, 'NONE'>): string;
function desc(subClass: HeroSubClass): string | null;
function desc(subClass: HeroSubClass): string | null {
  return subClass === 'NONE' ? null : details[subClass].desc;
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
